# quality-training

Several static apps, one per top-level folder, published to GitHub Pages from `main`.

## When adding or changing an app folder

Follow "Adding a new app" in `README.md`: update the folder README (its `## Live` section), the root README table, and the root `index.html` landing page. Use relative paths inside apps because they are served from `/quality-training/<folder>/`.

## Git

Start from the latest `main`, bring the working branch up to date, and after each pushed change fast-forward `main` (never force-push).

## Working with Brian

- Brian does not write these apps locally and does not use the command line for them. Never suggest terminal commands (git, npm, python servers and so on) for him to run. Do the work yourself, or point to the GitHub web page or setting if he must act.
- Side branches: do not offer to delete one. The session's proxy blocks branch deletion, so the offer always fails (it has happened about six times). When a side branch is merged, say only that it can be deleted from the Branches page on GitHub, and do not offer to do it.
- Only offer or promise actions you can actually complete. If you are unsure, check first (or say you can't) before offering.

## Repo blurb (all repos)

Every repo gets a one-line GitHub description (the "About" text) in the style of quiet-water-finder:
*"Find public land beside ponds, streams and springs in the US, ranked for photographing aquatic insects"*.

- Start with a verb (Find, Track, Build, Turn...), then say what it does, then for whom or for what.
- One sentence, plain words, under about 120 characters, no trailing period, no repo name, no marketing fluff.
- The README's one-sentence line under the title is the same text, so the two never drift apart.
- When creating or changing a repo or app, write the blurb first, put it in the README, and tell the user
  the exact text to paste into the repo's About box (Claude's GitHub access cannot edit repo settings).

## README standard (all repos)

Every README in every repo uses these headings, in this order. A section that doesn't apply says `N/A`
(with a short reason if useful); never delete a heading. Use "Live" (not "Open") for any label that
links to a published page.

```
# <Name>
<One-sentence blurb, same text as the GitHub description (see "Repo blurb"): verb first, what it does, who or what it's for.>
## Live            <- the published URL, or "N/A: <why>"
## What it does    <- short bullets; for multi-project repos a table: Project | What it is | Live | Folder
## How to use
## Run locally     <- exact command, or "N/A"
## How it's built
## Deploy          <- e.g. GitHub Pages from `main`, or the Actions build
```

Every app folder gets its own README in this format. Put this same rule in each repo's `CLAUDE.md`.
