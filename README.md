# Simbus Technologies — Website

> **Simplifying Business** | [simbustech.netlify.app](https://simbustech.netlify.app/)

A complete, self-contained static website for **Simbus Technologies** — a specialist Kinaxis Maestro and Databricks delivery partner headquartered in Bangalore, India with an office in Atlanta, USA.

---

## 📁 Project Structure

```
simbus-website/
├── index.html          # Home page
├── about.html          # About / Who We Are
├── services.html       # Services (Kinaxis + Databricks)
├── careers.html        # Careers & open positions
├── resources.html      # Blogs, case studies, whitepapers
├── contact.html        # Contact form & office info
│
├── css/
│   ├── shared.css      # Global styles: nav, footer, buttons, tokens
│   ├── home.css        # Home page styles
│   ├── about.css       # About page styles
│   ├── services.css    # Services page styles
│   ├── careers.css     # Careers page styles
│   ├── resources.css   # Resources page styles
│   └── contact.css     # Contact page styles
│
├── js/
│   └── main.js         # Shared JS: nav toggle, scroll-reveal, forms
│
├── README.md           # This file
└── PROJECT.md          # Full project specification & change log
```

---

## 🚀 Quick Start

No build step required — pure HTML/CSS/JS.

```bash
# Option 1 — open directly in browser
open index.html

# Option 2 — serve locally (Python 3)
python3 -m http.server 3000
# then visit http://localhost:3000

# Option 3 — serve locally (Node)
npx serve .
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary Blue | `#0E5A8A` | Nav, hero backgrounds, CTA sections, accents |
| Dark Navy | `#072a48` | Stats band background |
| Deep Dark | `#071828` | Footer background |
| Alt Background | `#f4f8fb` | Alternate section backgrounds |
| Card Border | `#ccdde8` | All card borders |
| Body Text | `#1a2535` | Primary body text |
| Secondary Text | `#5a6e7e` | Body copy, descriptions |
| Tag/Pill BG | `#deeefa` | Tag components |
| Success Green | `#1D9E75` | Positive KPI indicators |

**Typography:** Inter (Google Fonts) — weights 400, 500, 600, 700, 800

**Border Radius:** `7px` (buttons) · `11–13px` (cards) · `18px` (graphic panels)

---

## 📄 Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero with supply chain graphic, trusted partner carousel, problem/services/differentiators, team, CTA |
| About | `about.html` | Company story, timeline, mission/vision, culture & values, leadership team |
| Services | `services.html` | Kinaxis Maestro (4 service lines) + Databricks (4 service lines), impact metrics, use cases |
| Careers | `careers.html` | Who we are, what you'll do, benefits, Simbus difference, testimonials, open positions |
| Resources | `resources.html` | 6 blog posts, 3 case studies, 3 whitepapers, newsletter signup |
| Contact | `contact.html` | Office info cards, contact form, why talk to us, direct contact, FAQ |

---

## 📧 Contact

**Email:** sales@simbustech.com  
**Phone:** +91 9390270146  
**Headquarters:** Bangalore, India  
**North America:** Atlanta, USA  

---

## 🛠 Technologies

- **HTML5** — Semantic markup, no frameworks
- **CSS3** — Custom properties, CSS Grid, Flexbox, animations
- **Vanilla JS** — No dependencies, no build tools
- **Google Fonts** — Inter typeface (loaded via CDN)

---

## 📦 Deployment

This is a static site — deploy to any static host:

- **Netlify:** Drag the folder to [app.netlify.com](https://app.netlify.com) or connect your Git repo
- **Vercel:** `vercel --prod` from the project root
- **GitHub Pages:** Push to a `gh-pages` branch
- **AWS S3 + CloudFront:** Upload all files to an S3 bucket configured for static hosting

---

*&copy; 2026 Simbus Technologies Pvt Ltd. All rights reserved.*
