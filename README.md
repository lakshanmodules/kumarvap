<p align="center">
  <img src="docs/logo.png" alt="Kumar Videos & Photos" width="120" height="120">
</p>

<h1 align="center">Kumar Videos &amp; Photos</h1>

<p align="center">
  Wedding photography and film, Vaniyambadi, Tamil Nadu.
  <br>
  <a href="https://kumarvap.pages.dev/">kumarvap.pages.dev</a> ·
  <a href="https://kumarvap.pages.dev/v2/">Films page</a> ·
  <a href="https://kumarvap.pages.dev/v2/links/">Link page</a>
</p>

<p align="center">
  <a href="https://github.com/lakshanmodules/kumarvap/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/lakshanmodules/kumarvap/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="Licence: GPL-3.0" src="https://img.shields.io/badge/licence-GPL--3.0-blue">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-brightgreen">
</p>

---

## What this repository holds

**The deployed output, not the source.** These are the exact files Cloudflare
Pages serves for `kumarvap.pages.dev`: hand-written HTML, CSS and JavaScript, the
self-hosted fonts and the photographs. There is no build step, no package
manager and no dependency tree.

The Astro project that produced the first version of the site was not kept in a
repository. Until that source is recovered, this tree is the record of what is
live, and edits here are made directly. That is a known gap, not a design
choice, and it is stated here so nobody assumes a source tree exists elsewhere.

Deploys are direct uploads of this tree to the Pages project `kumarvap`. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the rule that a commit lands before a
deploy does.

## Pages

| Route | What it is |
| --- | --- |
| `/` | The studio site, first version. Untouched while `/v2` is in review. |
| `/v2/` | The editorial films page: rotating hero, chapters of work, five films, reviews, studio details. |
| `/v2/links/` | The link page, built to replace the studio's Linktree. |

## Features

**Films page (`/v2/`)**
1. Hero that changes photograph on its own, cut into twelve horizontal bands that slide a beat apart.
2. Chapters of work laid out on a twelve-column editorial grid.
3. Five films, each opening on YouTube, two per row on desktop and one on phone.
4. Reviews, studio details and a WhatsApp enquiry link.
5. Dark by default, with a light toggle that is remembered per device and applied before first paint.

**Link page (`/v2/links/`)**
1. The studio's Linktree, row for row: same order, same labels, same pill rows.
2. The studio logo in the header, the app mark on the app rows, the three brand fonts.
3. Greetings and Wishes PDF hosted here rather than on Linktree's CDN.
4. Dark by default, same remembered light toggle, same single icon control.
5. Works without JavaScript for reading: every row is real HTML.

**Both pages**
1. No third-party scripts, no CDN, no trackers. Fonts, styles and scripts are served from this domain.
2. Responsive from 320px to 1440px and beyond, checked in both themes.
3. Every outbound link is the studio's own and all of them are https.

## Screenshots

Real captures from the live pages, phone width, both themes.

| Link page, dark | Link page, light |
| --- | --- |
| ![Link page in dark](docs/links-page-phone-dark.png) | ![Link page in light](docs/links-page-phone-light.png) |

![Films page in dark](docs/films-page-phone-dark.png)

## Running it locally

There is nothing to install. Serve the directory with any static server:

```bash
python3 -m http.server 8099
# http://127.0.0.1:8099/v2/  and  http://127.0.0.1:8099/v2/links/
```

Opening the files straight from disk works for reading, but relative font and
image paths behave correctly only when served.

## Licence

GPL-3.0. See [LICENSE](LICENSE). The photographs and the studio logo belong to
Kumar Videos &amp; Photos and are not covered by the code licence.
