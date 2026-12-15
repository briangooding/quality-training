# quality-training

Practice and implement quality skills and plain technical English with your quality department with three static web apps

## Live
https://briangooding.github.io/quality-training/ (index)

## What it does

| Project | What it is | Live | Folder |
| --- | --- | --- | --- |
| Quality Skills Lab | Hands-on quality-management lessons | https://briangooding.github.io/quality-training/quality-skills-lab-for-dept/ | [quality-skills-lab-for-dept](quality-skills-lab-for-dept/) |
| STE Writing Coach | ASD-STE100 Simplified Technical English for organizations | https://briangooding.github.io/quality-training/ASD-STE100-for-organizations/ | [ASD-STE100-for-organizations](ASD-STE100-for-organizations/) |
| Quality Standards Drill | Quality standards drill and QMS deck | https://briangooding.github.io/quality-training/quality-standards-drill/ | [quality-standards-drill](quality-standards-drill/) |

Each folder was imported with its full commit history via `git subtree`.

## How to use
Open a Live link. Each app saves its progress in the browser on that device.

## Run locally
N/A: the apps are edited and published through GitHub, so no local server is needed.

## How it's built
Static apps with no build step. Keep paths inside an app relative (for example `app.js`, not `/app.js`), because apps are served from a subfolder, not the site root.

### Adding a new app

Each folder that contains an app (it has an `index.html` at its top level) must be linked in three places. The workflow publishes the whole repository, so the new folder goes live at `https://briangooding.github.io/quality-training/<folder>/` with no workflow change.

1. **Folder README:** use the standard README headings (see `CLAUDE.md`), with the live link under `## Live` and a note that it is published from `main`.
2. **This README:** add the folder to the table above.
3. **`index.html` (root landing page):** add a `<li>` linking to `<folder>/` with a one-line description.

Why all three: people land on the folder README, this README, or the landing page, and a missing link in any of them leaves that visitor without a way to open the app.

## Deploy
Every app folder is published to GitHub Pages by `.github/workflows/pages.yml` each time `main` changes.
