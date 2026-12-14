# Ravix Studio on the VPS

Use the existing nginx/Certbot installation. Before provisioning anything, check
`sudo ss -lntp`, `free -h`, `df -h /var/www`, and the existing nginx sites.
Confirm that 3100 is unused. Do not change Moosebot's crontab, files or listeners.
If 3100 is occupied, update both nginx templates, the systemd unit, and the release
health check to the same free loopback port.

## Service

1. Install Node.js 22 at `/usr/bin/node` on the VPS (or adjust `ExecStart`).
   Jenkins builds the standalone artifact on the VPS. For the manual Actions
   fallback, the runner and VPS must have compatible architecture and native libraries.
2. Create the release root: `sudo install -d -o arpit -g arpit -m 0755 /var/www/ravixstudio /var/www/ravixstudio/releases`.
   Install `ravixstudio.service` as root in `/etc/systemd/system/`, then run
   `sudo systemctl daemon-reload` and `sudo systemctl enable ravixstudio`.
   Do not start the unit until there is a release.
3. Create a root-owned, mode 0600 `/etc/ravixstudio/ravixstudio.env` from
   `ravixstudio.env.example`. Provision the Brevo key out of band. For staging set
   `SITE_URL=https://next.ravixstudio.com`; for production use the canonical
   `https://www.ravixstudio.com`. This only changes the Brevo confirmation target,
   not the site's canonical URLs.
4. In `sudo visudo -f /etc/sudoers.d/ravixstudio-deploy`, add only:

   ```sudoers
   arpit ALL=(root) NOPASSWD: /usr/bin/systemctl restart ravixstudio, /usr/bin/systemctl stop ravixstudio
   ```

## Jenkins (automatic deploys from main)

Install Bun as the Jenkins service account, not as root:

```sh
sudo -u jenkins -H env BUN_INSTALL=/var/lib/jenkins/.bun \
  bash -o pipefail -c 'curl -fsSL https://bun.sh/install | bash -s -- bun-v1.4.5'
sudo -u jenkins -H /var/lib/jenkins/.bun/bin/bun --version
```

Install the trusted scripts and the no-argument sudoers rule from a reviewed
checkout, not from the Jenkins workspace:

```sh
sudo install -d -o root -g root -m 0755 /usr/local/lib/ravixstudio
sudo install -o root -g root -m 0755 deploy/activate-release.sh /usr/local/lib/ravixstudio/activate-release.sh
sudo install -o root -g root -m 0755 deploy/jenkins/ravixstudio-jenkins-deploy /usr/local/sbin/ravixstudio-jenkins-deploy
sudo visudo -cf deploy/jenkins/ravixstudio-jenkins.sudoers
sudo install -o root -g root -m 0440 deploy/jenkins/ravixstudio-jenkins.sudoers /etc/sudoers.d/ravixstudio-jenkins
sudo visudo -c
```

Create the Pipeline job `ravixstudio.com` from `deploy/jenkins/config.xml`.
The job is pinned to the VPS's `built-in` node and
`/var/lib/jenkins/workspace/ravixstudio.com`. Confirm that node has an available
executor, Node.js 22, and sufficient build RAM and disk. Confirm the configured
GitHub SSH credential can read this repository, the GitHub host key is trusted,
and push events are sent to `https://ci.ravixstudio.com/github-webhook/`.
Run **Build Now** once to verify the Pipeline and register its trigger; the job
only checks out `main`. Build-time values are in the XML; Brevo credentials stay
in the systemd runtime file, never in Jenkins or the artifact.

The wrapper accepts only a commit SHA, a build number and a standalone archive
on stdin. Jenkins reads its own workspace and streams the archive; the wrapper
unpacks it as `arpit` into `releases/.incoming-<build>-1` and calls the root-owned
activation script. Restrict this job and its inputs to trusted Jenkins users
  and commits: the resulting application runs as `arpit`.

## GitHub Actions (manual fallback)

`Deploy Ravix Studio` is dispatch-only and accepts `main`. For this fallback,
add a dedicated SSH public key to `arpit`'s `authorized_keys` with `restrict`.
Configure repository secrets `DEPLOY_SSH_KEY`, `DEPLOY_HOST`, `DEPLOY_USER`, and
`DEPLOY_KNOWN_HOSTS` (verify the fingerprint from a trusted SSH session). Set the
build-time repository Variables documented in `ravixstudio.env.example`. Do not
dispatch the fallback while Jenkins is deploying.

## Release activation

Both deployers upload to an incoming directory. The activation script publishes
it as `releases/<sha>`, atomically updates `current`, restarts the service, and
requires an HTTP 200 on `127.0.0.1:3100/`. Before the first Jenkins run, confirm
that any existing `current` is a relative symlink to `releases/<full-sha>`.
An unsuccessful activation restores
the previous symlink and restarts that release. If there is no previous release,
it removes the symlink and stops the service. A successful deployment keeps at most three releases,
including the running and previous releases. Releases are immutable: to rebuild
with different build-time settings, deploy a new SHA. An interrupted upload may
leave a hidden `releases/.incoming-*` directory; verify no workflow is still
using it before removing it.

## Stage before touching live DNS

1. Use a separate hostname such as `next.ravixstudio.com` pointed at the VPS.
   Stage with `nginx-ravixstudio-staging.conf`; change both host references and
   the certificate path if using a different name. Obtain the staging certificate
   with Certbot before enabling the TLS template. For HTTP validation, first
   enable an HTTP-only vhost for the staging hostname, then obtain the certificate
   with `sudo certbot certonly --nginx --cert-name next.ravixstudio.com -d next.ravixstudio.com`.
   The templates assume the existing Certbot nginx TLS options and DH params
   files. For every config change run `sudo nginx -t` before reloading nginx.
2. Verify the homepage, assets, and `/work-with-us` on staging, then send one
   labelled enquiry to `hey@ravixstudio.com` and confirm it arrived. Verify the
   newsletter opt-in and confirmation using an approved test address. Check
   `systemctl status ravixstudio` and `journalctl -u ravixstudio` if needed.
3. Stop for approval before changing apex or www DNS or adjusting Vercel.
   For approved cutover, use `nginx-ravixstudio.conf` and a Certbot certificate
   named `ravixstudio.com` covering both apex and www. To prepare TLS before
   the DNS switch, use DNS-01 through an approved Cloudflare credential; HTTP-01
   cannot validate while those names still resolve to Vercel. Once both names
   point to the VPS and are reachable on port 80, an HTTP-only nginx vhost for
   those names can bootstrap the certificate with
   `sudo certbot certonly --nginx --cert-name ravixstudio.com -d ravixstudio.com -d www.ravixstudio.com`.
   Then enable the TLS vhost, test the nginx configuration before reloading,
   and verify HTTPS and Certbot renewal. Restore the production `SITE_URL`
   and restart the service.

The VPS is shared: a service restart can interrupt requests briefly, and a VPS
outage affects the sites and Moosebot. Jenkins builds on the VPS, so check
available disk and RAM before enabling automatic builds. Keep Vercel running
through cutover to cover cached DNS and allow rollback.
