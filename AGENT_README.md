Agent instructions — layout & page init

Purpose
- Explain programmatic expectations for an automated agent working on this repository.

Entry points
- `assets/js/layout.js`: defines header/footer templates and exposes `window.initLayout()`.
- `assets/js/main.js`: contains site feature initialization functions and calls `initLayout()` (if available) on `DOMContentLoaded`.

Important invariants
- All pages must include `assets/js/layout.js` before `assets/js/main.js` so `initLayout()` runs before `main` attempts DOM-dependent work.
- `layout.js` replaces the token `{{BASE}}` with `.` or `..` using a base-path heuristic: `window.location.pathname.includes('/pages/') ? '..' : '.'`.
- DOM placeholders required in HTML pages:
  - `#site-header` — container for injected header
  - `#site-footer` — container for injected footer
  - `#registration-modal` — optional modal used by `main.js`
  - `canvas#particle-canvas` — optional canvas used by `main.js`
- `main.js` expects `markActiveNavLink()` to find `.nav-links a[data-page]` items after layout injection to set `active` class.

Editing guidance for agents
- If modifying header/footer content, preserve `{{BASE}}` tokens in link `href`s so path resolution remains correct.
- Keep `initLayout()` exported on `window` so `main.js` can call it. If changing the global name, update all HTML pages and `main.js` accordingly.
- If you remove `layout.js`, ensure `main.js` receives equivalent injection logic or pages include correct static markup.

Testing checklist for PRs
- Confirm every HTML file includes `assets/js/layout.js` before `assets/js/main.js`.
- Open `index.html` via file:// and verify header/footer appear and navigation highlight works.
- Verify pages in `/pages/` resolve links (relative paths) correctly.

Commit rules
- Use clear commit messages; the last commit message used here is: "static version".

If you need to programmatically regenerate layout from separate HTML sources, add a small generator script and include that step in README.