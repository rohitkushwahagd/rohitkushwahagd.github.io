# GitHub Pages deployment

The repository is [rohitkushwahagd/rohitkushwahagd.github.io](https://github.com/rohitkushwahagd/rohitkushwahagd.github.io). The owner controls [Pages settings](https://github.com/rohitkushwahagd/rohitkushwahagd.github.io/settings/pages). Publish from the main branch and /docs directory with HTTPS enforced. GitHub's [branch publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) automatically deploys pushed static output. No custom workflow credentials are required.

## Release

1. Run npm ci on a new clone. Enable the included hook with `git config core.hooksPath .githooks`. It builds staged site changes and stages docs on commit. It expects all changes to site inputs to be staged.
2. Run npm run format, npm run lint, npm run check and npm run build. Review docs, test the preview and inspect git status. Stage only intended public files.
3. Commit and push main. Without the hook, always include the regenerated docs directory in the commit. Source-only edits through the GitHub web editor will not rebuild Astro.
4. Watch [Pages deployment history](https://github.com/rohitkushwahagd/rohitkushwahagd.github.io/actions), then test the HTTPS root, recruiter PDF and sitemap. Submit sitemap-index.xml through Search Console after verifying ownership.

If deployment fails, check docs/index.html, docs/.nojekyll, the Pages source, public visibility and Actions availability. If styling is missing, verify the matching docs/_astro assets were committed. If the domain changes, update the site URL and résumé links before rebuilding.

To roll back a single release, start with a clean working tree, run `git revert <release-commit>`, review the restored source and docs and push main. No history rewrite is necessary.
