# Our Diary Technical Design

This design describes a private, synchronized, multilingual diary for exactly two people. It prioritizes individual authorship, original-photo preservation, portable exports, and low operating cost. The initial implementation uses TypeScript, a React-based progressive web application, Supabase authentication and PostgreSQL, and private Cloudflare R2 object storage.

## System boundaries

The system has four primary parts:

1. **Web application** — responsive interface, installable manifest, offline draft support, and printable layouts
2. **Application server** — authorization, pairing, entry operations, signed file access, exports, and background work
3. **Supabase** — Google authentication and PostgreSQL structured data
4. **Cloudflare R2** — original photographs, derived images, designed PDFs, and backup archives

Browser storage is a cache and draft-safety mechanism, never the only durable copy of published diary data.

## Technology choices

- **Language:** TypeScript
- **Interface:** React with a Next.js-style application structure
- **Styling:** standards-based CSS with design tokens and print styles
- **Database:** PostgreSQL managed through Supabase
- **Authentication:** Supabase Auth with Google as the initial provider
- **Object storage:** Cloudflare R2 Standard storage through an S3-compatible adapter
- **Database definition:** versioned SQL migrations
- **Localization:** message catalogs for English, Korean, and Indonesian
- **Offline cache:** service worker plus IndexedDB for safe drafts and selected cached content
- **Exports:** server-generated PDFs and streamed ZIP archives

The storage adapter prevents R2-specific identifiers from leaking into the domain model. A future migration to Backblaze B2 or another compatible provider should require configuration and transfer work rather than an application redesign.

## Ownership model

The infrastructure accounts belong to the project owner:

- Supabase organization and project
- Cloudflare account and R2 bucket
- Google Cloud OAuth configuration
- Hosting account and domain, if used

Diary users are application identities and do not receive infrastructure credentials. Secrets remain in the server environment and are never bundled into browser code.

## Core data model

### profiles

- `id` — matches authenticated user identifier
- `email` — account identity, not a public diary label
- `display_name`
- `avatar_object_id`, nullable
- `locale` — `en`, `ko`, or `id`
- `time_zone`
- `created_at`
- `updated_at`

### diaries

- `id`
- `name`
- `relationship_start_date`, nullable
- `default_theme_id`
- `primary_time_zone`
- `status` — active, disconnecting, disconnected, archived
- `created_at`
- `updated_at`

### diary_members

- `diary_id`
- `user_id`
- `joined_at`
- `status` — active, disconnected
- `disconnected_at`, nullable

The database enforces no more than two active members per diary. Both active members are equal participants.

### invitations

- `id`
- `diary_id`
- `created_by`
- `token_hash`
- `short_code_hash`
- `expires_at`
- `used_by`, nullable
- `used_at`, nullable
- `revoked_at`, nullable

Only hashes are stored. Plain invitation secrets appear only in the generated link or code.

### entries

- `id`
- `diary_id`
- `author_id`
- `title`
- `body`
- `memory_date`
- `memory_time`, nullable
- `memory_time_zone`, nullable
- `status` — draft, published, trashed, permanently_deleted
- `mood`, nullable
- `is_favorite`
- `version`
- `published_at`, nullable
- `trashed_at`, nullable
- `purge_after`, nullable
- `created_at`
- `updated_at`

Authorship is immutable after creation. Draft visibility and write permission always depend on `author_id`.

### entry_locations

- `entry_id`
- `place_name`
- `address`, nullable
- `latitude`, nullable
- `longitude`, nullable
- `precision` — name_only, approximate, exact
- `source` — manual, current_location, photo_suggestion

### tags and entry_tags

Tags belong to a diary, retain the author's entered spelling, and use a normalized value for filtering without rewriting displayed text.

### media_objects

- `id`
- `diary_id`
- `entry_id`, nullable
- `uploaded_by`
- `kind` — original, display, thumbnail, cover, export, backup
- `storage_provider`
- `bucket`
- `object_key`
- `original_filename`
- `mime_type`
- `byte_size`
- `width`, nullable
- `height`, nullable
- `checksum`
- `status` — pending, available, quarantined, deleted
- `created_at`
- `deleted_at`, nullable

### entry_media

- `entry_id`
- `media_id`
- `sort_order`
- `caption`, nullable

### monthly_chapters

- `diary_id`
- `year`
- `month`
- `title`, nullable
- `introduction`, nullable
- `theme_id`
- `cover_media_id`, nullable
- `color_variant`, nullable
- `font_pairing`, nullable
- `decoration_level`
- `updated_by`
- `updated_at`

There is one chapter configuration per diary, year, and month.

### revisions

Revisions retain bounded entry history sufficient to recover accidental edits. They store the entry version, author, changed time, and prior text metadata. Large media files are referenced rather than duplicated.

### exports

- `id`
- `diary_id`
- `requested_by`
- `scope_type` — entry, month, year, author, diary
- `scope_value`
- `format` — designed_pdf, pictures_zip, entries_pdf, entries_markdown, entries_json, complete_zip
- `status` — queued, processing, ready, expired, failed
- `media_object_id`, nullable
- `expires_at`, nullable
- `created_at`
- `completed_at`, nullable
- `error_code`, nullable

### activity_events

Records security-relevant and shared-setting events without storing diary prose in logs. Examples include pairing, invitation revocation, chapter customization, export creation, storage failure, and partnership disconnection.

## Authorization rules

Authorization is enforced both in server logic and PostgreSQL Row-Level Security.

### Read rules

- An active member may read their diary and active partner profile.
- An author may read all of their own entries, including drafts and trash.
- A partner may read only the other author's published entries.
- A disconnected member may access the frozen published-history export permitted by the disconnection policy.
- No unauthenticated request may read diary records or media metadata.

### Write rules

- A user may create entries only with themselves as author in their active diary.
- Only the immutable author may update, publish, trash, restore, or permanently delete an entry.
- Either active member may update shared chapter settings.
- Pairing accepts only one valid, unused, unexpired invitation and cannot create a third active member.
- Storage object records may be created only through validated upload flows.

Database policies receive automated allow-and-deny tests for both members, unrelated authenticated users, and unauthenticated users.

## Authentication and pairing

Google sign-in returns an authenticated Supabase session. The app creates a profile after the first successful authentication.

Pairing flow:

1. Create a cryptographically random invitation secret and human-enterable short code.
2. Store only their hashes with a short expiration.
3. Require the recipient to authenticate before inspection or acceptance.
4. Display the diary and inviter identity for confirmation.
5. Accept in one database transaction that locks the invitation and membership count.
6. Mark the invitation used and reject replay.
7. Notify or surface the completed pairing to both members.

Rate limits apply to code attempts, invitation creation, and acceptance.

## Object storage design

The R2 bucket remains private. A server-side storage adapter supports:

- Initiating an upload
- Completing and verifying an upload
- Opening a short-lived authorized download
- Copying an object for processing
- Marking and later purging a deleted object
- Streaming objects into exports
- Enumerating objects for reconciliation and migration

Object keys contain opaque identifiers, not names, emails, entry titles, or place names. A typical logical layout is:

```text
diaries/{diary-id}/originals/{media-id}
diaries/{diary-id}/display/{media-id}
diaries/{diary-id}/thumbnails/{media-id}
diaries/{diary-id}/covers/{media-id}
diaries/{diary-id}/exports/{export-id}
diaries/{diary-id}/backups/{backup-id}
```

The original upload is never overwritten. Derived images have separate identifiers and can be regenerated. Checksums detect incomplete uploads and support migration verification.

## Photo upload flow

1. Client validates supported type and configured maximum size.
2. Server verifies active membership and author intent.
3. Server creates a pending media record and short-lived upload authorization.
4. Client uploads directly to private storage where supported.
5. Server verifies size, type, checksum, and object existence.
6. Processing creates display and thumbnail versions.
7. Display copies remove unnecessary embedded location metadata.
8. Entry publication waits for required objects to become available.

Failed or abandoned pending uploads are removed by a cleanup task after a bounded interval.

## Entry write and synchronization model

Each entry has a monotonically increasing `version`. Updates provide the version last read by the client. If it no longer matches, the server rejects the update and returns conflict information rather than silently overwriting newer work.

Only one author can modify an entry, which limits cross-user conflicts. Multiple devices belonging to that author may still conflict.

Draft editor behavior:

- Save changes locally to IndexedDB after a short debounce.
- Synchronize authenticated drafts when connected.
- Show saved, saving, offline, conflict, and failed states.
- Remove local draft data only after confirmed server persistence or explicit discard.

Published reads use incremental synchronization based on updated timestamps and stable pagination.

## Offline behavior

The service worker caches the application shell, locale catalogs, theme assets, and selected recently viewed content. It does not indiscriminately cache all original photographs.

Supported offline actions:

- Open the application shell
- Read explicitly cached recent entries
- Create or edit the signed-in author's drafts
- Queue safe entry changes for later synchronization

Actions requiring an online server check include pairing, publishing, deleting, exporting, changing shared settings, and retrieving uncached originals.

## Localization architecture

Supported locales:

- `en` — English
- `ko` — Korean
- `id` — Indonesian

Interface messages use stable semantic keys in separate locale catalogs. English is the completeness baseline and fallback. Continuous checks fail when required Korean or Indonesian keys are missing.

Locale-aware libraries handle:

- Date and time formatting
- Month and weekday names
- Relative time
- Number formatting
- Plural rules
- First-day-of-week preference

User content is stored as Unicode text exactly as entered. The application does not automatically translate diary entries, locations, tags, chapter titles, or quotations. Search and layout must handle mixed Latin and Hangul content.

The typography system chooses font stacks with full Korean glyph coverage and compatible visual weight. Printable exports embed or package fonts whose licenses permit that use.

## Monthly themes and print rendering

Themes are structured design tokens rather than arbitrary CSS supplied by users. A theme defines:

- Color roles
- Typography roles
- Spacing and radius
- Decorative assets
- Cover and entry layouts
- Print variants

User customization selects approved variants. Contrast validation prevents unreadable combinations. The same content model powers phone rendering and designed PDF output, while print-specific layout rules handle page size, margins, breaks, and image resolution.

## Export generation

Exports are asynchronous jobs because complete diaries may exceed a normal request duration.

Designed PDF:

- Uses selected chapter themes
- Includes author, date, optional location, prose, and photographs
- Uses print-safe typography and predictable page breaks

Pictures ZIP:

- Streams untouched originals
- Organizes manifest paths by year and month
- Resolves name collisions without altering stored originals

Entries-only exports:

- PDF for reading
- Markdown for portability
- JSON for restoration

Complete ZIP:

- Restoration manifest with versioned schema
- Entry and chapter JSON
- Original photographs
- Checksums
- Human-readable README describing the archive
- Optional designed PDFs

Export objects expire from active download storage after a configured period. Creating or expiring an export never deletes source memories.

## Trash and retention

Trashing an entry sets `trashed_at` and `purge_after` 30 days later. Media remains protected and recoverable during that period. Restore clears those fields.

Permanent purge:

1. Confirm retention expired or the author explicitly requested permanent deletion.
2. Exclude media still referenced by another valid record.
3. Record deletion intent.
4. Delete storage objects.
5. Tombstone or remove database records according to restoration requirements.
6. Reconcile storage and database state.

## Backup and lifetime portability

No cloud provider is assumed to remain free or unchanged forever. Longevity depends on multiple recovery paths:

- Downloadable complete archive at any time
- Provider-neutral media metadata
- S3-compatible storage adapter
- Checksums for every original
- Versioned restoration manifest
- Periodic independent backup to personal storage or an external drive
- Documented migration procedure and rehearsal before a provider change

The initial free R2 allowance is a starting constraint, not a lifetime guarantee. Storage monitoring warns before limits are reached.

## Security controls

- HTTPS for all network traffic
- Secure, HTTP-only session cookies where applicable
- Strict server-side authorization for every protected operation
- PostgreSQL Row-Level Security and minimal grants
- Private R2 bucket with server-only credentials
- Short-lived signed upload and download authorization
- Content type, size, and checksum validation
- Rate limiting for authentication-adjacent and expensive operations
- Cross-site request protection for state changes
- Content Security Policy and safe rendering of user-authored text
- Secrets stored only in managed server configuration
- Redacted logs with no diary prose or access tokens
- Dependency and migration review before deployment
- Tested account, export, trash, and disconnection flows

The first version does not claim end-to-end encryption. This limitation is stated plainly in privacy information.

## Observability without exposing memories

Operational telemetry may record request timing, error codes, job status, storage size, and opaque record identifiers. It must not include entry titles, diary text, precise locations, original filenames, invitation secrets, authentication tokens, or signed URLs.

Security events and export operations receive an audit trail visible at an appropriate level to the members.

## Deployment environments

Use distinct local, preview, and production environments. They have separate databases, buckets, OAuth redirect URLs, and secrets. Production data is never copied into development fixtures.

Database migrations are append-only after application. Storage lifecycle rules and CORS settings are versioned in deployment documentation. A deployment must pass build, type, database-policy, permission, localization, and core-flow tests.

## Test strategy

### Unit tests

- Date and locale formatting
- Permission predicates
- Theme resolution
- Export path generation
- Storage adapter behavior
- Checksum and validation helpers

### Database tests

- Both members can read published entries
- Only authors can read drafts and trash
- Only authors can mutate their entries
- Unrelated and anonymous users are denied
- A diary cannot gain a third active member
- Invitation replay and expiration are rejected

### Integration tests

- Google authentication callback
- Pairing transaction
- Original upload and derivative creation
- Publish and partner synchronization
- Trash and restore
- Secure download expiration
- Every export format

### End-to-end journeys

Run the acceptance journeys from the screen-flow specification on phone and desktop viewport sizes in English, Korean, and Indonesian.

## First implementation sequence

1. Establish project structure, environments, and secret handling.
2. Add authentication, profiles, and localization shell.
3. Create diary, membership, invitation, and permission model.
4. Implement text-only drafts, publication, and combined author views.
5. Add R2 originals, derived images, and secure download flow.
6. Add locations, moods, tags, favorites, and filters.
7. Add monthly themes, year library, calendar, and gallery.
8. Add trash, revisions, exports, and complete backup.
9. Add offline draft resilience and synchronization feedback.
10. Complete security, accessibility, multilingual, recovery, and deployment verification.

## Decisions deferred beyond the first version

- End-to-end encryption and its recovery model
- Native mobile applications
- Physical photo-book ordering
- Audio and video attachments
- Automated writing or translation of diary content
- Advanced map exploration
- Push notifications and reminders
- Automated storage-provider migration interface
