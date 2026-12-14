#!/usr/bin/env bash
set -euo pipefail

sha=${1:?Missing release SHA}
upload=${2:?Missing upload directory}
[[ "$sha" =~ ^[0-9a-f]{40}$ && "$upload" =~ ^releases/\.incoming-[0-9]+-[0-9]+$ ]] || exit 2
cd /var/www/ravixstudio

exec 9>releases/.deploy.lock
flock 9
trap 'rm -rf -- "$upload"; rm -f -- ".current-$sha"' EXIT

release="releases/$sha"
previous=$(readlink current || true)
if [[ -e current || -L current ]]; then
  [[ "$previous" =~ ^releases/[0-9a-f]{40}$ && -f "$previous/server.js" ]] || {
    echo "Unexpected current release: $previous" >&2
    exit 1
  }
fi

if [[ -e "$release" || -L "$release" ]]; then
  echo "Release $sha already exists; deploy a new SHA to change its build-time settings." >&2
  exit 1
fi
[[ -f "$upload/server.js" && -d "$upload/public" && -d "$upload/.next/static" ]]
mv -T -- "$upload" "$release"

switch_to() {
  ln -s -- "$1" ".current-$sha"
  mv -Tf -- ".current-$sha" current
}

healthy() {
  for ((attempt = 1; attempt <= 15; attempt++)); do
    if [[ "$(curl --silent --max-time 2 --output /dev/null --write-out '%{http_code}' http://127.0.0.1:3100/)" == 200 ]]; then
      return 0
    fi
    sleep 1
  done
  return 1
}

switch_to "$release"
if ! sudo -n /usr/bin/systemctl restart ravixstudio || ! healthy; then
  echo "Release $sha failed to start or pass its health check." >&2
  if [[ -n "$previous" ]]; then
    switch_to "$previous"
    if sudo -n /usr/bin/systemctl restart ravixstudio && healthy; then
      echo "Restored $previous." >&2
    else
      echo "Restored the symlink, but $previous is unhealthy; check the service journal." >&2
    fi
  else
    rm -- current
    sudo -n /usr/bin/systemctl stop ravixstudio || echo "Could not stop ravixstudio." >&2
    echo "No previous release to restore; check the service journal." >&2
  fi
  rm -rf -- "$release"
  exit 1
fi

find releases -mindepth 1 -maxdepth 1 -regextype posix-extended \
  -type d -regex 'releases/[0-9a-f]{40}' -printf '%T@ %p\n' |
  sort -nr | cut -d ' ' -f 2- |
  awk -v current="$release" -v previous="$previous" '
    $0 == current || $0 == previous { next }
    ++other > (previous == "" ? 2 : 1)
  ' | xargs -r rm -rf --
echo "Deployed $sha."
