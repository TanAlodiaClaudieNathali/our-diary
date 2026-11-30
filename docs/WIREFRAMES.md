# Our Diary Mobile First Wireframes

These low-fidelity wireframes define the structure, hierarchy, and interaction of the first release before visual styling or implementation. They use the working name Our Diary and assume an elegant cream-and-rose journal with restrained scrapbook details.

## Wireframe conventions

- `[ Action ]` is a button.
- `( Choice )` is a selected or selectable option.
- `○` is an unselected item and `●` is selected.
- `▧` is an image or cover placeholder.
- `⋯` opens secondary actions.
- Bottom navigation remains visible on the main authenticated screens.
- Author colors and avatars supplement names but never replace text labels.

## Mobile frame

The primary design target is a phone viewport around 390 pixels wide. Essential actions remain reachable with one hand. Content may grow vertically; important forms do not use horizontally scrolling controls.

## Welcome and authentication

```text
┌──────────────────────────────┐
│                         EN ▾ │
│                              │
│             ♡                │
│          Our Diary           │
│                              │
│  A private place for two     │
│  people to keep their story. │
│                              │
│      ▧ monthly diary art     │
│                              │
│  [ G  Continue with Google ] │
│                              │
│  Private by default          │
│  Each person owns their      │
│  entries.                    │
│                              │
│  Privacy · Terms             │
└──────────────────────────────┘
```

Language opens a bottom sheet with English, 한국어, and Bahasa Indonesia. The authentication action is the only primary button.

## Personal profile setup

```text
┌──────────────────────────────┐
│ ←        Your profile        │
│                              │
│             ◯                │
│       [ Add profile photo ]  │
│                              │
│ Display name                 │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ └──────────────────────────┘ │
│                              │
│ Interface language           │
│ [ English                 ▾ ]│
│                              │
│ Time zone                    │
│ [ Asia/Seoul              ▾ ]│
│                              │
│        [ Continue ]          │
└──────────────────────────────┘
```

The authenticated email appears as quiet supporting text below the display name field and cannot be accidentally edited.

## Create or join a diary

```text
┌──────────────────────────────┐
│        Begin your story      │
│                              │
│ ┌──────────────────────────┐ │
│ │            ＋            │ │
│ │ Create a new diary       │ │
│ │ Start and invite your    │ │
│ │ partner afterward.       │ │
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │            ♡             │ │
│ │ Join a partner's diary   │ │
│ │ Use an invitation link   │ │
│ │ or pairing code.         │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

Both choices are equal cards. Creating a diary is not framed as an administrator role.

## Create diary

```text
┌──────────────────────────────┐
│ ←       Create diary         │
│                              │
│ Diary name                   │
│ ┌──────────────────────────┐ │
│ │ Our Diary                │ │
│ └──────────────────────────┘ │
│                              │
│ Relationship start date      │
│ [ Optional             📅 ]  │
│                              │
│ Default monthly style        │
│ ┌──────┐ ┌──────┐ ┌──────┐ │
│ │cream │ │green │ │night │ │
│ │  ●   │ │  ○   │ │  ○   │ │
│ └──────┘ └──────┘ └──────┘ │
│                              │
│        [ Create diary ]      │
└──────────────────────────────┘
```

## Invite partner

```text
┌──────────────────────────────┐
│ ←       Invite partner       │
│                              │
│        Your diary is ready   │
│                              │
│  Send one private invitation │
│  to the person joining you.  │
│                              │
│ ┌──────────────────────────┐ │
│ │ Pairing code             │ │
│ │        LOVE-4821         │ │
│ │ Expires in 23:58:42      │ │
│ └──────────────────────────┘ │
│                              │
│ [ Copy link ]  [ Share ]     │
│                              │
│ [ Revoke this invitation ]   │
│                              │
│       [ I'll do this later ] │
└──────────────────────────────┘
```

The real interface does not use a predictable example code. The invitation never previews diary content.

## Join confirmation

```text
┌──────────────────────────────┐
│ ←         Join diary         │
│                              │
│             ◯                │
│           Partner            │
│        invited you to        │
│                              │
│          “Our Diary”         │
│                              │
│  You will both read all      │
│  published memories. Only    │
│  each author can edit their  │
│  own entries.                │
│                              │
│       [ Accept invitation ]  │
│       [ Decline ]            │
└──────────────────────────────┘
```

## Home

```text
┌──────────────────────────────┐
│ Our Diary            🔍  ◯   │
│                              │
│ ┌──────────────────────────┐ │
│ │ ▧ October cover          │ │
│ │                          │ │
│ │ OCTOBER 2026             │ │
│ │ Our Quiet Adventures     │ │
│ │ 12 memories · 28 photos  │ │
│ └──────────────────────────┘ │
│                              │
│ [ Combined ][ Mine ][Partner]│
│                              │
│ Continue writing             │
│ ┌──────────────────────────┐ │
│ │ Draft · Today            │ │
│ │ A small thing I loved…   │ │
│ └──────────────────────────┘ │
│                              │
│ Recent memories              │
│ ┌──────────────────────────┐ │
│ │ ◯ Me · Oct 7 · Seoul     │ │
│ │ The walk after dinner    │ │
│ │ ▧  ▧                     │ │
│ └──────────────────────────┘ │
│                              │
│ Home  Diary  ＋  Calendar ⚙  │
└──────────────────────────────┘
```

The current monthly cover is the visual anchor. The centered create control remains the most prominent navigation action.

## Empty home

```text
┌──────────────────────────────┐
│ Our Diary                ◯   │
│                              │
│ ┌──────────────────────────┐ │
│ │      OCTOBER 2026        │ │
│ │    A new chapter         │ │
│ │   subtle illustration   │ │
│ └──────────────────────────┘ │
│                              │
│  Every memory can begin      │
│  with words. A photo is      │
│  always optional.            │
│                              │
│  [ Write a memory ]          │
│  [ Add one with photos ]     │
│                              │
│  Customize this month        │
│                              │
│ Home  Diary  ＋  Calendar ⚙  │
└──────────────────────────────┘
```

## Entry editor

```text
┌──────────────────────────────┐
│ ×       New memory     Draft │
│                              │
│ Writing as  ◯ Your Name      │
│                              │
│ Title                        │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ └──────────────────────────┘ │
│                              │
│ Date            Time         │
│ [ Oct 7, 2026 ] [ Optional ] │
│                              │
│ Tell the story…              │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ │                          │ │
│ │                          │ │
│ └──────────────────────────┘ │
│                              │
│ [＋ Photos ] [⌖ Location ]   │
│ [☺ Mood   ] [# Tags      ]   │
│                              │
│ ☆ Mark as favorite           │
│                              │
│ Saved                        │
│ [ Save draft ] [ Preview ]   │
└──────────────────────────────┘
```

The publish action appears in Preview so the user can confirm the partner-facing result. On long screens, the status and actions remain in a sticky bottom area above the keyboard when practical.

## Add photographs

```text
┌──────────────────────────────┐
│ ←        Photographs         │
│                              │
│ 3 originals · 18.4 MB        │
│                              │
│ ┌────────┐ ┌────────┐        │
│ │ 1  ▧   │ │ 2  ▧   │        │
│ │     ×  │ │     ×  │        │
│ └────────┘ └────────┘        │
│ ┌────────┐ ┌────────┐        │
│ │ 3  ▧   │ │   ＋   │        │
│ │     ×  │ │  Add   │        │
│ └────────┘ └────────┘        │
│                              │
│ ↕ Hold and drag to reorder   │
│                              │
│ Original files are preserved.│
│                              │
│           [ Done ]           │
└──────────────────────────────┘
```

Each tile exposes upload progress or failure without blocking successful files.

## Add location

```text
┌──────────────────────────────┐
│ ←          Location          │
│                              │
│ [ Search a place…          ] │
│                              │
│ ┌──────────────────────────┐ │
│ │                          │ │
│ │          map             │ │
│ │           ●              │ │
│ │                          │ │
│ └──────────────────────────┘ │
│                              │
│ Place name                   │
│ [ Seoul Forest            ]  │
│ Address                      │
│ [ Optional                ]  │
│                              │
│ ● Approximate  ○ Exact       │
│                              │
│ [ Use current location ]     │
│ [ Save location ]            │
└──────────────────────────────┘
```

The screen also supports place name only when no map service or permission is available.

## Entry preview

```text
┌──────────────────────────────┐
│ ←           Preview          │
│                              │
│          OCTOBER 7           │
│                              │
│    The walk after dinner     │
│                              │
│  ◯ Your Name · Seoul Forest  │
│                              │
│ ┌──────────────────────────┐ │
│ │        photo             │ │
│ └──────────────────────────┘ │
│                              │
│ We stayed outside longer     │
│ than we planned…             │
│                              │
│ [ Back to edit ] [ Publish ] │
└──────────────────────────────┘
```

Publishing includes a concise confirmation that the partner will be able to read the entry.

## Year library

```text
┌──────────────────────────────┐
│ Diary                 🔍  ⋯  │
│                              │
│       ‹   2026   ›           │
│ [ Combined ][ Mine ][Partner]│
│                              │
│ ┌────────────┐ ┌────────────┐│
│ │ ▧ JANUARY  │ │ ▧ FEBRUARY ││
│ │ 8 memories│ │ 3 memories ││
│ └────────────┘ └────────────┘│
│ ┌────────────┐ ┌────────────┐│
│ │   MARCH    │ │ ▧ APRIL    ││
│ │ No entries │ │ 6 memories ││
│ └────────────┘ └────────────┘│
│             ⋮                │
│                              │
│ Home  Diary  ＋  Calendar ⚙  │
└──────────────────────────────┘
```

Empty months remain selectable and use a quieter surface than months with entries.

## Monthly chapter

```text
┌──────────────────────────────┐
│ ← October 2026          ⋯    │
│                              │
│ ┌──────────────────────────┐ │
│ │ ▧ Our Quiet Adventures  │ │
│ │ [ Customize ]           │ │
│ └──────────────────────────┘ │
│                              │
│ [ Combined ][ Mine ][Partner]│
│ Diary · Timeline · Calendar  │
│ Gallery                      │
│                              │
│ ┌──────────────────────────┐ │
│ │ OCT 7 · ◯ Your Name     │ │
│ │ The walk after dinner   │ │
│ │ ▧                        │ │
│ │ We stayed outside…      │ │
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │ OCT 7 · ◯ Partner       │ │
│ │ What I remember         │ │
│ │ A separate entry…      │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

Same-day entries remain separate cards. Their proximity communicates a shared date without implying co-authorship.

## Calendar

```text
┌──────────────────────────────┐
│ Calendar              Filter │
│                              │
│      ‹  October 2026  ›      │
│ Mo Tu We Th Fr Sa Su         │
│           1  2  3  4        │
│  5  6 [7]  8  9 10 11       │
│       ●●                     │
│ 12 13 14 15 16 17 18        │
│ 19 20 21 22 23 24 25        │
│ 26 27 28 29 30 31           │
│                              │
│ October 7 · 2 memories       │
│ ┌──────────────────────────┐ │
│ │ ◯ Your Name · 19:20     │ │
│ │ The walk after dinner   │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ ◯ Partner · 22:10       │ │
│ │ What I remember         │ │
│ └──────────────────────────┘ │
│                              │
│ Home  Diary  ＋  Calendar ⚙  │
└──────────────────────────────┘
```

Author indicators use distinct shapes or initials in addition to color.

## Gallery

```text
┌──────────────────────────────┐
│ ← October gallery      Filter│
│                              │
│ [ Combined ][ Mine ][Partner]│
│                              │
│ ┌────────┐ ┌────────┐        │
│ │   ▧    │ │   ▧    │        │
│ │ Oct 7  │ │ Oct 7  │        │
│ └────────┘ └────────┘        │
│ ┌────────┐ ┌────────┐        │
│ │   ▧    │ │   ▧    │        │
│ │ Oct 12 │ │ Oct 21 │        │
│ └────────┘ └────────┘        │
│                              │
│ Photos open their diary      │
│ entry and retain authorship. │
└──────────────────────────────┘
```

## Entry detail

```text
┌──────────────────────────────┐
│ ←                         ⋯  │
│                              │
│          OCTOBER 7           │
│    The walk after dinner     │
│                              │
│ ◯ Your Name · 19:20          │
│ ⌖ Seoul Forest               │
│                              │
│ ┌──────────────────────────┐ │
│ │       photograph        │ │
│ └──────────────────────────┘ │
│                              │
│ We stayed outside longer…    │
│                              │
│ # date-night  ☺ peaceful     │
│                              │
│ [ Download ]                 │
│                              │
│ Author only: Edit · Delete   │
└──────────────────────────────┘
```

The overflow menu offers only actions authorized for the signed-in member.

## Customize month

```text
┌──────────────────────────────┐
│ ×      Customize October     │
│                              │
│ ┌──────────────────────────┐ │
│ │      live cover preview │ │
│ │ Our Quiet Adventures    │ │
│ └──────────────────────────┘ │
│                              │
│ Chapter title                │
│ [ Our Quiet Adventures    ]  │
│                              │
│ Introduction                 │
│ [ Optional reflection…    ]  │
│                              │
│ Cover                        │
│ [ Photo ] [ Illustration ]   │
│                              │
│ Theme                        │
│ [ Cream ] [ Green ] [ Night ]│
│                              │
│ Font      Decoration         │
│ [ Serif ▾] [ Subtle       ▾] │
│                              │
│ [ Preview PDF ] [ Save ]     │
└──────────────────────────────┘
```

Controls expose curated choices instead of arbitrary design values.

## Search and filter

```text
┌──────────────────────────────┐
│ ← Search memories            │
│ [ Search titles and text…  ] │
│                              │
│ Year        Month            │
│ [ All ▾ ]   [ All ▾ ]        │
│                              │
│ Author                       │
│ ● Combined ○ Mine ○ Partner  │
│                              │
│ Type                         │
│ □ Favorites  □ With photos   │
│ □ Text only                  │
│                              │
│ Mood            Tags         │
│ [ Any ▾ ]       [ Any ▾ ]    │
│                              │
│ Location                     │
│ [ Any place ▾ ]              │
│                              │
│ [ Clear ]   [ Show results ] │
└──────────────────────────────┘
```

## Export

```text
┌──────────────────────────────┐
│ ←        Export diary        │
│                              │
│ What should be included?     │
│ ● One entry                  │
│ ○ October 2026               │
│ ○ All of 2026                │
│ ○ One author                 │
│ ○ Entire diary               │
│                              │
│ Choose a format              │
│ ┌──────────────────────────┐ │
│ │ Designed PDF            │ │
│ │ Preserves monthly style │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Pictures only           │ │
│ │ Original files in ZIP   │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Entries only            │ │
│ │ PDF, Markdown, or JSON  │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Everything              │ │
│ │ Complete restore archive│ │
│ └──────────────────────────┘ │
│                              │
│ Estimated size: 1.8 GB       │
│       [ Prepare export ]     │
└──────────────────────────────┘
```

## Export progress

```text
┌──────────────────────────────┐
│ ←          Exports           │
│                              │
│ Preparing                    │
│ ┌──────────────────────────┐ │
│ │ Entire diary · Everything│ │
│ │ Processing photos…  62% │ │
│ └──────────────────────────┘ │
│                              │
│ Ready                        │
│ ┌──────────────────────────┐ │
│ │ October · Designed PDF  │ │
│ │ Expires in 5 days       │ │
│ │ [ Download ]            │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

## Settings

```text
┌──────────────────────────────┐
│ Settings                     │
│                              │
│ ◯ Your Name                  │
│ your@email.example           │
│                              │
│ Personal                     │
│ Profile                    › │
│ Language                  EN │
│ Time zone          Asia/Seoul│
│                              │
│ Our Diary                    │
│ Diary details              › │
│ Partner                    ◯ │
│ Monthly defaults           › │
│ Activity history           › │
│                              │
│ Data                         │
│ Storage          3.2 / 10 GB │
│ Exports                    › │
│ Trash                      › │
│ Download complete backup   › │
│                              │
│ Security and privacy       › │
│ Sign out                     │
│                              │
│ Home  Diary  ＋  Calendar ⚙  │
└──────────────────────────────┘
```

## Storage status

```text
┌──────────────────────────────┐
│ ←          Storage           │
│                              │
│ 3.2 GB used                  │
│ ███████░░░░░░░░░  10 GB     │
│                              │
│ Original photos     2.8 GB   │
│ Display images      280 MB   │
│ Exports             120 MB   │
│ Other                20 MB   │
│                              │
│ Storage provider             │
│ Cloudflare R2 · Connected    │
│                              │
│ [ Download complete backup ] │
└──────────────────────────────┘
```

The displayed allowance comes from actual configuration rather than a hard-coded value.

## Trash

```text
┌──────────────────────────────┐
│ ←           Trash            │
│                              │
│ Only entries you deleted     │
│ appear here.                 │
│                              │
│ ┌──────────────────────────┐ │
│ │ Oct 2 · Rainy afternoon │ │
│ │ Removed 3 days ago      │ │
│ │ Deletes in 27 days      │ │
│ │ [ Restore ]        ⋯    │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

## Offline and synchronization indicators

Normal connectivity stays quiet. Status appears only when useful:

```text
┌──────────────────────────────┐
│ Offline — draft saved here   │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Back online — synchronizing  │
└──────────────────────────────┘

┌──────────────────────────────┐
│ Could not save               │
│ Your local draft is safe.    │
│ [ Try again ]                │
└──────────────────────────────┘
```

## Desktop adaptation

Desktop retains the same information architecture and does not introduce separate features.

```text
┌──────────────┬───────────────────────────────┬──────────────────┐
│ Our Diary    │ October 2026                  │ Entry details    │
│              │                               │                  │
│ Home         │ ┌───────────┐ ┌───────────┐  │ Author           │
│ Diary        │ │ entry     │ │ entry     │  │ Date             │
│ Calendar     │ │ card      │ │ card      │  │ Location         │
│ Gallery      │ └───────────┘ └───────────┘  │                  │
│              │                               │ Full selected    │
│ ＋ New entry │ ┌───────────┐ ┌───────────┐  │ entry or editing │
│              │ │ entry     │ │ entry     │  │ controls         │
│ Settings     │ └───────────┘ └───────────┘  │                  │
└──────────────┴───────────────────────────────┴──────────────────┘
```

The left rail replaces bottom navigation. The main content uses one or two reading columns depending on width. A right detail panel appears only when it improves browsing; entry reading can still use a focused full-width page.

## Responsive breakpoints

- **Phone:** one content column and bottom navigation
- **Large phone and small tablet:** one generous column or two-column gallery
- **Tablet:** navigation rail with one or two content columns
- **Desktop:** navigation rail, central content, and optional details panel

Breakpoints follow available content width rather than specific device brands.

## Visual direction for high fidelity design

The next visual pass should apply:

- Warm ivory background rather than pure white
- Dusty rose as the primary accent
- Deep brown-gray for readable text
- Editorial serif for diary titles with a Korean-capable companion font
- Neutral sans-serif for controls and metadata
- Subtle paper texture used sparingly
- Fine borders, soft shadows, and restrained taped-photo details
- Month-specific theme tokens without changing navigation structure
- Motion limited to calm page, cover, and state transitions

The design should feel intimate and enduring, not like social media and not excessively decorative.

## Wireframe validation checklist

- A new user can distinguish creating from joining a diary.
- Pairing clearly identifies the intended partner before acceptance.
- Every entry displays exactly one author.
- Combined, Mine, and Partner affect presentation only.
- Text-only creation is as prominent as adding photographs.
- Location remains optional.
- Monthly customization cannot make content unreadable.
- Original-photo and complete-backup downloads are easy to find.
- Partner entries never expose mutation controls.
- Offline status reassures the author that a local draft is safe.
- English, Korean, and Indonesian labels fit without truncating essential meaning.
