# elyui (workspace)

**Developer-friendly UI components for Angular.**

This is the **development workspace** — not the package. The publishable library lives in `projects/elyui/` and ships to npm as [`@paulelyson/elyui`](https://www.npmjs.com/package/@paulelyson/elyui). Everything else here (`src/`) is a demo app that consumes the library exactly like an external project would, and doubles as a living overview of every component.

> **Looking to actually *use* elyui?** You want [`projects/elyui/README.md`](projects/elyui/README.md), not this file.
>
> **Want to see it?** [Live demo](https://paulelyson.github.io/elyui/).

## The Goal

A component should be **one line of HTML** with sensible defaults, and retheming it should mean editing a CSS variable — not learning a theming API.

Angular Material was the starting point: it is genuinely great at the hard parts, and it carried the early components. But the dependency is being **deliberately reduced**, not embraced. Every form control is now hand-rolled — there is no `mat-form-field` anywhere — and what remains of Material is four narrow usages listed under [Status](#status). The verbosity lives inside the library, never in your templates.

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

Pre-1.0, live on npm. Components are migrated one at a time: Icon, Badge, Button, Toggle, Snackbar, SegmentedControl, TextInput, Textarea, Dropdown, Autocomplete, Datepicker, DateRangePicker, DataRow, FileInput, Tab, Avatar, VerticalStepper, TitleSection. Remaining: `empty-placeholder`, `side-navigation`.

`Tooltip` is the first component written for elyui rather than migrated — a directive built directly on the CDK overlay, with no Material tooltip underneath it. It exists so `Icon`, `Button` and `Toggle` can drop `MatTooltip`; that swap has not been made yet. `Menu` is the second, built on the CDK menu for the account and navigation menus in the apps that consume elyui; it adds a `--color-bg-surface` token to the theme. `Navbar` is the third, a responsive top bar whose collapsed links reuse `Menu`; it makes `@angular/router` a peer dependency. Together they fill the slot `side-navigation` was listed for — whether that entry is dropped or still migrated is undecided.

Every form control is hand-rolled — no `mat-form-field` anywhere. Angular Material still appears in four places: `MatTooltip` (Icon, Toggle, Button), `MatIcon` (Icon), `MatBadge` (Toggle), and `MatSnackBar` (Snackbar).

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

### 0. Log in (once per machine)

```bash
npm whoami          # prints your username if already authenticated
npm login           # if not
```

Do this **before** anything else. An unauthenticated publish fails with a
[confusingly wrong error](#e404--not-found---put) — npm reports `E404 Not Found`, not "please log
in".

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

**Every publish needs a new version.** npm versions are immutable: once `0.1.3` exists it can never
be replaced, only superseded. Attempting it fails with
[`E403 ... cannot publish over`](#e403--you-cannot-publish-over-the-previously-published-versions).
This applies to docs-only changes too — the README on npmjs.com is read from the published tarball,
so a typo fix still costs a version number.

#### Which number to bump

While the library is pre-1.0 (`0.x.y`), the practical convention is:

| Change | Bump | Example |
| --- | --- | --- |
| Bug fix, docs, internal cleanup — nothing new in the public API | **patch** `0.1.3 → 0.1.4` | fixing `Badge.closed`'s type |
| New component, new input/output, new exported type — additive, nothing breaks | **minor** `0.1.4 → 0.2.0` | adding `Textarea` |
| Renamed or removed an input, changed a default, changed rendered markup enough to break layouts | **minor** `0.2.0 → 0.3.0` | renaming `hasBorder` |

The last row is the pre-1.0 quirk worth knowing: **there is no way to signal a breaking change in
`0.x`**, because the major slot is already `0`. Semver treats the whole `0.x` range as unstable, and
tools like `^0.2.0` will *not* auto-upgrade to `0.3.0` — so a minor bump is the strongest signal
available. That's the trade for staying pre-1.0, and it's why the published README tells people to
pin the version if churn bothers them.

Once the API settles, go to `1.0.0` and the normal major/minor/patch rules apply.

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

### Troubleshooting

npm's publish errors are frequently misleading — the code rarely names the real cause. These are the
ones this project has actually hit.

#### `E404` — `Not Found - PUT`

```
npm error code E404
npm error 404 Not Found - PUT https://registry.npmjs.org/<name> - Not found
```

**Almost always: you are not logged in.** npm returns `404` rather than `401` for unauthenticated
publishes, deliberately — it refuses to confirm whether a package exists to someone who hasn't
authenticated. The message is about *your permission to see it*, not about the package missing.

Run `npm whoami`. If it errors, `npm login` and retry.

If you *are* logged in, then the name in `dist/elyui/package.json` is wrong, or it's a scoped package
under a scope you don't own.

#### `E403` — `You cannot publish over the previously published versions`

```
npm error 403 Forbidden - PUT https://registry.npmjs.org/@paulelyson%2felyui
npm error 403 You cannot publish over the previously published versions: 0.1.3.
```

That exact version already exists on npm and versions are immutable. You forgot to bump, or you
bumped `projects/elyui/package.json` but didn't re-run `npm run build:lib` — so `dist/elyui/` still
holds the old manifest. See [step 2](#2-bump-the-version) and [step 3](#3-build).

`npm view @paulelyson/elyui versions` lists everything already taken.

#### `E403` — `Package name too similar to existing packages`

npm's anti-typosquatting check on **new** package names. The fix is to scope it under your username
(`@you/name`) and publish with `--access=public`. This is why the package is `@paulelyson/elyui` and
not `elyui`.

#### `E403` — `Two-factor authentication ... is required`

2FA isn't set up on the account. See [Authentication and 2FA](#authentication-and-2fa) — note that
npm no longer supports authenticator apps, only security keys, and Windows Hello counts as one.

#### `ENEEDAUTH` — `This command requires you to be logged in`

The honest version of `E404`. Same fix: `npm login`.

#### Publish succeeded but npmjs.com shows the old README

Not a failure. The package page is CDN-cached and lags by minutes; the version list usually updates
before the rendered README does. `npm view @paulelyson/elyui version` is the source of truth.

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
