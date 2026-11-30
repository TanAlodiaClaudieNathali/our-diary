# Our Diary

> Working product specification for a private digital memory diary for two people.

## Overview

Our Diary is a private, synchronized website for a couple to record and revisit their life together. Each person writes entries through their own account and always retains authorship of their own work. The diary can then present both people's entries together as one chronological relationship story or show either person's entries separately.

An entry may contain only text, only photographs, or both. Photographs are optional and, when added, their original-quality files are preserved for download. Entries can also include a date, time, location, mood, tags, and favorite status.

The diary is organized into customizable monthly chapters and can be browsed by year. It is designed primarily for phones but should remain comfortable to use on tablets and desktop browsers.

## Product principles

- **Private by default:** only the paired couple can access the diary.
- **Individual authorship:** every entry has exactly one author.
- **Shared presentation:** separate entries can be displayed together without merging ownership.
- **Memories do not require photos:** text-only moments are first-class entries.
- **Originals belong to the couple:** original photographs and diary data remain downloadable.
- **Safe and recoverable:** accidental edits, deletions, or a lost phone should not destroy the diary.
- **Designed to last:** exports use open, human-readable formats where practical.

## Account and pairing model

Each person uses an individual account. The two personal accounts are connected to one shared diary space.

The intended first-time experience is:

1. The first person signs in with their Google account.
2. They create a diary and choose its name.
3. The website creates a single-use invitation link or pairing code.
4. Their partner signs in with a different Google account and accepts the invitation.
5. Both accounts become equal members of the same private diary.

The invitation must expire and become invalid after use. A diary supports exactly two active members. Each person signs in only once with their own account; a second shared-account login is not required.

Authentication proves identity, while server-side authorization protects diary data. Hiding an edit button in the interface is not considered sufficient protection.

## Authorship and permissions

- Every entry belongs to one person only.
- An author can create, edit, move to draft, publish, or delete their own entries.
- A partner can read published entries but cannot alter them.
- Drafts are visible only to their author.
- Published entries are visible to both members.
- Deleted entries move to recoverable trash for 30 days before permanent deletion.
- Both members have equal access to shared diary settings and exports.
- Neither member can silently remove the other or permanently erase the entire diary.
- Important shared-setting changes should be recorded in an activity history.

## Entry contents

An entry supports:

- Title
- Diary text
- Memory date
- Optional time
- Author
- Draft or published status
- Optional original-quality photographs
- Optional location name
- Optional address
- Optional map coordinates
- Optional mood
- Optional tags
- Favorite marker
- Created and last-modified timestamps
- Original time zone when relevant

The memory date is stored separately from the date on which the entry was created. This keeps older memories and travel entries on the correct day.

Location is always optional. The website may offer current-location selection only after explicit permission. It must never track either person in the background. A user may save a general place name without precise coordinates. Location metadata discovered in a photograph may be suggested, but it must be confirmed before being attached to an entry.

## Viewing the diary

The primary views are:

- **Combined:** both authors' published entries in chronological order.
- **Mine:** entries written by the signed-in person.
- **Partner's:** entries written by the other person.
- **Timeline:** a compact chronological stream.
- **Diary:** a more immersive storybook reading layout.
- **Calendar:** entries organized by memory date.
- **Gallery:** photographs from entries, excluding text-only entries from this particular view.

Combined view changes presentation only. It never merges entries or changes their authorship. If both people record the same day, their separate entries appear next to one another chronologically. A side-by-side presentation for same-date entries may be added later.

Filters include:

- Year
- Month
- Author
- Favorites
- Mood
- Tags
- Entries with photographs
- Text-only entries

## Monthly chapters and yearly browsing

Each year presents up to twelve monthly chapters. Empty months remain available but visually subdued.

Each month may have:

- A custom chapter title
- A cover photograph or built-in illustrated cover
- A color palette
- A font pairing
- A decorative style
- A short introduction or quotation
- An optional monthly recap

The website will provide polished presets such as elegant cream and rose, warm vintage scrapbook, botanical green, midnight blue, soft lavender, autumn amber, and minimal black and white. Customization will use controlled choices so exported and on-screen pages remain readable and visually coherent.

## Photograph handling

When a photograph is added, the system keeps:

- The untouched original for download
- An optimized display version
- A thumbnail for calendars, timelines, and galleries
- File name, type, dimensions, size, and upload date
- Optional confirmed capture date and location metadata

The original must not be replaced by a compressed derivative. Optimized copies keep the interface fast. Display copies should not expose embedded GPS metadata unnecessarily, while the untouched original remains available to its owners.

Original photographs, generated PDFs, and complete backup archives are stored in a private Cloudflare R2 object-storage bucket owned by the infrastructure account. Both partners access these files through the diary application; neither partner has to provide personal cloud-drive space.

Every stored file uses a stable internal identifier and checksum rather than a user-editable folder path. The application issues short-lived secure download links when an authorized member requests a file. The bucket is never public. Uploads, edits, and deletions continue through the diary application so its authorship and trash rules remain enforceable.

Storage usage and connection health should be visible in settings. The application must warn both members when storage is nearly full or unable to accept an upload. Practical per-file limits will be chosen before deployment.

## Synchronization and offline behavior

The hosted database is authoritative for structured diary information. Original photographs and generated exports are stored in the private R2 bucket, and the database stores their object identifiers, ownership metadata, checksums, and relationships to entries.

Both phones synchronize with the hosted database and retrieve protected media through the application. Losing or replacing a phone must not destroy the diary. Recently viewed memories and in-progress drafts may be cached locally. Offline writing should be supported where practical, with changes synchronized after connectivity returns. Original photographs are downloaded from R2 on demand unless a user explicitly saves them to the device.

The storage account belongs to the project's infrastructure owner, while both diary members receive equal application-level access to published memories. Storage credentials remain server-side and are never exposed to either phone. The storage layer will use an S3-compatible interface so the files can be migrated to another compatible provider if cost, policy, or availability changes.

Conflicting changes to the same entry are unlikely because only its author can edit it. The system should still detect stale updates and avoid silently overwriting newer work from another device.

## Downloads, exports, and portability

Exports can be requested for an individual entry, a month, a year, one author, or the entire diary.

Supported export choices are:

### With design

A print-ready PDF preserving the selected monthly covers, colors, typography, entry text, locations, and photographs.

### Pictures only

A ZIP archive containing untouched original photographs, arranged into clear year and month folders.

### Entries only

Diary text and metadata without photographs. Human-readable PDF or Markdown and machine-readable JSON should be available.

### Everything

A complete ZIP archive containing original photographs, designed PDFs, entry data, locations, tags, monthly themes, and a restoration manifest.

Large exports may be generated in the background. The user is notified when the archive is ready, and download links expire after a reasonable period. Both members can export memories that have already been published to both. Private drafts remain solely with their author.

If the partnership is disconnected, both people retain the ability to obtain a complete read-only export of previously published memories. Each person's unpublished drafts remain private.

## Privacy and security

The first version uses secure private hosting with:

- Authenticated access
- Exactly two approved diary members
- Server-side membership and ownership checks on every protected operation
- Encrypted network connections
- Managed private database and private object storage
- Server-only storage credentials
- Short-lived authorized links for protected uploads and downloads
- Expiring invitation and download links
- Login or new-device alerts where supported
- A way to review and revoke old devices or sessions
- Recoverable deletion and dependable backups

End-to-end encryption is not part of the first version. It may be investigated later because it affects account recovery, search, exports, previews, and multi-device synchronization. This decision must be clearly communicated rather than implying end-to-end encryption where it does not exist.

## First version

The first usable release will support:

- Responsive website optimized for phones
- Installable app-like experience where supported by the phone
- Interface localization in English, Korean, and Indonesian
- Locale-aware dates, times, numbers, and plural forms
- Diary content preserved exactly as each author writes it, without automatic translation
- Individual Google-based accounts, subject to final hosting compatibility
- Creation of one private diary for two people
- Secure, single-use partner invitation and pairing
- Equal diary membership with individually owned entries
- Text-only, photo-only, and text-with-photo entries
- Draft and published states
- Optional date, time, location, mood, tags, and favorite status
- Original-quality photograph preservation
- Cloudflare R2 storage for original photographs and generated exports
- Optimized thumbnails and display images
- Combined, Mine, and Partner views
- Diary, timeline, calendar, and gallery browsing
- Year, month, and author filtering
- Customizable monthly covers, titles, colors, and design presets
- Individual entry, monthly, yearly, author-specific, and complete exports
- Designed PDF, pictures-only, entries-only, and complete-backup formats
- Thirty-day recoverable trash
- Basic revision protection
- Private synchronization across both members' phones
- Basic offline caching and draft resilience
- Visible storage usage

The goal of the first version is a dependable private diary, not a messaging or social-network application.

## Next versions

Later releases may add:

- Side-by-side presentation of separate entries written for the same date
- Interactive map of memory locations
- Monthly recap creation and reflection prompts
- “On this day” and anniversary resurfacing
- Optional reminders and partner notifications
- Biometric or short-PIN unlock on trusted phones
- More monthly themes, cover illustrations, and layout controls
- Print-book layouts and possible physical book ordering
- Audio, short video, drawings, or scanned keepsakes
- Advanced search across entry text, locations, and tags
- Selective offline download of whole months or years
- Stronger revision history and activity auditing
- Import from common journal export formats
- Automatic scheduled personal backups
- Storage-plan controls if photo usage becomes large
- Additional interface languages beyond English, Korean, and Indonesian
- Careful investigation of end-to-end encryption and its recovery model

These additions should not weaken individual authorship, exportability, or privacy.

## Explicitly out of scope for the first version

- Public profiles or public diary pages
- Social feeds, follower systems, likes, or public comments
- Couple messaging, calls, or live location tracking
- Editing a partner's entries
- Entries jointly owned or co-authored by both people
- Automatic AI-written diary entries
- Background location collection
- Physical photo-book ordering
- Unverified claims of end-to-end encryption

## Working technical direction

The anticipated architecture is:

- A responsive web application installable on supported phones
- A server-side membership layer connecting two users to one diary
- Supabase Auth with Google sign-in for individual identities
- Supabase PostgreSQL for users, diary membership, entries, locations, themes, tags, permissions, and file metadata
- A private Cloudflare R2 bucket for original photographs, thumbnails, optimized display images, designed PDFs, and complete backup archives
- An S3-compatible storage adapter so the archive can be migrated to another provider without rewriting the diary
- Background processing for image derivatives and large exports
- Local browser storage only for preferences, cache, and resilient drafts—not as the sole copy of diary records

The application will use TypeScript with a React-based, Next.js-style progressive web application architecture. SQL will define the relational schema and row-level security policies. HTML and CSS will provide responsive and printable diary layouts.

Cloudflare R2 is the initial storage provider for original media and exports. Its current free allowance can support early use, but no third-party provider can guarantee large free storage for a lifetime. The application therefore treats portability as a core requirement: file metadata is provider-neutral, full archives remain downloadable, and an independent backup can be copied periodically to personal storage or an external drive. The exact hosting provider, storage limits, and operating cost will be reviewed before deployment and as usage grows.

## Planning documents

- [Screen map and user flows](docs/SCREEN_FLOWS.md)
- [Technical design](docs/TECHNICAL_DESIGN.md)
- [Mobile first wireframes](docs/WIREFRAMES.md)

## Offline first version

The functional local application is the self-contained `source/index.html`. Its CSS and JavaScript are embedded so the UI and interactions work without a backend or internet connection. The editable source files are `source/index-modular.html`, `source/v1.css`, and `source/v1.js`; `npm run build` combines them into `source/index.html`.

### Open as a local HTML file

Build the self-contained file after changing the modular HTML, CSS, or JavaScript:

```sh
npm run build
npm test
```

Then open `source/index.html` directly in a modern browser, for example by double-clicking the file. No localhost server, account, or internet connection is required. Diary entries and photographs remain in that browser profile's IndexedDB/localStorage.

Browser storage for a `file://` page is browser- and file-location-specific. Keep the HTML file at the same path and use the same browser profile. Export complete backups regularly before moving the file, clearing browser data, or changing devices. Service workers and installable-PWA behavior are intentionally inactive in direct-file mode.

### Installable PWA package

`npm run build` also creates `dist/`, containing only the production HTML, manifest, service worker, SVG favicon, and PNG application icons. Deploy this folder to an HTTPS static host to make Our Diary installable from a browser. Android browsers can offer an Install action; on iPhone, use Safari's Add to Home Screen action.

The installed PWA still stores entries and photographs in that device's browser storage. Installing the same URL on another device creates a separate empty local diary until a synchronized backend is added.

There is no first-run form. A new browser creates a local default profile automatically
and opens directly on the scrapbook cover. Diary name, relationship date, language,
theme, and PIN options remain available in Settings.

The scrapbook home can also include repository-managed media from `memories/YYYY/MM`.
`month.txt` supplies the month's introduction and a text file matching a media
basename supplies its caption. The build generates a static manifest and copies the
media into the GitHub Pages package; detailed rules are in `memories/README.md`.

### GitHub Pages hosting

The repository includes `.github/workflows/pages.yml`. Every push to `main` runs the tests, builds `dist/`, and deploys it with GitHub Pages. One-time repository creation, Pages activation, update, and phone-installation instructions are in [GITHUB_PAGES.md](GITHUB_PAGES.md).

It supports:

- Two local author profiles with manual author switching and immutable entry authorship
- Locally persisted diary entries and monthly chapter settings
- Create, read, edit, trash, restore, and permanently delete
- Author ownership that prevents editing the other profile's entries
- Private draft and published states, plus local editor autosave
- Multiple optional original-quality photographs per entry, stored in IndexedDB
- Individual and gallery-wide original-photo downloads
- Optional dates, times, locations, moods, tags, and favorites
- Combined, Mine, and Partner views
- Chapter-card and timeline reading layouts
- Search plus year, month, author, favorite, photo, text-only, and draft filtering
- Navigable calendar with distinct favorite/regular markers and multi-entry days
- Photo gallery
- Custom monthly title, introduction, and six design themes
- Relationship-date counter
- English, Korean, and Indonesian interface localization
- Complete restorable JSON backup containing original photographs
- Entries-only Markdown, pictures-only downloads, and print/PDF-with-design export
- Backup import/restore and a 30-day local trash policy
- Storage-use estimate where supported by the browser
- Responsive phone and desktop layouts
- Installable PWA metadata, standalone iPhone display mode, and an offline application-shell cache

All data stays inside the browser profile on the current device. Clearing browser data removes the diary, so complete backups should be downloaded regularly. The offline version can switch between two local authors for review, but it cannot provide real identity security between those authors on one device.

The project is PWA-ready. When these files are later served from a private HTTPS URL, Safari can add the diary to the iPhone Home Screen and open it in a standalone window. The service worker caches only same-origin application files; it does not upload or synchronize diary entries or photographs. Opening `source/index.html` directly still works as before, but installation as an app requires HTTPS hosting.

Cloud accounts, secure Google authentication, pairing invitations, phone-to-phone synchronization, server-enforced permissions, and Cloudflare R2 storage remain future connected-version work. Those features cannot truthfully function without a network and backend, so the offline review build does not simulate a real connection.

The earlier presentation prototype is preserved as `source/interactive-mock.html`; its companion files are `source/styles.css` and `source/app.js`.

## Status

This document describes the agreed product requirements and the complete offline review version. The screen flows, technical design, and mobile-first wireframes are documented. Production authentication, private cloud storage, and phone-to-phone synchronization remain future connected-version work.
