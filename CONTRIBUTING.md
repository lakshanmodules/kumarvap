# Contributing

## The one rule that matters

**A commit lands before a deploy does.** Cloudflare Pages serves this tree by
direct upload, so a deploy is a copy of what is committed here. Never upload a
tree that is not in a commit on `main`.

## Workflow

1. Branch from `main`. Name it for the change, for example `links-page` or
   `fix-320-overflow`.
2. Make the change in the branch.
3. Open a pull request against `main`. The PR template asks for what changed,
   what was checked, and the screenshots.
4. `main` moves only on release, after the checks pass.
5. Deploy from the released commit, then verify the live URL and record the
   deployment in the PR.

## What a change must include

1. Real screenshots of the result, at phone and desktop widths, in both themes
   where the change touches colour. Never a mock-up or an invented image.
2. A line in `CHANGELOG.md` under `Unreleased`.
3. The widths you checked, from 320 up, and what you saw at each.
4. If a link is added or changed, the destination checked and its status
   recorded. Dead links do not ship.

## House rules for this site

1. No third-party scripts, no CDN, no trackers. Fonts, CSS and JavaScript are
   served from this domain.
2. Dark is the default theme. Light is a choice the reader makes, remembered per
   device, applied before first paint.
3. Brand assets are used as supplied: the logo file, the app mark, and the three
   brand fonts. Never redraw, recolour or substitute them.
4. The site root stays untouched while `/v2` is in review. Ask before changing
   what is already live at `/`.
5. Text is plain and short. No filler, no marketing padding.

## Reporting a problem

Open an issue with the bug template. Include the URL, the width, the theme, and
what you expected instead.
