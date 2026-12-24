# kumarvap

The deployed site behind https://kumarvap.pages.dev, kept in a repository so the site has a branch and a backup instead of existing only as uploaded files.

## What is here

The built output the host serves, captured from the live site on 25 December 2026 IST:

- `index.html` — the page itself
- `assets/` — the stylesheets and the lightbox scripts
- `fonts/` — the self-hosted webfonts
- `img/` — the photographs and the film thumbnails

49 files, 3.7 MB. Every file was fetched from the live site and is byte-for-byte what the host serves.

This is not the source the page was built from. That source is not in this repository; when it lands here, this tree becomes its build output and the two should be kept in step.

## Deploying

The Cloudflare Pages project `kumarvap` is a direct-upload project, so a push to this repository does not deploy anything by itself. Deployment is an upload to the project.

## Version

No release name is stamped on this site. Only the owner calls a new release or a new build, so the stamp is left unset rather than guessed.
