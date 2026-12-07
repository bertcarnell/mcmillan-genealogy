# mcmillan-genealogy

Genealogy of the McMillan family and related lines (Arbaugh, Dickerson, Melson,
Vaught, Wharton), compiled by Wayne McMillan.

The pages were originally produced in 2002–2008 with Personal Ancestral File
(PAF) and Microsoft Word. This repository rebuilds that site as a static web
site that keeps the original look but works on phones, tablets and desktops,
and is published with GitHub Pages.

## How it works

```
docs/        the original web site, unchanged – the source of truth
lib/         legacy.js reads and cleans every page in docs/
site/        Eleventy templates: layout, home page, CSS, name-index search
scripts/     check-links.js verifies every link in the built site
_site/       the generated site (not committed)
```

At build time [Eleventy](https://www.11ty.dev/) reads every page in `docs/`,
strips the old Word/PAF markup, and wraps the content in a responsive layout.
Nothing in `docs/` is edited, and all the original page addresses
(e.g. `arb/arbg01.htm`) keep working. Paths are lower-cased because GitHub
Pages, unlike the old Windows server, treats `OLDg01.htm` and `oldg01.htm` as
different files.

## Working on the site

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
```

```bash
npm start
```

That serves the site at http://localhost:8080 and rebuilds when files change.

To build once and check every link:

```bash
npm run build && npm run check
```

## Updating a family line

Export the web pages from PAF as before and replace the files in that family's
folder under `docs/` (for example `docs/arb/`). Commit and push; the site
rebuilds itself. To add a new family line, add its folder to `docs/` and an
entry to the `FAMILIES` list at the top of `lib/legacy.js`.

The home page text lives in `site/index.njk`.

The original pages list Wayne McMillan's postal address, phone number and
e-mail address. These are left out of the published site, including the
GEDCOM download. On the family title pages they are replaced by a note
pointing to this repository's Issues (the text is `MAINTAINER_HTML` in
`lib/legacy.js`).

## Publishing

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages
on every push to `main`. One-time setup: in the repository on GitHub, open
**Settings → Pages** and set **Source** to **GitHub Actions**.
