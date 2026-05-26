# Build Prompt: "My NGO" — Cameroon NGO Website

> Copy everything in the **PROMPT** section below and give it to Claude to build the project.
> The sections after it (Context, Design Reference, Acceptance Checklist) are supporting
> material you can paste in as well if you want a more guided build.

---

## PROMPT

You are an expert front-end web developer and UI/UX designer. Build a complete,
production-quality, multi-page marketing website for a local non-governmental
organization (NGO) based in Cameroon called **"My NGO"**.

The visual style, layout, and overall feel should be **strongly inspired by the UNICEF
website (unicef.org)** — clean, modern, humanitarian, trustworthy, and emotionally
compelling — while remaining 100% original work (do NOT copy UNICEF's logo, trademarks,
copyrighted photos, or exact text).

### Tech stack (strict)
- **HTML5**, **CSS3**, and **vanilla JavaScript only.**
- No frameworks, no build tools, no npm. It must run by simply opening `index.html`
  in a browser or serving the folder with a static server.
- Use semantic HTML, modern CSS (Flexbox/Grid, CSS custom properties), and
  unobtrusive, well-commented JavaScript.
- Use only free, royalty-free placeholder assets (e.g. picsum.photos / placehold.co
  for images, Google Fonts, and inline SVG icons). No paid or licensed assets.

### Brand identity
- Organization name: **My NGO**
- Tagline: **"For every child and community in Cameroon."**
- Mission: improving access to education, clean water, healthcare, and child
  protection for vulnerable communities across Cameroon.
- Color palette inspired by UNICEF: a strong primary **cyan/blue (#1CABE2)**,
  a deep navy/blue (#374EA2) for contrast, white backgrounds, and a warm accent
  color for calls-to-action. Define all colors as CSS custom properties in `:root`.
- Typography: a clean sans-serif from Google Fonts (e.g. "Open Sans" or "Roboto"
  for body, a heavier weight for headings).
- Create a simple text/SVG-based logo "My NGO" — do not reproduce the UNICEF logo.

### Pages to build (separate HTML files)
1. **index.html — Home**
   - Sticky top navigation bar with logo, menu links, and a prominent **"Donate"**
     button (visually distinct, like UNICEF's).
   - Full-width hero section with a powerful headline, supporting text, a background
     image with overlay, and primary/secondary CTA buttons ("Donate Now", "Learn More").
   - "Our Impact" stats band (animated counters: children reached, schools built,
     wells dug, volunteers — numbers count up when scrolled into view).
   - "What We Do" section: 3–4 program cards (Education, Clean Water, Health,
     Child Protection) each with icon, title, short description, and a link.
   - A featured stories / news preview grid (3 cards with image, date, title, excerpt).
   - A "Take Action" / donation call-to-action band.
   - Newsletter signup section.
   - Footer (see below).
2. **about.html — About Us**
   - Who we are, our mission & vision, our history/timeline, our values.
   - Team section with placeholder member cards (photo, name, role).
3. **programs.html — Our Programs / What We Do**
   - Detailed sections for each program area with images and descriptions.
4. **stories.html — Stories / News**
   - A responsive grid of article cards with filter buttons by category
     (filtering done in vanilla JS).
5. **donate.html — Donate**
   - A donation form: preset amount buttons (e.g. 5,000 / 10,000 / 25,000 / 50,000 FCFA),
     a custom amount field, one-time vs monthly toggle, and donor info fields.
   - Client-side validation in JavaScript (no real payment processing — show a
     friendly confirmation message / thank-you state on submit).
6. **contact.html — Contact**
   - Contact form (name, email, subject, message) with JS validation.
   - Organization address in Cameroon (e.g. Yaoundé), phone, email, an embedded
     map placeholder, and social media icon links.

### Shared components (consistent across all pages)
- The **same header/navbar and footer** on every page (duplicate the markup in each
  HTML file since there's no templating; keep them identical).
- Footer with: short about blurb, quick links, programs links, contact info,
  social icons, newsletter mini-form, and a copyright line "© 2026 My NGO. All rights reserved."
- A **mobile hamburger menu** that toggles the nav on small screens (vanilla JS).
- A "back to top" button that appears on scroll.

### Functionality (vanilla JavaScript)
- Responsive mobile navigation (hamburger toggle).
- Animated statistics counters triggered by IntersectionObserver on scroll.
- Story/news category filtering on the stories page.
- Form validation + fake submit success states for donate, contact, and newsletter forms.
- Smooth scrolling for in-page anchor links.
- Back-to-top button.
- Optional: a simple auto-rotating hero/testimonial slider.

### Design & quality requirements
- **Fully responsive** (mobile, tablet, desktop) — mobile-first CSS.
- Modern, generous whitespace, card-based layouts, rounded corners, soft shadows,
  and clear visual hierarchy like UNICEF.
- Smooth hover states and subtle transitions/animations.
- **Accessible**: semantic landmarks, alt text on images, sufficient color contrast,
  focus styles, ARIA labels on interactive controls, keyboard-navigable menu.
- Clean, DRY, well-commented code.

### Project structure
Organize the files like this:

```
/ (project root)
├── index.html
├── about.html
├── programs.html
├── stories.html
├── donate.html
├── contact.html
├── css/
│   └── styles.css        (single shared stylesheet; use CSS variables)
├── js/
│   └── main.js           (single shared script for all interactivity)
├── assets/
│   ├── images/           (or use remote placeholder image URLs)
│   └── icons/            (inline SVG preferred)
└── README.md             (how to run the site + overview)
```

### Deliverables
- All HTML pages, the shared `css/styles.css`, and `js/main.js`, fully wired together.
- A `README.md` explaining the project, how to run it (e.g. `python3 -m http.server`
  or just open `index.html`), and a description of each page.
- Realistic, Cameroon-appropriate placeholder copy throughout (English; you may
  optionally add a few French phrases since Cameroon is bilingual).

Build the entire site now. Produce complete, ready-to-run files — no placeholders
like "// add code here". Start by laying out the shared styles and navbar/footer,
then build each page.

---

## CONTEXT (optional supporting info to paste)

- **Audience:** donors, volunteers, partner organizations, beneficiaries, and the
  general public in Cameroon and the diaspora.
- **Country context:** Cameroon is a bilingual (French/English) Central African
  country. Currency is the Central African CFA franc (FCFA / XAF). A real HQ city
  could be Yaoundé or Douala.
- **Goal of the site:** build trust, communicate impact, drive donations, and recruit
  volunteers.

## DESIGN REFERENCE (what to emulate from UNICEF)

- Bold, photography-led hero with a clear humanitarian message.
- A bright, recognizable blue/cyan as the dominant brand color on white.
- A persistent, high-contrast **Donate** button in the header.
- Impact statistics presented as big numbers.
- Program/cause cards with icons.
- Story/news cards in a clean grid.
- Lots of clear calls-to-action.
- Do NOT replicate UNICEF's exact logo, trademarks, copyrighted images, or text.

## ACCEPTANCE CHECKLIST (use to verify the build)

- [ ] All 6 pages exist and link to each other via a shared navbar.
- [ ] Site is fully responsive on mobile, tablet, and desktop.
- [ ] Hamburger menu works on mobile.
- [ ] Impact counters animate on scroll.
- [ ] Story filtering works on the stories page.
- [ ] Donate, contact, and newsletter forms validate and show success states.
- [ ] Back-to-top button and smooth scrolling work.
- [ ] Consistent header/footer on every page.
- [ ] Accessible: alt text, focus styles, ARIA labels, good contrast.
- [ ] Runs by opening index.html or via a simple static server — no build step.
- [ ] README explains how to run the project.
