# Simbus Technologies — Project Reference

## Identity
- **Client:** Simbus Technologies Pvt Ltd | **Site:** https://simbustech.netlify.app/
- **Type:** Pure static HTML/CSS/JS — no framework, no build step, no npm
- **Email:** sales@simbustech.com | **Phone:** +91 9390270146
- **HQ:** Bangalore, India | **NA Office:** Atlanta, USA

---

## File Structure
```
index.html          Home
about.html          About
services.html       Services
careers.html        Careers
resources.html      Resources
contact.html        Contact
css/styles.css      Single unified stylesheet (all pages share this)
js/main.js          Single shared JS file (all pages share this)
assets/image.png    White Simbus logo (used in nav + footer)
PROJECT.md          This file
README.md           Setup notes
```

---

## Page Template (every HTML file)
```html
<head>
  Inter font (Google CDN)
  <link href="css/styles.css">
</head>
<body>
  <nav>               sticky, #0E5A8A bg, logo assets/image.png, 6 nav links, hamburger
  <section ...>       page-specific sections (mix of CSS classes + inline styles)
  <footer>            logo (filter:brightness(0)invert(1)), nav links, contact info
  <script src="js/main.js">
</body>
```

---

## CSS Design Tokens (`css/styles.css` — `:root`)
| Variable | Value | Usage |
|---|---|---|
| `--clr-primary` | `#0E5A8A` | Nav, hero bg, CTAs, buttons, links |
| `--clr-primary-dark` | `#0a4570` | Hover state |
| `--clr-navy` | `#072a48` | Stats band bg |
| `--clr-dark` | `#071828` | Footer bg |
| `--clr-dark-nav` | `#0a3f63` | Mobile nav dropdown bg |
| `--clr-body` | `#1a2535` | Primary text |
| `--clr-text-secondary` | `#4e6070` | Secondary copy |
| `--clr-text-muted` | `#5a6e7e` | Descriptions, captions |
| `--clr-heading` | `#0a1929` | All headings |
| `--clr-bg` | `#ffffff` | Default background |
| `--clr-bg-alt` | `#f4f8fb` | Alternate section bg |
| `--clr-bg-blue-soft` | `#eaf5ff` | Soft blue banner |
| `--clr-border` | `#ccdde8` | Card/input borders |
| `--clr-border-light` | `#d0e8f5` | Timeline connector |
| `--clr-green` | `#1D9E75` | Success states, positive KPIs |
| `--clr-tag-bg` | `#deeefa` | Tag pill bg |
| `--font-base` | `'Inter', sans-serif` | All text |
| `--section-pad` | `80px 5%` | Standard section padding |
| `--section-pad-hero` | `80px 5% 72px` | Interior hero padding |
| `--radius-sm/md/lg/xl` | `7/11/13/18px` | Border radii |

---

## CSS Class Reference (`css/styles.css`)

### Global / Shared
| Class | Element | Purpose |
|---|---|---|
| `.eyebrow` | `<span>` | Uppercase label above headings |
| `.sh2` | `<h2>` | Section heading, `clamp(1.5rem,2.6vw,2.15rem)`, wt 800 |
| `.slead` | `<p>` | Section subheading copy, max-width 680px |
| `.center` | wrapper | Centers text + `.slead` |
| `.tag` | `<span>` | Blue pill tag |
| `.sec` | `<section>` | Standard section padding |
| `.sec-alt` | `<section>` | Section with `--clr-bg-alt` background |
| `.card` | `<div>` | White bordered card, radius 13px, hover shadow |

### Navigation
| Class | Purpose |
|---|---|
| `nav` | Sticky top bar, height 68px, `#0E5A8A` bg |
| `.nav-logo` | Logo link wrapper |
| `.nav-links` | `<ul>` flex link list; hidden on mobile until `.open` |
| `.nav-cta` | White CTA button in nav |
| `.nav-ham` | Hamburger button (hidden on desktop) |

### Buttons
| Class | Style |
|---|---|
| `.btn-blue` | Solid `#0E5A8A` fill |
| `.btn-outline` | Bordered `#0E5A8A` |
| `.btn-white` | White fill (for dark bg) |
| `.btn-wout` | White outlined (for dark bg) |
| `.btn-group` | Flex wrapper for button pairs |

### Shared Sections
| Class | Purpose |
|---|---|
| `.ab-hero / .sv-hero / .cr-hero / .rh / .ch` | Interior page hero — `#0E5A8A` bg, white text |
| `.cta-dark` | CTA section — `#0E5A8A` bg, white text |
| `.stats-band` | Dark navy `#072a48` stats strip |
| `.stats-row` | Flex row of stat items |
| `.stat-big / .stat-lbl` | Stat number (2.5rem 800) / label |
| `.av` | Circular team avatar (50px, primary blue) |
| `.trole` | Team member role label |

### Footer
| Class | Purpose |
|---|---|
| `footer` | Dark `#071828` bg |
| `.footer-grid` | 5-col grid (2fr 1fr 1fr 1fr 1fr) |
| `.footer-logo img` | Logo with `filter:brightness(0)invert(1)` |
| `.footer-col` | Navigation column |
| `.footer-bottom` | Copyright bar |

---

### Home Page Classes
| Class | Purpose |
|---|---|
| `.hero` | Split 2-col grid, gradient bg |
| `.h-ey` | Hero eyebrow pill |
| `.hero-desc` | Hero body copy |
| `.hstats / .hstat-n / .hstat-l` | Hero inline stats row |
| `.sc-wrap` | Supply chain graphic container |
| `.sc-badge` | "Kinaxis Maestro Powered" floating badge |
| `.sc-live / .sc-dot` | Pulsing live indicator |
| `.sc-flow / .sc-row / .sc-node` | Flow diagram layout |
| `.sc-node.d/s/o/i/k` | Coloured flow nodes (blue/green/orange/purple/red) |
| `.sc-arr / .sc-vl` | Arrow / vertical dashed line |
| `.sc-kpis / .sc-kpi / .sc-bar-w / .sc-bar` | KPI bar chart |
| `.carousel` | Marquee wrapper strip |
| `.c-track` | `animation: marquee 32s linear infinite`, pauses on hover |
| `.c-item / .c-dot` | Carousel item + dot |
| `.prob-grid` | 4-col problem cards grid |
| `.prob-banner` | Blue soft banner with CTA |
| `.svc-grid` | 3-col services grid |
| `.diff-grid / .diff-num` | 3-col differentiators grid |
| `.team-grid` | Auto-fit team cards grid |

### About Page Classes
| Class | Purpose |
|---|---|
| `.ag` | 2-col about layout grid |
| `.tl / .tl-item / .tl-dot / .tl-b` | Vertical timeline |
| `.tl-yr / tl-b h4 / tl-b p` | Timeline year label / title / body |
| `.s4 / .s4c / .s4n / .s4l` | 4-col stats grid |
| `.val-grid` | Auto-fit values grid |
| `.tg` | Auto-fit leadership team grid |

### Services Page Classes
| Class | Purpose |
|---|---|
| `.dc` | Delivery card (white, bordered, hover shadow) |
| `.dc-badge / .dc-title / .dc-sub` | Card badge / title / subtitle |
| `.chk / .chk li` | Checklist with `✓` prefix |
| `.cm` | Commercial model box (soft blue) |
| `.imp-grid / .imp-c / .imp-n / .imp-l` | 4-col impact metrics |
| `.uc-grid / .uc` | Use-cases grid |

### Careers Page Classes
| Class | Purpose |
|---|---|
| `.cag` | 2-col who-we-are grid |
| `.sw` | Simbus Way card with `→` list |
| `.s3 / .s3c` | 3-col stats grid |
| `.do-grid` | Auto-fit responsibilities grid |
| `.bg / .bc` | Benefits grid / benefit card |
| `.d3g / .d3c` | Simbus Difference 3-col grid |
| `.tg2 / .tc / .tc-av` | Testimonials grid / card / avatar |
| `.pl / .pc / .ab` | Positions list / position card / Apply button |

### Resources Page Classes
| Class | Purpose |
|---|---|
| `.bg2 / .bcard` | Blog cards grid |
| `.bcard-top` | 5px coloured top bar on blog card |
| `.bcard-body / .bmeta / .bcat / .btime` | Blog card internals |
| `.cs2 / .csc` | Case studies grid / card |
| `.csind / .csr / .cslbl / .csval / .csn / .csnl` | Case study card internals |
| `.wpg / .wpc` | Whitepapers grid / card |
| `.nl / .nl-f` | Newsletter box / form |

### Contact Page Classes
| Class | Purpose |
|---|---|
| `.ci-g / .ci-c` | Info cards grid / card |
| `.cl` | 2-col contact layout |
| `.fw` | Form wrapper (white card) |
| `.fr / .fg` | 2-col form row / single field group |
| `.fs` | Submit button (full-width, primary) |
| `.wg / .wc` | Why-Talk-to-Us 2-col grid / card |
| `.db / .dr / .di / .dl / .dv` | Direct Contact box / row / icon / label / value |
| `.faq-i / .faq-q / .faq-a` | FAQ item / question / answer |

---

## Responsive Breakpoints
| Breakpoint | Changes |
|---|---|
| `≤960px` | Footer → 2-col; Nav links hidden → hamburger toggle; `.ag/.cag/.d3g` → 1-col; `.s4` → 2-col; `.hero` → 1-col (graphic hidden); `.svc-grid/.diff-grid` → 1-col |
| `≤760px` | `.imp-grid` → 2-col; `.cl/.fr` → 1-col |
| `≤560px` | Footer → 1-col; `.sec` padding reduced; `.nl` padding reduced; `.nl-f` → column |

---

## js/main.js — Functionality
| Feature | Trigger / Selector |
|---|---|
| Mobile nav toggle | `.nav-ham` click → toggles `#navlinks.open` |
| Outside click close | Clicks outside `.nav-ham` and `#navlinks` remove `.open` |
| Smooth scroll | `a[href^="#"]` — smooth scrolls + closes nav |
| Scroll-reveal | `.card, .dc, .bcard, .csc, .wpc, .tc, .pc, .faq-i` — fade+slide in via IntersectionObserver (threshold 0.08) |
| Contact form feedback | `.fs` click → turns green "Message Sent ✓", resets after 3s (**no backend**) |
| Newsletter feedback | `.nl-f button` click → turns green "Subscribed ✓", resets after 3s (**no backend**) |
| Stats fade-in | `.stat-big, .imp-n, .hstat-n, .s4n, .csn` — fade in via IntersectionObserver (threshold 0.3) |

---

## Page Sections (quick reference)
| Page | Sections |
|---|---|
| **index** | Hero (supply chain graphic + KPIs) → Carousel → Problem (4 cards) → Services (3 cards) → Differentiators (6 cards) → Stats Band → Team (6 cards) → CTA |
| **about** | Hero → Who We Are + Timeline → Mission & Vision → Values (6 cards) → Leadership (6 cards) |
| **services** | Hero → Kinaxis Maestro (4 delivery cards + metrics + use cases) → Databricks (4 service cards + metrics) |
| **careers** | Hero → Who We Are + Stats → Responsibilities (6 cards) → Benefits (4 cards) → Simbus Difference (3 cols) → Testimonials (4) → Open Positions (4 jobs) → CTA |
| **resources** | Hero → Blog (6 cards) → Case Studies (3) → Whitepapers (3) → Newsletter |
| **contact** | Hero → Info Cards (4) → Contact Form + Why Us + Direct Contact → FAQ (5) |

---

## Pending Work
- [ ] Contact form → real backend (Netlify Forms / Formspree)
- [ ] Newsletter → email platform (Mailchimp / HubSpot)
- [ ] Google Analytics
- [ ] sitemap.xml + robots.txt
- [ ] Custom domain + SSL
- [ ] Cross-browser + mobile testing

---

## Changelog
| Version | Changes |
|---|---|
| v1.0 | Full redesign: `#0E5A8A` nav/heroes, consistent nav/footer across all 6 pages, email → sales@simbustech.com |
| v1.1 | CSS/JS split into separate files, scroll-reveal, form feedback, mobile nav outside-click close |
| v1.2 | Logo: base64 webp → `assets/image.png`; stylesheet link corrected to `css/styles.css` on all pages |
