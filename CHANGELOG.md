# Changelog

All notable changes to the Kumar Videos & Photos site.
Format: Keep a Changelog. Versioning: semantic, dates in IST.

## [Unreleased]

### Fixed
- The fixed header no longer sits on the hero. The hero reserves the header's
  height at every width, and short laptop screens get a tighter hero rhythm, so
  the wordmark, the nav and the small caps line clear the headline block and the
  facts row still ends inside the first screen at 1280x720.

## [1.2.0] - 2026-12-25

### Added
- Link page at `/v2/links/`, built to replace the studio's Linktree: same order,
  same labels, same pill rows, the studio logo in the header, the app mark on the
  app rows, and the three brand fonts (Cormorant Bold, Cardo, Quicksand Bold).
- Greetings and Wishes PDF hosted in this repository (348 KB, compressed from
  22.9 MB) instead of on Linktree's CDN.
- Dark theme on `/v2/`, dark by default, with a light toggle remembered per
  device and applied before first paint.

### Fixed
- `/v2/` scrolled 30px sideways at exactly 320px wide: one chapter figure still
  asked for a six-column span on a single-column grid. It now takes the full
  column at 760px and below.
- The Play Store link the studio's Linktree pointed at returns 404. Both places
  that used it now point at the working app page, kumarvideosphotos.ptml.in.

### Changed
- `/v2/` header carries the theme control next to Enquire on desktop and next to
  the menu on phones.

## [1.1.0] - 2026-12-25

### Changed
- Films row on `/v2/`: all five tiles share one grid, 16:9 rectangles with the
  still cropped to fill, so the black bands baked into the YouTube thumbnails are
  gone. Two per row on desktop, one per row on phone.

## [1.0.0] - 2026-12-24

### Added
- First version of the studio site at the domain root: one page, self-hosted
  fonts, the photo viewer, five films.
- Editorial rebuild at `/v2/`: rotating hero, chapters of work, films, reviews
  and studio details.
