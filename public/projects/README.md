# Project images

Put project screenshots and card thumbnails in this folder, then reference them
from `src/data/projects.js` using the `IMG()` helper exported from that file:

```js
{
  id: 'inventory-management',
  image: IMG('inventory-cover.png'),
  screenshots: [
    { src: IMG('inventory-dashboard.png'), alt: 'Stock dashboard listing items and quantities' },
    { src: IMG('inventory-report.png'),    alt: 'Monthly stock movement report' },
  ],
}
```

`IMG()` prefixes `process.env.PUBLIC_URL`, which is `''` in development and `'.'`
in the production build — so the same path resolves both on `localhost:3000` and
on GitHub Pages at `username.github.io/my-portfolio/`.

**Never hard-code `/projects/x.png` with a leading slash.** That points at the
domain root and will 404 on a GitHub Pages project site.

## Guidelines

| | |
| --- | --- |
| **Card thumbnail** (`image`) | Displayed at 16:9, roughly 600px wide on screen. Export around **1200×675**. |
| **Detail screenshots** | Full width of the dialog (max 780px). Around **1400px wide** is plenty. |
| **Format** | PNG for UI screenshots, JPG for photos. Keep each file **under ~300 KB** — everything in `public/` ships in the build as-is, with no compression step. |
| **Naming** | Lowercase and hyphenated, prefixed with the project id: `inventory-dashboard.png`. |
| **`alt` text** | Describe *what the screenshot shows*, not "screenshot of X" — the caption already says which project it is. |

Cards with `image: null` fall back to the generated cover in
`src/components/projects/ProjectCover.jsx`, so leaving it null looks intentional
rather than broken.

## Compressing

These files are served exactly as committed. Before adding a large PNG, run it
through [squoosh.app](https://squoosh.app) or `pngquant` — a 2 MB screenshot is
a 2 MB download for every visitor who opens that project.

---

*Note: everything in `public/` is copied into the build, including this file.
It is harmless, but delete it if you would rather it not be published.*
