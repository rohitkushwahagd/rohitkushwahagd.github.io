# Architecture

Astro builds static HTML routes from src/pages. Layout.astro supplies metadata, shared navigation, native dialogs and the search index. Stack.astro draws the layered SVG. CSS variables in src/style.css control both palettes. src/client.ts handles search, theme persistence and local retrieval. src/home.ts manages filters and simulations on the home page only.

The assistant selects curated answers with ordered regular expressions. It has no generative model, network calls or long-term memory. Chat and form data stay in the current page until the visitor chooses an external contact route. Only theme preference persists locally.

GitHub Pages controls HTTP headers. The HTML includes a referrer policy and a limited content security policy. Static inline initialization and styles are allowed. Pages cannot set custom frame-ancestors or other arbitrary response headers. Treat all repository and generated files as public.
