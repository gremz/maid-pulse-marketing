# MaidPulse — marketing landing page

A single-page React "coming soon" landing page for MaidPulse, built with
**Vite**. JSX is precompiled at build time, React ships as the minified
production build, and only the Lucide icons actually used are bundled — so the
runtime payload is **~53 KB gzipped** (down from ~4.7 MB of in-browser Babel +
dev React). Fonts are self-hosted and fingerprinted by the build.

## Layout

```
index.html                 # page shell — SEO/social meta + the module entry
src/
  main.jsx                 # the React app (Icon, Logo, EmailForm, ProductPreview, Page)
  tokens.css               # design tokens: brand colors, type scale, @font-face rules
  app.css                  # resets, keyframes, base styles
  assets/
    maidpulse-mark.svg     # logo mark (imported by main.jsx, fingerprinted)
    fonts/                  # self-hosted woff2 files (3 families)
public/                    # copied verbatim to the site root
  maidpulse-mark.svg       # favicon (stable path)
  robots.txt
  sitemap.xml
vite.config.js
.github/workflows/deploy.yml  # GitHub Pages CI
```

## Develop

Requires Node 20+.

```bash
npm install
npm run dev        # dev server with hot reload
```

## Build & preview

```bash
npm run build      # outputs static site to dist/
npm run preview    # serve the built dist/ locally
```

## Deploy (GitHub Pages)

A workflow at `.github/workflows/deploy.yml` builds and publishes `dist/` to
GitHub Pages on every push to `main`. Enable it once under
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

The `base` path matters for where assets resolve:

- **Custom domain** (e.g. `maidpulse.com`) or a user/org page → leave `base` at
  `'/'` (the default). For a custom domain, add a `public/CNAME` file containing
  the domain and set it under Settings → Pages.
- **Project page** (`https://<user>.github.io/<repo>/`) → build with
  `VITE_BASE=/<repo>/`. Uncomment the `env:` block in the workflow and the
  matching `base` note in `vite.config.js`.

## Before launch — assets & content to finalize

- **Social share image**: `index.html` references `https://maidpulse.com/og-image.png`
  (1200×630). Add that file to `public/og-image.png`, or update the `og:image` /
  `twitter:image` URLs. Until then social cards have no preview image.
- **Domain**: replace `https://maidpulse.com/` in `index.html` (canonical, og:url,
  JSON-LD), `public/robots.txt`, and `public/sitemap.xml` with the real domain.
- **Email form** posts to `https://submit-form.com/6shW3b8v7` — confirm that
  endpoint is yours.

## Known follow-ups (out of scope for this pass)

- Accessibility: add real `<label>`s to the email inputs, move button/card hover
  states from inline JS to CSS, add `prefers-reduced-motion` handling.
- The hero `<EmailForm id="notify" />` is ignored (the component doesn't forward
  `id`); the `#notify` anchor resolves to the CTA section only. Decide which
  target the nav link should jump to.
- Form: add submit error/loading states and a honeypot spam field.

## Editing

- **Branding / look & feel** → `src/tokens.css` (e.g. change `--pulse-500` to
  reshade the primary color, or swap font families).
- **Page content & components** → `src/main.jsx`. New icons must be imported from
  `lucide-react` and added to the `ICONS` map (keeps the bundle tree-shaken).
- **Resets / animations** → `src/app.css`.
