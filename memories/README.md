# Scrapbook media folders

Put committed scrapbook media in folders using this structure:

```text
memories/
  2026/
    01/
      month.txt
      09_beach.jpg
      09_beach.txt
      21_sunset.mp4
      21_sunset.txt
    02/
      ...
```

Rules:

- Use a four-digit year and a two-digit month (`01` through `12`).
- Start each media filename with its calendar day and an underscore, such as
  `09_beach.jpg`. A full `YYYY_MM_DD_...` prefix also works. Files without a date
  prefix appear on the first day of the month.
- Supported images: AVIF, GIF, JPEG, PNG, and WebP.
- Supported videos: M4V, MOV, MP4, and WebM.
- `month.txt` is the introduction shown at the top of that month's scrapbook.
- A `.txt` file with the same basename as a media file becomes its caption. For
  example, `09_beach.txt` describes `09_beach.jpg`.
- Caption files are optional. UTF-8 text is recommended.
- Run `npm test` after adding or changing media. The build copies media into `dist/`
  and generates `memories-manifest.json` for GitHub Pages.

Do not place browser-exported complete backups here. Everything committed under this
folder becomes part of the public GitHub Pages deployment.
