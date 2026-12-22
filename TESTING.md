# Quality checks

Run `node tests/motion.mjs` against the same preview or BASE as the main suite. It checks the layer selection, theme reveal, project drawing, filters and narrow layouts with motion enabled in Chrome. The main suite also exercises the reduced-motion path. Screenshots are written to reports/.

Use Node 26, npm ci and Chrome. Run npm run format to normalize source. npm run lint checks formatting. npm run check validates Astro and TypeScript. npm audit checks the dependency tree. npm run build produces the static site in docs.

Run npx astro preview --port 4321 in one terminal and npm test in another. Restart preview after a rebuild. For the live site set BASE to https://rohitkushwahagd.github.io without a trailing slash. BROWSER_CHANNEL defaults to chrome. Tests use Playwright, take viewport captures in reports and run axe checks for WCAG A and AA rules on the homepage. Review keyboard focus, color and screen reader output manually as well. Automated checks cannot certify accessibility.

Use `npx lighthouse https://rohitkushwahagd.github.io/ --chrome-flags="--headless=new" --output=json --output-path=reports/live.json` for a mobile lab audit. Results vary by device and network. Lighthouse does not establish field Core Web Vitals.

No article, private email or meeting URL is required. With an approved email configured, check invalid and valid input, confirm a local draft opens and close it without sending. The site has no mail server or delivery confirmation. Test article routing using an approved Markdown file before announcing a post.
