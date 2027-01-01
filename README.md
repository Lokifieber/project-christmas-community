# Project Christmas · Community Edition

Two interactive Christmas gifts you can personalize and host yourself. **The Magic Gift** follows a snowy journey from a sealed letter to a gift reveal. **Family Edition** opens a wax-sealed envelope into a folding greeting card. Both experiences support phones, desktop screens and reduced motion.

[Deutsch](README.de.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

| The Magic Gift | Family Edition |
| --- | --- |
| ![A snowy cottage and a sealed letter, desktop](docs/magic-desktop.png) | ![An open Christmas card with a snowy cottage illustration, desktop](docs/family-desktop.png) |
| [Smartphone preview](docs/magic-mobile.png) | [Smartphone preview](docs/family-mobile.png) |

[Watch the family card open](docs/family-opening.gif)

## Quick start

1. Install Git and the Node.js version in [.node-version](.node-version). npm comes with Node.js. On Windows, use `npm.cmd` if PowerShell blocks `npm`.
2. Clone and install.

   ```sh
   git clone https://github.com/LokiFieber/project-christmas-community.git
   cd project-christmas-community
   npm ci
   npm run demo
   ```

3. Open [The Magic Gift](http://127.0.0.1:4182/) and [Family Edition](http://127.0.0.1:4182/familie/). The public demo uses the fixed sample in [server/example.json](server/example.json), starts immediately and requires no Cloudflare account. Stop it with Ctrl+C.

## Personalize a private copy

1. Copy [.env.example](.env.example) to `.dev.vars`, set `COMMUNITY_MODE=private`, and choose **different** passwords for the two gifts. Use at least 14 characters and avoid numeric-only or repeated patterns. Create two independent signing secrets by running this command separately for each.

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
   ```

2. Copy the contents of [server/example.json](server/example.json) to your own file outside the repository. Edit it and put the compact JSON on the `CHRISTMAS_CONFIG` line in `.dev.vars`. For example, save your copy as `private-media-config.json` outside the project and run the following there to print one line you can paste. Keep the resulting value private.

   ```sh
   node -e "console.log(JSON.stringify(JSON.parse(require('node:fs').readFileSync('private-media-config.json','utf8'))))"
   ```

   | Set | What changes |
   | --- | --- |
   | `gift.enabled`, `family.enabled` | Set either to `false` to disable its route and API. |
   | `gift.recipient`, `heading`, `letter`, `signature` | Recipient, letter heading, array of paragraphs and signature. |
   | `gift.release` | UTC timestamp like `2030-12-24T00:00:00Z`. Use `null` for immediate access after sign-in. The server decides when to release. |
   | `gift.title`, `description` | Message revealed when the gift is opened. |
   | `family.recipient`, `heading`, `greeting`, `signature`, `postmark` | Envelope, cover and greeting. The family card is ready immediately after sign-in. |
   | `gift.image`, `gift.music`, `family.image`, `family.music` | Enable the matching optional private media. |
   | `gift.download` | Enable the optional private R2 download. |

3. For optional personal media, create the ignored folder `private-media/`. Add only the files you want to use: `gift-photo.png`, `gift-music.mp3`, `family-photo.png` or `family-music.mp3`. Remove metadata before use. Each player is hidden when its track is unavailable. The family card uses a winter illustration when no photo is available. Demo builds contain no personal media.
4. Run `npm run dev:limiter` in one terminal and `npm run dev` in another. Make sure Wrangler reports `AUTH_LIMITER` as connected. Sign in at the same URLs as the demo with the corresponding local password. After changing assets or code, restart `npm run dev`.

## Build and test

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` produces the standard media-free `dist/`. `npm run build:private` also copies recognized files from `private-media/` for an explicitly private deployment. Keep a private build off static file hosts, public archives and releases. Use `npm run preview` to run a built project with Pages Functions.

## Optional Cloudflare Pages hosting

1. Choose a new Pages project name and update `name` in `wrangler.jsonc`. From the project root use `dist` as the build output and `main` as the production branch. Run `npm run build` for a media-free build. To use `npm run build:private`, supply local, ignored media to the private build environment and deploy only after enabling Fail Closed.
2. For private hosting, deploy the limiter from `auth-limiter/wrangler.jsonc` with Wrangler. Give it a unique name, match the name in the Pages config and retain the SQLite migration. Bind its `LoginLimiter` class as `AUTH_LIMITER`.
3. In **Workers & Pages → your Pages project → Settings → Variables and Secrets → Production**, set the four credentials as Secrets. Add `CHRISTMAS_CONFIG` as a secret string containing your compact JSON. Set `COMMUNITY_MODE=private` and ensure `COMMUNITY_PRIVATE=enabled` is set in production. Leave both private credentials and private activation out of Preview. If you choose a branch other than `main`, set `COMMUNITY_PRODUCTION_BRANCH` consistently at build time and runtime.
4. In **Settings → Runtime → Fail open / closed**, select **Fail closed** before uploading any personal media. Keep the catch-all rule in `public/_routes.json`. Check the deployed project, its deployment alias and the preview URL while signed out. Sign in separately to both areas and verify that neither session opens the other.
5. To host a public demo, set `COMMUNITY_MODE=demo` and deploy the standard media-free build. The demo ignores personalized configuration and disables all private media and downloads.

### Optional digital download

Create a **private** R2 bucket with no public development URL or custom domain. Bind it only in production as `GIFT_FILES`. Upload your file under the fixed key `gift.bin` and set `gift.download=true` in the private configuration. The application serves it as an attachment after gift authentication and the release time. The recipient can save and share any authorized download.

## Privacy and media rights

Keep personal configs, photos, tracks, gift documents and secrets outside public Git history. Use files you created or have permission to publish, including any AI-generated material. Get consent from the people shown or recorded and strip EXIF, embedded artwork and recording metadata. No sample audio or downloadable documents ship with this edition. The application’s own components are MIT-licensed. Separate terms apply to dependencies and fonts.
