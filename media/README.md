# Gallery media

Put every gallery image and video directly in this directory. The filename is the
memory date in `YYMMDD` format:

```text
media/
  251120.png
  251120.txt
```

If one date has multiple media files, number all of them with an underscore:

```text
media/
  251120_1.jpg
  251120_1.txt
  251120_2.mp4
  251120_2.txt
```

`251120` means 20 November 2025. The `_1`, `_2`, and later suffixes keep multiple
media files on the same date in order. Do not use hyphens or descriptive text in
media filenames.

A UTF-8 `.txt` file with the same basename supplies the media caption. Caption files
are optional and are not counted as media.

Supported images: AVIF, GIF, JPEG, PNG, and WebP.

Supported videos: M4V, MOV, MP4, and WebM.

Run `npm test` after changing files. The build validates each date, copies valid
media into `dist/media/`, and generates the calendar manifest for GitHub Pages.

Everything committed in this directory is publicly available through GitHub Pages.
