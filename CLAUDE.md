# Simbus Technologies — CLAUDE.md

## Project Overview
Static website for Simbus Technologies Pvt Ltd. Pure HTML/CSS/JS — no framework, no build tool, no npm. Changes go directly to source files.

## File Structure
```
index.html          Home page
about.html          About page
services.html       Services overview page (Kinaxis + Databricks combined)
kinaxis.html        Kinaxis Maestro dedicated service page
databricks.html     Databricks dedicated service page
careers.html        Careers page
resources.html      Resources page
contact.html        Contact page
css/styles.css      Single unified stylesheet (all pages share this)
js/main.js          Single shared JS file (all pages share this)
assets/image.png    White Simbus logo (nav + footer)
PROJECT.md          Full project spec, CSS class reference, changelog
CLAUDE.md           This file
```

## Key Conventions

### When editing HTML
- All 8 HTML files share the same nav and footer — if you change one, apply to ALL 8
- Stylesheet link: `<link rel="stylesheet" href="css/styles.css">` (not root-level)
- Script tag: `<script src="js/main.js"></script>` before `</body>`
- Logo: `<img src="assets/image.png">` (not base64, not external URL)
- Dark mode toggle button `#themeToggle` must be present in every nav
- The "Services" nav item is a dropdown (`<li class="nav-dropdown">`) — do NOT replace it with a plain link
- On services.html, kinaxis.html, and databricks.html the dropdown toggle carries `class="active"`
- Footer "Services" column: Kinaxis Maestro → `kinaxis.html`, Databricks → `databricks.html`

### When editing CSS
- All styles live in `css/styles.css` — no inline `<style>` blocks
- Design tokens are CSS custom properties in `:root` — use variables, don't hardcode colors
- Dark mode overrides use `[data-theme="dark"]` selector on `<html>`
- Primary blue: `#0E5A8A` (var `--clr-primary`)

### When editing JS
- All JS lives in `js/main.js` — no inline `<script>` blocks
- Theme toggle logic reads/writes `localStorage` key `simbus-theme`
- Contact form and newsletter submit are visual-only (no backend connected)
- Mobile dropdown uses `.nav-dropdown.open` toggled by JS — desktop uses CSS `:hover`/`:focus-within`

### When fixing paths
- Always check ALL 6 HTML files for the same broken pattern — never fix just one
- Use Glob to find all `.html` files first before making changes

### Documentation
- When updating PROJECT.md, be comprehensive — include full class references, token values, and changelog entries
- Add a changelog entry to PROJECT.md for every significant change

## Design Tokens (quick ref)
| Token | Value |
|---|---|
| Primary Blue | `#0E5A8A` |
| Dark Navy | `#072a48` |
| Footer Dark | `#071828` |
| Success Green | `#1D9E75` |
| Accent Purple | `#7F77DD` |
| Alt Background | `#f4f8fb` |
| Border | `#ccdde8` |
| Font | Inter (Google CDN) |

## Pending Work
- Contact form → real backend (Netlify Forms / Formspree)
- Newsletter → email platform (Mailchimp / HubSpot)
- Google Analytics
- sitemap.xml + robots.txt
- Custom domain + SSL
