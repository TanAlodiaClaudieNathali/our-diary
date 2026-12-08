# Gallery media

Put every gallery image and video directly in this directory. The filename is the
memory date in `YYMMDD` format:

```text
media/
  251120.png
```

If one date has multiple media files, number all of them with an underscore:

```text
media/
  251120_1.jpg
  251120_2.mp4
```

`251120` means 20 November 2025. The `_1`, `_2`, and later suffixes keep multiple
media files on the same date in order. Do not use hyphens or descriptive text in
media filenames.

Supported images: AVIF, GIF, JPEG, PNG, and WebP.

Supported videos: M4V, MOV, MP4, and WebM.

One audio file in this directory becomes looping background music. Its filename does
not need a date. MPEG (`.mpeg`, `.mp3`, `.mpga`), AAC, M4A, OGG, and WAV are
supported. If several audio files exist, only the first filename alphabetically is
used. Audio is not counted as gallery media.

Run `npm test` after changing files. The build validates each date, copies valid
media into `dist/media/`, and generates the calendar manifest for GitHub Pages.

Everything committed in this directory is publicly available through GitHub Pages.
