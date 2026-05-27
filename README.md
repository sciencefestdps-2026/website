SCIENTIA X 2026 — Static Site

Summary
- This repository contains a static website for SCIENTIA X 2026.
- Layout (header + footer) is injected client-side so pages work without a server.

How it works
- `assets/js/layout.js` injects header/footer HTML into the DOM elements `#site-header` and `#site-footer`.
  - It exposes a global `initLayout()` function; include `layout.js` before `main.js` in each HTML file.
  - The template uses a `{{BASE}}` token that layout.js replaces with `.` or `..` depending on whether the page is in `/pages/`.
- `assets/js/main.js` initializes page features (countdown, particles, stat counters, modal, nav toggle, etc.).
  - `main.js` calls `initLayout()` (if present), then `markActiveNavLink()` and the other page feature initializers.

Files of interest
- `assets/js/layout.js` — layout templates and `initLayout()`.
- `assets/js/main.js` — site interactions and visual behavior.
- `assets/css/style.css` — site styling.
- `index.html` and `pages/*.html` — content pages; each now includes `assets/js/layout.js` then `assets/js/main.js`.

Editing the layout
- To change header/footer content, edit the template strings inside `assets/js/layout.js`.
- Keep the `{{BASE}}` tokens in links so paths resolve for pages inside `/pages/` and root pages.

Running locally
- You can open `index.html` in a browser (file://) — no server required.
- Or serve the folder via a static server (live-server, http-server, GitHub Pages) if preferred.

Notes
- The previous `assets/includes/*.html` partials were removed; layout is now maintained in `layout.js`.
- Commit message used: "static version".

If you'd like, I can move templates to a single JSON or external file, or create a small build step to generate `layout.js` from editable HTML sources.