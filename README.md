# elyui (workspace)

**A developer-friendly Angular Material.**

This is the **development workspace** — not the package. The publishable library lives in `projects/elyui/` and ships to npm as [`@paulelyson/elyui`](https://www.npmjs.com/package/@paulelyson/elyui). Everything else here (`src/`) is a demo app that consumes the library exactly like an external project would, and doubles as a living overview of every component.

> **Looking to actually *use* elyui?** You want [`projects/elyui/README.md`](projects/elyui/README.md), not this file.
>
> **Want to see it?** [Live demo](https://paulelyson.github.io/elyui/).

## The Goal

Angular Material is genuinely great at the hard parts — accessibility, keyboard handling, overlay positioning, form-control plumbing — and elyui keeps all of it. What it throws out is everything you *see*: the ripples, the elevated backgrounds, the heavy visual identity, and the small mountain of template markup you write to get a single styled input on screen.

Keep Material's brain. Lose its wardrobe.

### Principles

- **Minimalistic by default.** No ripple. No default backgrounds. No visual noise. Flat and clean.
- **Theme with CSS variables.** Override colors, spacing, and radii by editing CSS variables — no Sass, no Material theming API, no rebuild.
- **You control the focus glow.** It can be switched off per component. Opinions, not rules.
- **DX first: one line of HTML.** The verbosity lives inside the library, not in your templates.

## Workspace layout

```
elyui/
├── projects/elyui/     # THE LIBRARY — this is what gets published to npm
│   ├── src/lib/         components, models, services
│   ├── src/public-api.ts  the package's public exports
│   └── styles/elyui.css   the shipped theme (design tokens + snackbar override)
└── src/                 # THE DEMO APP — dev harness / component overview page,
                          # imports from 'elyui' just like an external consumer
```

## Status

Pre-1.0, live on npm. Components are migrated one at a time. Published: Icon, Badge, Button, Toggle, Snackbar, SegmentedControl. Migrated but not yet published: Textarea. The remaining form controls (input, dropdown, autocomplete, datepicker, tab) are next.

## Development

Requires Angular 21+.

```bash
npm install         # install workspace dependencies
npm start           # serve the demo app at http://localhost:4200
npm run build       # build the demo app
npm run build:demo  # build the demo for GitHub Pages (sets --base-href=/elyui/)
npm run build:lib   # build the library to dist/elyui (Angular Package Format)
npm run pack:lib    # build + npm pack the library into a local tarball
npm test            # run demo app unit tests (Vitest)
```

Publishing is manual and never automated — see below.

## Publishing to npm

Publishing is a deliberate, manual act. Nothing in CI publishes, and no script wraps `npm publish`
on purpose — the steps below have real traps in them.

### 1. Pre-flight

- **Remove any debug code from `projects/elyui/src/`.** Anything there ships. A stray `console.log`
  will fire in every consumer's browser.
- **Delete any `*.tgz` left in `dist/elyui/`.** `npm run pack:lib` drops a tarball there, and the
  next `npm publish` will happily bundle it *into* the package. Version `0.1.0` shipped 14.6 kB of
  itself this way. A fresh `build:lib` clears it, which is why step 3 comes after step 2.
- **Run a production build of the demo:** `npm run build:demo`. It uses a different configuration
  than `npm start` and catches things dev mode won't — this is how the missing
  `@angular/animations` dependency was found.

### 2. Bump the version

Edit `version` in **`projects/elyui/package.json`** — the library manifest, not the root one. The
root `package.json` is `"private": true` and its version is meaningless.

npm will **not** let you republish a version that already exists, and the README shown on npmjs.com
only updates when a new version is published. A docs-only change still needs a bump.

### 3. Build

```bash
npm run build:lib
```

This regenerates `dist/elyui/` from source, including a fresh copy of the manifest. **Editing
`projects/elyui/package.json` without rebuilding does nothing** — `npm publish` reads
`dist/elyui/package.json`, which is a generated copy.

### 4. Publish

```bash
cd dist/elyui
npm publish
```

Add `--access=public` **only on the very first publish** of a scoped package; scoped packages
default to private, and npm remembers the setting afterwards.

### 5. Verify

- The publish output lists the tarball contents — scan it. `README.md` should look like the right
  size, and there should be no `.tgz` in the file list.
- `npm view @paulelyson/elyui version` confirms what the registry actually has.
- **The npmjs.com package page is CDN-cached and lags by minutes.** The registry is the source of
  truth; a stale web page is not a failed publish.

### Authentication and 2FA

npm requires 2FA to publish, and **has dropped authenticator-app (TOTP) support** — the only option
is a WebAuthn "security key." That name is misleading: on Windows, **Windows Hello counts** (PIN,
fingerprint, or face). No physical USB key needed.

Set it up once at *npmjs.com → Account Settings → Two-Factor Authentication → Add security key*.
Publishing then opens a browser prompt.

To skip the prompt on every publish, create a **granular access token** scoped to the package with
*"Bypass two-factor authentication for write actions"* enabled, then:

```bash
npm config set //registry.npmjs.org/:_authToken=<token>
```

### Publishing is separate from the demo

`npm publish` ships the package; `git push` redeploys the [demo](#demo-deployment). They are
independent, and the demo builds from source rather than from the published package — so the live
demo can be ahead of what's on npm.

If the README references something only visible on the demo site, deploy first, then publish.

### Pushing workflow files

If `git push` is rejected with *"refusing to allow a Personal Access Token to create or update
workflow"*, your token is missing the **`workflow`** scope. Regenerate it with that scope, then
clear the cached credential (Windows: *Credential Manager → Windows Credentials →
`git:https://github.com`*), or git will keep reusing the old one.

## Demo deployment

The demo app is published to GitHub Pages at **https://paulelyson.github.io/elyui/** by
[`.github/workflows/deploy-demo.yml`](.github/workflows/deploy-demo.yml), which runs on every push
to `main` (and on manual dispatch).

The demo builds straight from library *source* — the `elyui` path mapping in `tsconfig.json` points
at `projects/elyui/src/public-api.ts`, not `dist/` — so the deployed page always reflects the current
working tree, not the last published npm release.

**One-time setup:** in the repo's *Settings → Pages*, set **Source** to **GitHub Actions**. The
workflow can't do this for you, and deploys fail until it's set.
