# Frostwood Labs website

The static marketing site for [frostwoodlabs.com](https://frostwoodlabs.com), built as pre-rendered HTML pages with compiled Tailwind CSS and a small amount of vanilla JavaScript.

## Build and preview

Install dependencies and create the production site in `dist/`:

```sh
npm install && npm run build
```

Preview the generated site locally:

```sh
python3 -m http.server -d dist
```

Deployment runs through GitHub Actions on pushes to `main`. Pull requests run the build and HTML validation without deploying.

> TODO: Generate and commit `package-lock.json` with `npm install` before enabling the workflow; its `npm ci` step requires the lockfile.

## Files

- `index.html`, `about/`, `terms/`, `privacy/`, `404.html`: author HTML pages
- `assets/site.src.css`: Tailwind input, self-hosted font declarations, and custom styles
- `assets/site.js`: shared navigation and marquee behavior
- `assets/fonts/`: self-hosted Inter and JetBrains Mono files
- `tailwind.config.js`, `build.sh`: production build configuration
- `sitemap.xml`, `robots.txt`, `CNAME`: search-engine and GitHub Pages configuration

The Open Graph image and favicon files live at the repository root. Regenerate `og-image.png`, `favicon.svg`, `favicon.ico`, and `apple-touch-icon.png` together when the site branding changes so social previews and browser icons remain consistent.
