# Cost and limits

| Component | Service | Monthly | Annual | Limits |
|---|---|---:|---:|---|
|Hosting|GitHub Pages|₹0|₹0|1 GB published, soft 100 GB per month|
|Subdomain|github.io|₹0|₹0|One user site per account|
|SSL|Pages HTTPS|₹0|₹0|Provider-managed on github.io|
|Source control|GitHub public Git|₹0|₹0|Public content only, 1 GB recommended for Pages source|
|CI/CD|Pages and standard public GitHub runners|₹0|₹0|10 minute Pages deployment timeout|
|Contact|LinkedIn and optional mailto|₹0|₹0|LinkedIn may require sign-in, email requires a mail app|
|Assistant|Browser keyword lookup|₹0|₹0|Curated topics only|
|Analytics|Disabled|₹0|₹0|No analytics dashboard|
|Database|None|₹0|₹0|Rebuild to edit content|
|Total||₹0|₹0|Within current free terms|

## Hosting alternatives

All four serve prebuilt static output via HTTPS with Git integration. No paid trial, card, upgrade or automatic billing was needed for this GitHub deployment. Service reliability depends on the provider. No uptime guarantee or comparative speed ranking is assumed.

- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) and [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Existing user account, no additional provider access. Appropriate for an informational portfolio. Pages prohibits running an online business, commercial transaction site or commercial SaaS. Soft limit of ten builds per hour except custom Actions publishing. Excess traffic may lead to throttling or suspension.
- [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) has 500 builds per month, 20 minutes per build, 20,000 files and 25 MiB per asset. [Static requests are free and unlimited](https://developers.cloudflare.com/pages/functions/pricing/). Strong private Git option for professional sites. Separate account and authorization needed. Avoid paid Workers and Functions.
- [Netlify Free](https://www.netlify.com/pricing/) offers 300 monthly credits shared across deployments and traffic. At 20 credits per GB, bandwidth alone could use these in 15 GB. Free projects can pause at the cap. Check current asset limits, commercial terms and account requirements before switching.
- [Vercel Hobby](https://vercel.com/pricing) is limited to personal noncommercial use. [Plan allowances](https://vercel.com/docs/plans/hobby) include 100 GB fast transfer. Excluded given freelance goals. No paid plan is needed for the current implementation.

Unused providers were evaluated from published terms without opening accounts. Card prompts, storage entitlements and account-specific eligibility were not tested. Limits and pricing can change. Recheck before migrating or enabling optional services.
