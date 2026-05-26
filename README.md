# My NGO — Cameroon NGO Website

A clean, modern, fully responsive marketing website for **My NGO**, a fictional
Cameroonian non-profit working for every child's right to education, clean water,
health and protection. The design is inspired by humanitarian organisations such as
UNICEF — bright, trustworthy and emotionally compelling — and is built entirely with
**plain HTML, CSS and vanilla JavaScript** (no frameworks, no build tools).

> _Pour chaque enfant_ — for every child.

---

## ✨ Features

- **Multi-page site** with a consistent, sticky navbar and footer on every page.
- **Fully responsive**, mobile-first layout (mobile, tablet, desktop).
- **Mobile hamburger menu** (vanilla JS).
- **Animated impact counters** that count up when scrolled into view (IntersectionObserver).
- **Scroll-reveal animations** for sections and cards.
- **Story / news filtering** by category (Education, Clean Water, Health, Child Protection).
- **Donation form** with preset amounts in FCFA, custom amount, one-time/monthly toggle,
  client-side validation and a friendly demo confirmation.
- **Contact & newsletter forms** with validation and success states.
- **Back-to-top button** and smooth scrolling.
- **Accessible**: semantic landmarks, skip link, alt text, focus styles, ARIA labels,
  keyboard-navigable menu, and `prefers-reduced-motion` support.

---

## 📄 Pages

| File            | Description                                                              |
|-----------------|--------------------------------------------------------------------------|
| `index.html`    | Home — hero, impact stats, programs, story previews, CTA, newsletter.    |
| `about.html`    | About — who we are, mission & vision, values, history timeline, team.    |
| `programs.html` | Programs — detailed sections for Education, Clean Water, Health, Protection. |
| `stories.html`  | Stories & News — filterable grid of articles by category.                |
| `donate.html`   | Donate — donation form (FCFA), impact breakdown, other ways to give.     |
| `contact.html`  | Contact — contact form, organisation details, map, social links.         |

---

## 🗂️ Project structure

```
.
├── index.html
├── about.html
├── programs.html
├── stories.html
├── donate.html
├── contact.html
├── css/
│   └── styles.css      # Single shared stylesheet (uses CSS custom properties)
├── js/
│   └── main.js         # Single shared script for all interactivity
├── assets/
│   ├── images/         # (placeholder — remote picsum.photos images are used)
│   └── icons/          # (icons are inline SVG in the HTML)
└── README.md
```

Images use [picsum.photos](https://picsum.photos) placeholders and fonts come from
Google Fonts, so an internet connection is needed for those assets to display.

---

## 🚀 How to run

This is a static site — no build step required.

**Option 1 — open directly**

Just double-click `index.html` to open it in your browser.

**Option 2 — run a local server (recommended)**

Serving the folder avoids any browser restrictions and best mimics production:

```bash
# Python 3
python3 -m http.server 8000

# or with Node.js
npx serve .
```

Then visit <http://localhost:8000> in your browser.

---

## 🎨 Customising

- **Colours, fonts and spacing** are defined as CSS custom properties at the top of
  `css/styles.css` (the `:root` block). Change them there to re-brand the whole site.
- **Brand name / logo:** the logo is an inline SVG plus the `My NGO` text in the
  header and footer of each page.
- **Content:** all copy lives directly in the HTML files. Replace placeholder text,
  images and contact details with the real organisation's information.
- **Forms** are demonstration-only — they validate input and show a success message
  but do not send data anywhere. Wire them to a backend or service (e.g. Formspree,
  a payment provider) to make them live.

---

## ♿ Accessibility & performance notes

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`).
- Skip-to-content link, visible focus outlines and ARIA labels on interactive controls.
- Images use `loading="lazy"` and descriptive `alt` text.
- Animations are disabled for users who prefer reduced motion.

---

## 📜 License & credits

Built as a demonstration project. All text and imagery are placeholders.
"My NGO" is a fictional organisation and is **not affiliated with UNICEF**;
UNICEF's logo, trademarks and assets are not used.
