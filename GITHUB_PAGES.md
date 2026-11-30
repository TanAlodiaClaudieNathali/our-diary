# GitHub and GitHub Pages setup

## What is stored where

- GitHub stores the application source and deployment workflow.
- GitHub Pages hosts the generated files from `dist/`.
- Diary entries and photographs remain in IndexedDB/localStorage on each device.
- Do not commit exported diary backups, personal photographs, credentials, or other
  private diary data to the repository.

## First push

1. Create an empty GitHub repository, for example `our-diary`. Do not add a README,
   license, or `.gitignore` when creating it because this directory already contains
   those files.
2. In this project directory, connect and push the repository:

   ```sh
   git remote add origin https://github.com/YOUR_USERNAME/our-diary.git
   git push -u origin main
   ```

   This managed workspace contains a read-only `.git` mount, so its local commit is
   stored in `.git-data` instead. When pushing directly from this exact workspace,
   use:

   ```sh
   git --git-dir=.git-data --work-tree=. remote add origin https://github.com/YOUR_USERNAME/our-diary.git
   git --git-dir=.git-data --work-tree=. push -u origin main
   ```

   A normal clone from GitHub afterward uses ordinary `git` commands.

3. Open the repository on GitHub, then choose **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions** if it is not
   already selected.
5. Open the **Actions** tab and wait for **Test and deploy GitHub Pages** to finish.

The application URL will normally be:

```text
https://YOUR_USERNAME.github.io/our-diary/
```

## Future updates

After editing the modular source, validate locally and push:

```sh
npm test
git add .
git commit -m "Describe the change"
git push
```

Every push to `main` runs the tests, rebuilds `dist/`, and deploys the new version.

## Adding monthly scrapbook media

Add files under `memories/YYYY/MM`. For example:

```text
memories/2026/11/month.txt
memories/2026/11/seoul-trip.jpg
memories/2026/11/seoul-trip.txt
memories/2026/11/sunset.mp4
memories/2026/11/sunset.txt
```

`month.txt` introduces the whole month. A text file matching a photo or video name
becomes that item's caption. Run `npm test`, commit, and push; GitHub Actions builds
the directory into the monthly scrapbook automatically. See `memories/README.md` for
the supported media formats.

## Installing on a phone

- Android: open the Pages URL in the browser and use **Install app** or
  **Add to Home screen**.
- iPhone: open the Pages URL in Safari, tap **Share**, then **Add to Home Screen**.

The same URL on another device starts with separate empty browser storage. Use the
complete backup export/import until cross-device synchronization is implemented.
