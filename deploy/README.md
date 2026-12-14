# Ravix Studio on the VPS

Use the existing nginx/Certbot installation. Before provisioning anything, check
`sudo ss -lntp`, `free -h`, `df -h /var/www`, and the existing nginx sites.
Confirm that 3100 is unused. Do not change Moosebot's crontab, files or listeners.
If 3100 is occupied, update both nginx templates, the systemd unit, and the release
health check to the same free loopback port.

## Service and GitHub

1. Install Node.js 22 at `/usr/bin/node` on the VPS (or adjust `ExecStart`).
   The Actions runner and VPS must have compatible Linux architecture and native
   library versions for the standalone artifact.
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

5. Add a dedicated GitHub Actions SSH public key to the deploy user's
   `authorized_keys`. Restrict forwarding and PTY for that key (`restrict`).
   Configure repository secrets `DEPLOY_SSH_KEY` (the private key),
   `DEPLOY_HOST` (`13.140.209.157`), `DEPLOY_USER` (`arpit` for this rule),
   and `DEPLOY_KNOWN_HOSTS` (known_hosts entry for the same host, fingerprint
   verified from a trusted SSH session). Set the three build-time repository
   Variables documented in `ravixstudio.env.example`; do not put Brevo credentials
   in repository Variables or the bundle.

The main-only workflow uploads to an incoming directory, publishes it as
`releases/<sha>`, and atomically updates `current`. It restarts the service and
requires an HTTP 200 on `127.0.0.1:3100/`. An unsuccessful activation restores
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
   cannot validate while those names still resolve to Vercel. Configure automatic
   renewal and verify it. Restore the production `SITE_URL`, restart, and
   verify both names against the VPS before switching DNS.

The VPS is shared: a service restart can interrupt requests briefly, and a VPS
outage affects the sites and Moosebot. Build in CI to avoid using VPS RAM for
compilation. Keep Vercel running through cutover to cover cached DNS and allow
rollback. Check renewal, disk and memory headroom before approving the switch.
