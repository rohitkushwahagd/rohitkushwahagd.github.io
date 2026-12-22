# Content updates

Edit src/data/profile.ts for the bio, role, years, employer history, awards, results, availability and links. Use full HTTPS links. Add an approved public email to enable a validated mail draft and copy button. The visitor sends the draft in their own email app. Set photo to a path such as /portrait.webp after placing an approved, metadata-free image in public/. Set meeting for a scheduling link.

Keep current employment first. Check the introduction, metrics, recruiter summary and assistant when changing roles. Update src/data/flows.ts for skills, experience labels and demos. Edit the qa array in src/client.ts for answers. Match specific questions before general ones and test unknown questions.

For a new case study add a project object with a unique slug, verified outcome and demo index. Preserve existing indices. Add the index and icon to the listing in src/pages/index.astro, check employer labels in the detail page and update related links. Keep unapproved material outside Git in private/. Never upload internal diagrams or customer data.

Duplicate src/blog/template.md with a descriptive filename. Write Markdown using level-two headings and fenced code with the language name. Set category, tags and description. Change draft to false only after approval. The blog appears automatically. Draft files in Git are public even when excluded from the site.

To replace the résumé, put an approved sanitized PDF at public/Rohit-Kushwaha.pdf. Alternatively run node tests/assets.mjs against a running local production preview to regenerate both the one-page résumé and social preview. This overwrites both files. Review the PDF for page count, external links and private details before committing. Change colors in src/style.css and the monogram in public/rk.svg.
