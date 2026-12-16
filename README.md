# UI Lab

A dashboard of my Freebuff UI demos. Each demo shows the live page, the exact prompt that started it, and the steps it took to build.

Static site: no build step. Open `index.html`, or serve the repo root with any static server.

## Live

- GitHub Pages: https://sarang-cmd.github.io/ui-lab/
- Cloudflare Pages: https://ui-lab-0pv.pages.dev

## Structure

```
index.html            the dashboard (list + detail view)
styles.css            all styles
app.js                loads the data, renders cards, search, filters, routing
assets/config.js      site settings (referral link, title, owner)
demos/index.json      array of demo slugs, in display order
demos/<slug>/         the demo itself: its page and its files
demos/<slug>/meta.json   title, blurb, category, prompt, process, tags
```

## Data contract

`demos/index.json` is only a list of slugs:

```json
["halo-speaker", "still-hero"]
```

Each slug needs `demos/<slug>/index.html` and `demos/<slug>/meta.json`:

```json
{
  "slug": "halo-speaker",
  "rank": 1,
  "title": "Halo - 3D product page",
  "blurb": "One sentence about the page, 18 words at most.",
  "category": "3D",
  "prompt": "The exact prompt that started the demo, word for word.",
  "process": ["First step", "Second step", "Third step"],
  "tags": ["three.js", "product page"],
  "builtWith": "three.js from jsDelivr, plain HTML/CSS/JS",
  "sourceUrl": ""
}
```

Categories used by the filters: `Landing page`, `3D`, `Motion`, `App screen`, `Dashboard`. Any other value still works; it just becomes its own filter chip.

`rank` is a number that sets the order on the dashboard. A lower number comes first. The list is sorted by rank, and each card and detail view shows the rank badge. Ranks are a judgement call, so change them freely.

Categories used by the filters are shown as chips above the grid. Every demo also gets a thin top banner with a "Go back to UI Lab" link when its page is opened on its own. The banner is added by `assets/back-banner.js`, which every demo page loads.

The page fetches `meta.json` for every slug. A slug without a readable `meta.json` is skipped, and an empty list shows "Demos are coming soon."

## Adding a demo

1. Copy the demo files into `demos/<slug>/`, with all paths relative inside that folder.
2. Add `demos/<slug>/meta.json` in the shape above.
3. Add the slug to `demos/index.json`.
4. Commit and push.

## Settings

`assets/config.js` holds `referralUrl`, `siteTitle` and `owner`. Every referral button and the footer read from it.

## Deep links

`#/demo/<slug>` opens one demo directly. `#/` returns to the list. Escape closes a demo.

## Deploy

Any static host works. The site expects to be served from a folder root, with `demos/` next to `index.html`.

It is hosted on GitHub Pages and on Cloudflare Pages at https://ui-lab-0pv.pages.dev. The Cloudflare Pages project (`ui-lab`) uses Direct Upload, so it does not redeploy on push. After changes reach `main`, deploy the repo root again with `wrangler pages deploy . --project-name=ui-lab --branch=main`.
