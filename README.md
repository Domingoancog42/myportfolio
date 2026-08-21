# Domingo E. Ancog Jr. — Portfolio

A single-page developer portfolio built with **Create React App** (react-scripts 5) and plain
CSS Modules — no router and no UI framework, so the build output is a static bundle that GitHub
Pages can serve directly.

It is set like a printed monograph: warm paper, dark ink, one ember accent, and a high-contrast
serif over an animated contour map. See [Design](#design) and [The backdrop](#the-backdrop).

Runtime dependencies are deliberately few, and each earns its place:

| Package | Why |
| --- | --- |
| `react`, `react-dom` | — |
| [`motion`](https://motion.dev) | Exit animations for the mobile menu and its scrim — CSS cannot animate an element that is being unmounted. This is now its only use; if the mobile menu is ever reworked, the dependency can go with it. |
| [`lenis`](https://github.com/darkroomengineering/lenis) | Scroll that decelerates on a curve rather than stopping dead with the wheel. |
| `@fontsource-variable/*` | Fraunces, Inter Tight and JetBrains Mono, self-hosted so no third-party request blocks first paint. |

---

## Before you deploy — replace the placeholder content

Everything marked below is template content. Entries flagged `isPlaceholder: true` render a visible
**Placeholder** tag on the page, so nothing here can be mistaken for a real claim. Delete the flag
once you have replaced the entry and the tag disappears.

| File | What to change |
| --- | --- |
| `src/data/profile.js` | **Email** (still a placeholder), plus role, tagline, intro, location, résumé link. Start here. |
| `src/data/socialLinks.js` | ⚠️ **GitHub and LinkedIn are placeholders.** They previously pointed at the profiles of the person this template was set up for; those were removed rather than left in place. Replace `href` and `handle` for both, or set `primary: false` to drop a network. |
| `src/data/about.js` | Intro paragraphs, principles, interests, quick facts. |
| `src/data/skills.js` | Skills and levels (`Comfortable` / `Working knowledge` / `Learning`). |
| `src/data/experience.js` | **All entries are templates.** Replace or delete; an empty array renders an empty state. |
| `src/data/education.js` | **All entries are templates.** Degree, school, certifications. |
| `src/data/projects.js` | The first entry (this portfolio) is real; **the other five are templates.** |
| `public/index.html` | `<title>`, meta description, Open Graph title/description. |
| `public/manifest.json` | App name. |

Optional:

- Drop a `resume.pdf` into `public/` and set `resumeUrl: '/resume.pdf'` in `profile.js`.
- Add project screenshots to `public/projects/` — see [`public/projects/README.md`](public/projects/README.md).

---

## Contact form

GitHub Pages is static — there is no server to POST to. The form supports two modes, controlled by
`CONTACT_ENDPOINT` in `src/utils/constants.js`:

1. **Empty (default).** The form validates in the browser, then opens the visitor's mail client with
   the message pre-filled. Works anywhere, needs no signup.
2. **A form-backend URL** (Formspree, Web3Forms, Basin, …). The form POSTs JSON directly to it.
   Set it in `constants.js`, or supply `REACT_APP_CONTACT_ENDPOINT` at build time.

A honeypot field filters out basic bots in both modes.

---

## Running locally

```bash
npm install
npm start      # http://localhost:3000
npm test       # smoke test
npm run build  # production bundle in ./build
```

---

## Deploying to GitHub Pages

`package.json` sets `"homepage": "."`, which makes CRA emit **relative** asset paths. That works for
both `username.github.io` and project sites (`username.github.io/repo-name`) without further config.

### Option A — GitHub Actions (included, recommended)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`/`master`.

1. Push the repository to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push. The workflow builds and deploys; the URL appears in the workflow summary.

### Option B — manual, with the `gh-pages` package

```bash
npm install --save-dev gh-pages
```

Then add to `package.json`:

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

and run `npm run deploy`.

> Navigation is anchor-based (`#about`, `#projects`, …) rather than routed, so there is no
> 404-fallback problem on GitHub Pages and no need for a `404.html` redirect shim.

---

## Project structure

```
src/
├── components/
│   ├── common/      Button, Container, Section, SectionTitle, Tag, Icon, Modal, Reveal, ScrollToTop
│   ├── backdrop/    Backdrop, ContourField
│   ├── layout/      Navbar, Footer, Layout, Spine, IndexRail
│   ├── home/        Hero
│   ├── about/       AboutSection
│   ├── skills/      SkillsSection, SkillCategory, SkillCard
│   ├── experience/  ExperienceSection, Timeline, ExperienceCard
│   ├── projects/    ProjectsSection, ProjectGrid, ProjectCard, ProjectFilter, ProjectDetails, ProjectCover
│   ├── education/   EducationSection
│   └── contact/     ContactSection, ContactForm, SocialLinks
├── data/            profile, about, skills, experience, education, projects, socialLinks
├── hooks/           useTheme, useScroll, useActiveSection, useReveal, useFocusTrap, useSmoothScroll
├── styles/          variables.css (design tokens), globals.css, animations.css
├── utils/           constants.js, helpers.js, smoothScroll.js
├── App.jsx
└── index.js
```

**Content lives in `src/data/`, never in components.** Each component has a colocated
`*.module.css`; all colour, spacing, type and motion values come from the custom properties in
`src/styles/variables.css`.

## Design

The site is set like a printed monograph: warm paper, dark ink, one ember
accent, hairline rules instead of boxes, and a high-contrast serif carrying the
display type. Three families, each with one job — **Fraunces** for headings
(the design leans on its `opsz`, `SOFT` and `WONK` variation axes), **Inter
Tight** for body and UI, **JetBrains Mono** for folios and metadata. All three
are self-hosted through `@fontsource`, so nothing blocks first paint on a
third-party round-trip.

The page is numbered like a document. [`PAGE_INDEX`](src/utils/constants.js) is
the single source for every section's folio number and running head; the
masthead nav, the index rail and the heading beside each section all read from
it, so they cannot disagree about what section 04 is.

**Theming.** Light and dark are two sets of custom properties on `:root` and
`[data-theme='dark']`. Dark is not an inversion — the ground keeps its warmth
(`#100e0b`, not `#0a0a0a`) and the accent moves *up* in lightness, because the
light theme's ember disappears against a dark ground. A small inline script in
`public/index.html` applies the stored (or system) theme before first paint.
The toggle lives in the masthead; the choice persists to `localStorage` under
`portfolio-theme`.

## The backdrop

The whole page sits on an animated contour map
([`components/backdrop/ContourField.jsx`](src/components/backdrop/ContourField.jsx)).
A scalar elevation field is sampled on a coarse grid and its iso-lines are
traced with marching squares, so the lines are the actual level sets of a
function — which is why they nest and pinch the way real topography does. The
pointer pushes a soft hill into the field, so the contours swell around the
cursor and settle back when it leaves.

Three things keep it cheap enough to run behind live text:

1. **The field is separable.** A plane wave `sin(ax·x + ay·y + φ + ωt)` splits
   into `sin(u)cos(v) + cos(u)sin(v)`, where the `u` terms depend only on the
   column and the `v` terms only on the row. The column half is computed once
   per resize and the row half once per row per frame, so sampling the grid
   costs four multiplies per wave per cell and **no transcendentals at all** —
   roughly 100k multiplies a frame, against ~500k `sin()` calls written the
   obvious way.
2. **One stroke per elevation, not per segment.** Every segment at a given
   level is queued into a single path and stroked once, so a frame is ~15 draw
   calls rather than several thousand.
3. **Coarse grid, capped DPR.** A cell is ~14 CSS px and the canvas is capped
   at 2× device pixels. The contours are smooth because the *field* is smooth,
   not because it is finely sampled.

It runs at 30fps, stops when the tab is hidden, and paints a single static
frame under `prefers-reduced-motion`. Over it sit a drifting radial wash and an
`feTurbulence` grain tile — the grain is the cheapest thing on the page and the
main reason the flat fills do not read as screen-flat.

**Tuning it.** Colours come from `--contour-line`, `--contour-major`,
`--contour-accent` and `--grain-opacity` in
[`variables.css`](src/styles/variables.css); the alphas sit near the threshold
of visibility on purpose, so raise them by hundredths rather than tenths.
Density and speed are the constants at the top of `ContourField.jsx` —
`FIELD_SCALE` (larger is calmer), `LEVELS`, and the `WAVES` table.

Everything decorative sits at `z-index: 0` behind content at `z-index: 1`, is
`pointer-events: none`, and is `aria-hidden`.

## Motion

Scrolling runs through [Lenis](https://github.com/darkroomengineering/lenis) so
the page decelerates on a curve instead of stopping dead with the wheel. Lenis
owns the scroll position while it is active, which means anything that moves
the page has to go through it — `scrollToSection` and the back-to-top control
both ask the registry in
[`utils/smoothScroll.js`](src/utils/smoothScroll.js) rather than calling
`window.scrollTo`, which would be silently undone on the next frame. It stands
down entirely under reduced motion and on coarse pointers, where the OS already
supplies momentum.

Reveal-on-scroll comes in four variants (`rise`, `mask`, `rule`, `fade`) via
`<Reveal variant>`. The `mask` variant clips on a wrapper and moves an inner
element, rather than clipping the observed element itself — a self-clipping
element deadlocks, because `IntersectionObserver` reports no intersection for a
target clipped to zero area and the observer that would reveal it never fires.

[Motion](https://motion.dev) handles the one thing CSS cannot: animating the
mobile menu and its scrim *out* as they unmount. `<MotionConfig
reducedMotion="user">` in `App.jsx` makes every Motion animation respect the OS
preference by default, so a new component cannot forget to.

## The works carousel

The project cards sit in a real perspective space rather than a flat slider
([`ProjectCarousel.jsx`](src/components/projects/ProjectCarousel.jsx)). Two
decisions shape the implementation:

**There is no z-index in it.** The track is a `transform-style: preserve-3d`
context, so the browser paints by actual 3D position. That matters most
mid-drag, when the incoming card has to cross in front of the outgoing one — a
z-index version has to recompute the order every frame and still pops at the
crossover.

**The position is a fraction, not an index.** `--active` is a plain number on
the track and every card derives its own offset from it in CSS
(`--offset: calc(var(--index) - var(--active))`, with `max(x, -x)` standing in
for the still-too-new `abs()`). During a drag that number is written straight
to the element as a decimal, so the whole arrangement follows the pointer
continuously without React re-rendering a single card.

The lateral step lives in the stylesheet as `--slide-spacing` and changes at
the mobile breakpoint; the drag handler reads the computed value rather than
keeping its own copy, so a swipe can never travel further than the layout
places the card.

**Accessibility.** A carousel shows one thing where a grid showed six, so:
every card except the front one is `inert` (removed from the tab order *and*
the accessibility tree, so nobody lands on a control they cannot see); the
folio buttons under the track carry each project's title as their accessible
name, giving direct access to any card without stepping through the ones
between; arrow keys work anywhere in the region; and a live region announces
"Project 3 of 6: …" on every move. The region is labelled, which is what makes
`aria-roledescription="carousel"` take effect at all.

## Accessibility

Semantic landmarks, a skip link, one `<h1>` with an ordered heading hierarchy, visible focus rings,
labelled form fields with `aria-invalid` / `aria-describedby` error wiring, a focus-trapped project
dialog with Escape-to-close, and `aria-live` announcements for filtering and form status. All
animation is disabled under `prefers-reduced-motion`.
