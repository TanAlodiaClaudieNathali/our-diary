# Our Diary — Continuation Notes

Last reviewed: 2026-11-30

## Current state

- The project is a browser-only local prototype. It uses IndexedDB for entries and
  chapters, plus localStorage for profile and interface settings.
- The current maintained source appears to be:
  - `source/index-modular.html`
  - `source/v1.css`
  - `source/v1.js`
- `source/index.html` is a bundled single-file build and is currently the PWA entry
  point (`manifest.webmanifest` and the service worker both point to it).
- `source/index-before-*.html` files are historical snapshots, not active sources.
- JavaScript syntax checks pass for `v1.js`, `app.js`, and `service-worker.js`.
- This directory contains an empty `.git` directory, so there is currently no usable
  Git history or working-tree status.

## Features already present in the local prototype

- Two local author profiles with optional UI-only PIN protection
- Draft/published visibility and author-only mutation controls
- Text and multiple-photo memories, photo ordering, moods, tags, favorites, comments
- Home, diary, timeline, calendar, gallery, monthly chapters, and yearly browsing
- English, Korean, and Indonesian interface localization
- Theme and memory-layout choices
- Recoverable 30-day trash
- Complete JSON backup/import, Markdown export, photo download, and print layout
- Installable PWA shell with offline caching

## Main technical risks

1. **Two active representations can drift.** Changes to the modular files do not
   automatically update the bundled `index.html`.
2. **There is no repeatable build or test command.** The bundle appears to have been
   maintained manually, and browser behavior is not covered by automated tests.
3. **The product spec describes a private synchronized service, but the prototype is
   local-only.** Authentication, pairing, server-side authorization, database sync,
   R2 media storage, and background exports have not been implemented.
4. **Some event logic is duplicated.** Entry delete/restore/download handling exists
   in both `handleEntryUtilityClick` and the general document click handler. The first
   handler currently stops propagation, but the duplication is fragile.
5. **Legacy files are mixed with current files.** `app.js`, `styles.css`, basic/mock
   HTML files, historical snapshots, modular source, and the bundle all share one
   directory without an explicit source/build boundary.

## Recommended next implementation sequence

### 1. Stabilize the local prototype

- Make the modular HTML/CSS/JS files the single source of truth.
- Add a deterministic script that produces `source/index.html` from those files.
- Remove duplicated entry utility handling.
- Add a small browser smoke-test suite for setup, create/edit/publish, profile
  visibility, trash/restore, backup/import, and language switching.
- Add a documented local run/test command.

### 2. Define the deployable application boundary

- Create a real application structure for frontend, API, migrations, and tests.
- Turn the entities in `docs/TECHNICAL_DESIGN.md` into versioned database migrations.
- Add environment configuration without putting credentials in browser code.

### 3. Implement the secure two-person diary core

- Google sign-in and server-side sessions
- Diary creation, expiring single-use invitation, and exactly-two-member enforcement
- Entry CRUD with author ownership and draft/published authorization
- Optimistic concurrency/revision checks and 30-day trash

### 4. Add durable media and synchronization

- Private R2 uploads using short-lived server-issued authorization
- Original, display, and thumbnail variants with metadata/checksums
- Offline draft queue, synchronization status, and conflict handling
- Export jobs and expiring authorized downloads

## Immediate next task

The first stabilization pass is complete:

- `npm run build` deterministically generates `source/index.html`.
- `source/index.html` is self-contained and opens directly without localhost or a
  server. Browser data stays local to the browser profile and file origin.
- `dist/` is the minimal HTTPS deployment package for the installable PWA, including
  generated 180, 192, and 512 pixel PNG icons and an offline application shell.
- `npm test` performs syntax, UI-marker, behavior-marker, PWA-shell, and bundle-drift
  checks.
- Entry utility actions now have one event-handler path instead of duplicated paths.
- Backup import is validated before changing stored data and replaces entries/chapters
  in one atomic IndexedDB transaction. A failed restore keeps the current diary.

The next task is browser-level functional testing of setup, entry lifecycle,
profile visibility, backup/restore, and language switching. After that, product work
can continue while retaining URL-based delivery and browser-local storage.

## Hosting status

- A private Sites project is registered in `.openai/hosting.json` for the `dist/`
  package.
- Publication is pending because this execution sandbox could not resolve the Sites
  Git host while pushing source. The project ID is retained, so the same project must
  be resumed rather than creating another one.
- `outputs/our-diary-site.tar.gz` is the local deployment artifact and remains ignored
  by Git.
- GitHub Pages is now the preferred public hosting path. `.github/workflows/pages.yml`
  validates and builds the PWA before deploying `dist/` from every push to `main`.
