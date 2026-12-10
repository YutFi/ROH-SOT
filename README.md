# ROH;SOTT

Website for ROH;SOTT, a Nusantara Gothic fashion label from Kuala Lumpur.

**Live site: https://yutfi.github.io/ROH-SOTT/**

Harum Sundal Malam collection catalog and preorder (Juwita, Embun, Gelita).

## Files

- `index.html`: the whole site (no build step)
- `images/`: logo and cropped photos, see `images/README.md`
- `video/`: opening loop and the two films, see `video/README.md`

Published with GitHub Pages from the `main` branch.

## Preview before main

Every branch is built by Cloudflare (Workers Builds) so you can look at a change before it goes live. The branch preview link stays the same after every push, you only need to refresh:

- Preview of `feature/site-updates`: https://feature-site-updates-roh-sot.SUBDOMAIN.workers.dev (replace `SUBDOMAIN` with your account's workers.dev name, shown in the Cloudflare comment on the pull request)
- Each pull request also gets a comment from the Cloudflare bot with a link to the exact build.
- Live site (`main`): https://yutfi.github.io/ROH-SOTT/

## Workflow: branch, pull request, CI, merge

`main` is the live site, so changes are tested on a branch first.

1. Create a branch from `main` (for example `feature/site-updates`) and push your work there. Never commit to `main` directly.
2. Open a pull request into `main`.
3. CI (`.github/workflows/ci.yml`) runs automatically and checks the HTML (`.htmlvalidate.json`), that every local image/video link exists, and that the inline JavaScript parses. Run the same checks locally with `npx html-validate@9 index.html && node scripts/check-site.mjs`.
4. When CI is green and you have looked at the change, merge the pull request. Merging to `main` publishes the site (GitHub Pages and Cloudflare).

To enforce this, in GitHub go to Settings, Branches, add a rule for `main`, and turn on "Require a pull request before merging" and "Require status checks to pass" (pick `HTML and asset checks`).

