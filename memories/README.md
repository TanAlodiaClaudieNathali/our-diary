# Scrapbook media folders

Put committed scrapbook media in folders using this structure:

```text
memories/
  2026/
    01/
      month.txt
      beach.jpg
      beach.txt
      sunset.mp4
      sunset.txt
    02/
      ...
```

Rules:

- Use a four-digit year and a two-digit month (`01` through `12`).
- Supported images: AVIF, GIF, JPEG, PNG, and WebP.
- Supported videos: M4V, MOV, MP4, and WebM.
- `month.txt` is the introduction shown at the top of that month's scrapbook.
- A `.txt` file with the same basename as a media file becomes its caption. For
  example, `beach.txt` describes `beach.jpg`.
- Caption files are optional. UTF-8 text is recommended.
- Run `npm test` after adding or changing media. The build copies media into `dist/`
  and generates `memories-manifest.json` for GitHub Pages.

Do not place browser-exported complete backups here. Everything committed under this
folder becomes part of the public GitHub Pages deployment.
