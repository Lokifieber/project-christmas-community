# Security

Please report security issues through GitHub’s private vulnerability reporting for this repository. Share the affected version, relevant route and how to observe the issue without exposing credentials, actual recipient data or private media. Use synthetic data for reports and local tests.

The private mode uses separately signed, scoped, secure cookies for the two gifts. Passwords and signing secrets are server-side only. The Durable Object must be reachable for sign-in. The server verifies the release time and access independently of the browser. A signed session expires after 24 hours. Rotate the affected signing secret to invalidate issued sessions early.

Enable Cloudflare Pages **Fail closed** before deploying a private build. Host the private build only behind the supplied Pages Functions. Private media and downloads use authenticated endpoints and no-store headers. Keep the download bucket private and production-only. A production deployment alias should enforce the same checks as the main hostname.

Demo mode serves only the fixed fictional configuration and never serves private media or downloads. Keep production credentials and private activation out of preview environments. The viewer can copy or redistribute media received through an authorized session.
