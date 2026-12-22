# Local setup

Use Node 26 and npm. Clone this repository, run `npm ci` then `npm run dev`. Open the URL printed by Astro. Use `npm run build` then `npx astro preview --port 4321` to test the production output. No credentials are required.

The canonical URL defaults to GitHub Pages. Set SITE_URL in the build environment for a different origin. PUBLIC_GOOGLE_VERIFICATION is an optional public Search Console verification value. Keep private values out of source, Markdown, client modules and public assets.
