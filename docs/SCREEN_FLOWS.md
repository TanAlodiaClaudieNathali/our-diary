# Our Diary Screen Map and User Flows

This specification defines the first-version screens and the paths that two people follow to create, share, read, customize, and export a private relationship diary. The interface is optimized for phones and supports English, Korean, and Indonesian from the first release.

## Navigation model

The signed-in mobile interface uses five primary destinations:

1. **Home** — current month, recent entries, and quick actions
2. **Diary** — combined, mine, or partner reading views
3. **Calendar** — memories organized by date
4. **Create** — a prominent action for a new entry
5. **Settings** — profiles, diary, language, storage, export, and security

Gallery is available from Diary and monthly chapters rather than occupying a permanent navigation item. Desktop layouts may show the same destinations in a side rail.

## Global interface rules

- The active author is always visible near creation and editing controls.
- Partner entries never display edit or delete controls.
- Drafts have a clear private label and never appear in the partner's interface.
- Combined presentation never implies joint authorship.
- Text-only entries receive the same visual weight as entries with photographs.
- Location is optional and never requested in the background.
- Destructive actions explain their effect and require confirmation.
- Loading, empty, offline, error, and storage-full states are designed for every major screen.
- All essential actions are usable by keyboard and screen reader, with readable contrast and touch targets.

## Public and account screens

### Welcome

Purpose: introduce the private diary and begin authentication.

Content:

- App name and short explanation
- Language selector
- Continue with Google
- Privacy summary
- Link to terms and privacy policy

The selected interface language is remembered before sign-in.

### Google sign-in callback

Purpose: complete authentication and safely return to the app.

States:

- Signing in
- Consent or account-selection error
- Existing member redirect
- New user redirect to profile setup

### Personal profile setup

Required fields:

- Display name
- Optional profile photograph
- Interface language: English, Korean, or Indonesian
- Time zone, detected but editable

The Google email is shown as account identity and is not used as the public diary name unless the user chooses it.

## Diary creation and pairing

### Choose setup path

A new user chooses one action:

- Create a new diary
- Join a partner's diary

### Create diary

Fields:

- Diary name
- Optional relationship start date
- Default monthly theme
- Primary time zone

After creation, the user becomes the first equal member, not a permanent superior administrator.

### Invite partner

The screen generates:

- Single-use invitation link
- Short pairing code
- Expiration time
- Share and copy controls
- Revoke and regenerate action

No diary content is exposed through the invitation preview.

### Join diary

The invited person sees:

- Diary name
- Inviter's display name and profile image
- Clear statement that the diary supports exactly two people
- Accept or decline

Acceptance requires an authenticated account and explicit confirmation. An expired, revoked, already-used, or self-issued invitation receives a distinct error explanation.

### Pairing complete

Both members see the two profiles, diary name, and a short explanation of authorship:

- Each person writes their own entries.
- Both can read published entries.
- Only the author can edit an entry.

The next action opens the current month or creates the first entry.

## Home screen

The home screen prioritizes the current chapter and continuing the diary.

Content:

- Current month cover, title, and theme
- Combined, Mine, and Partner segmented control
- Create entry action
- Recent published entries
- Signed-in user's unfinished drafts
- Favorite memory shortcut
- Storage warning when relevant
- Offline or synchronization status when relevant

Empty state:

- Friendly explanation that photographs are optional
- Create a text memory
- Add a memory with photographs
- Customize this month

## Create and edit entry flow

### Entry editor

Fields:

- Title
- Diary text
- Memory date
- Optional time
- Optional photographs
- Optional location
- Optional mood
- Optional tags
- Favorite marker

The author is fixed to the signed-in account and cannot be reassigned. Creation time and editing time are recorded automatically but do not replace the memory date.

Actions:

- Save private draft
- Preview
- Publish
- Cancel

Autosave protects the current author's work locally and synchronizes when possible. A visible status distinguishes saved, saving, offline, and failed states.

### Add photographs

The user can select one or more supported image files. Before upload, the screen shows:

- Thumbnails
- File count and total size
- Reorder control
- Remove control
- Upload progress

The original remains unchanged. Display copies may remove location metadata. Any discovered capture date or location is offered as a suggestion and never applied without confirmation.

### Add location

The user can:

- Search for a place
- Enter a place name or address manually
- Choose the phone's current location after granting permission
- Adjust or remove a map pin
- Save a general place without precise coordinates

Location permission denial does not block entry creation.

### Preview and publish

Preview uses the current monthly design and shows exactly what the partner will see. Publishing confirms that the entry becomes visible to the partner.

### Edit existing entry

Only the author sees edit controls. Saving checks whether a newer version exists on another device before overwriting it.

### Delete entry

Deletion moves the entry and associated media references to Trash for 30 days. The confirmation states that the partner will no longer see it. Permanent file removal happens only after the recovery period and backup rules are satisfied.

## Diary browsing

### Year library

The year selector opens a grid or list of twelve monthly chapters. Each month shows:

- Custom cover
- Month and chapter title
- Entry count
- Optional photo count
- Authors represented

Users can move between years without losing their selected author filter.

### Monthly chapter

Header:

- Cover image or illustration
- Month and year
- Custom title and introduction
- Theme controls for authorized shared settings

Views:

- Diary
- Timeline
- Calendar
- Gallery

Filters:

- Combined
- Mine
- Partner
- Favorites
- Mood
- Tags
- With photographs
- Text only

### Diary view

Entries appear as designed pages using the monthly theme. Author identity, memory date, optional location, text, and optional photographs remain clear. Page decoration must not reduce readability.

### Timeline view

Entries appear in chronological order with compact metadata and expandable content. Separate entries from the same date remain separate.

### Calendar view

Days with entries show author indicators and a memory count. Selecting a day opens its separate entries in chronological order.

### Gallery view

Only entries containing photographs appear. Selecting a photograph opens the entry that owns it, not an isolated social-media lightbox.

### Entry detail

Content:

- Author
- Memory date and optional time
- Title and text
- Original-order photographs
- Optional location
- Mood and tags
- Favorite state
- Download actions

The author's interface includes edit and delete. The partner's interface is read-only.

## Monthly customization

### Customize chapter

Controls:

- Chapter title
- Introduction or quotation
- Cover photograph or provided illustration
- Theme preset
- Color variation
- Font pairing
- Decorative intensity

The editor previews phone and printable layouts. Unsafe color combinations are rejected or automatically corrected for contrast. Either member may customize the shared chapter, and important changes appear in activity history.

## Search and filters

Search covers titles, entry text, location names, and tags that the signed-in member may read. Results can be narrowed by:

- Year and month
- Author
- Favorites
- Mood
- Location
- With photographs or text only

Private drafts appear only in their author's results.

## Export flow

### Choose export scope

- One entry
- One month
- One year
- One author
- Entire diary

### Choose export contents

- Designed PDF
- Original pictures only
- Entries only
- Everything

The screen explains the resulting format and estimated size. Large exports run in the background.

### Export status

States:

- Queued
- Preparing
- Ready to download
- Expired
- Failed with retry

Ready downloads use an expiring secure link. Export history shows scope, creator, format, date, expiration, and download action.

## Trash and recovery

Trash is private by authorship: each member manages only entries they deleted. An item shows its remaining recovery period. Restore returns it to its previous draft or published state. Permanent deletion requires a second confirmation.

## Settings

### Personal profile

- Display name
- Profile photograph
- Interface language
- Time zone
- Sign out
- Active sessions or devices where supported

### Shared diary

- Diary name
- Relationship start date
- Default monthly theme
- Partner status
- Activity history
- Disconnect partnership process

### Language and formatting

- English
- Korean
- Indonesian
- Locale-appropriate dates and numbers
- First day of week
- Time format

Changing interface language does not translate or alter diary entries.

### Storage

- Used and available storage
- Original-photo usage
- Derived-image usage
- Export usage
- Provider status
- Download complete backup

### Security and privacy

- Account identity
- Location-permission explanation
- Revoke sessions where supported
- Privacy policy
- Data export
- Account and diary disconnection rules

## Partnership disconnection

This flow is deliberately slower than ordinary settings changes.

1. Explain that new shared access and synchronization will stop.
2. Offer each member a complete read-only export of previously published memories.
3. Preserve each author's private drafts only for that author.
4. Require explicit confirmation and recent authentication.
5. Record the disconnection event.

The first version should not permanently destroy the shared history as an automatic side effect of disconnecting.

## Localization behavior

Interface strings are maintained separately from application code for:

- English (`en`)
- Korean (`ko`)
- Indonesian (`id`)

The app uses the user's saved language, then browser language, then English as fallback. Missing translations fall back to English without exposing translation keys. Layouts must accommodate longer Indonesian and English labels and Korean line-breaking behavior.

Dates, times, numbers, plural forms, and relative-time phrases use locale-aware formatting. User-authored diary text, titles, tags, quotations, and place names are stored exactly as written and are not automatically translated.

## First-version acceptance journeys

The first version is ready when both members can complete these journeys reliably:

1. Sign in separately, pair once, and reopen the same private diary on another phone.
2. Create a text-only draft offline, reconnect, publish it, and see it on the partner's phone.
3. Publish an entry with original photographs and optional location, then download the unchanged original.
4. View the same month as Combined, Mine, and Partner without changing authorship.
5. Customize a monthly chapter and see the design in its PDF export.
6. Filter memories by year, month, and author.
7. Export pictures only, entries only, designed pages, and a complete backup.
8. Delete and restore an authored entry without allowing the partner to edit it.
9. Change the interface between English, Korean, and Indonesian without altering diary content.
