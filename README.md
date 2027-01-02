# Antixor Academy — Premium Education & Coaching Website

**Developer:** RAJA D  
**Company:** MR CODERS HUB  
**Model:** Gemini Helium  
**Stack:** HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, Bootstrap Icons, Chart.js, Google Fonts

> **Demo Notice:** All data persistence, forms, enquiries, admissions, and the separate Admin Dashboard operate strictly as a **frontend demonstration** powered by browser `LocalStorage`. No live backend or database is connected.

---

## Project Structure

```text
edu/
├── README.md
├── assets/
│   ├── css/
│   │   ├── tokens.css           # Design tokens (forest-green & white palette, fonts, spacing, shadows)
│   │   ├── base.css             # Reset, typography scale, Bootstrap 5 bridge, utilities
│   │   ├── components.css       # Reusable UI components matching approved reference
│   │   ├── animations.css       # Scroll reveals, hover transitions, reduced-motion support
│   │   └── responsive.css       # Breakpoints: 360, 375, 576, 768, 992, 1024, 1200, 1440px
│   ├── js/
│   │   ├── config.js            # Brand config, 14-page route map, menus, footer links, storage keys
│   │   ├── storage.js           # LocalStorage CRUD persistence & demo-seed helper
│   │   ├── layout.js            # Shared Header, Mobile Offcanvas, Search Modal, CTA Banner, Footer
│   │   └── ui.js                # Reveal observer, animated counters, toasts, lightbox/video modal
│   └── img/
│       ├── logo-shield.svg
│       ├── logo-shield-white.svg
│       └── favicon.svg
└── docs/
    ├── architecture.md          # Complete design audit, token table, image plan, module specs
    └── design-system-preview.html  # Internal Phase 1 component specimen (NOT a public page)
```

---

## Exactly 14 Public Pages (Planned Phases 2–3)

1. `index.html` — Home
2. `about.html` — About Us
3. `courses.html` — Courses / Programmes
4. `academic-programmes.html` — Academic Programmes
5. `coaching-classes.html` — Coaching Classes
6. `faculty.html` — Faculty / Trainers
7. `admissions.html` — Admissions / Enrolment
8. `achievements.html` — Student Achievements
9. `campus.html` — Campus / Facilities
10. `events.html` — Events & Activities
11. `blog.html` — Blog / Learning Resources
12. `testimonials.html` — Testimonials
13. `faqs.html` — FAQs
14. `contact.html` — Contact Us

*No additional public pages or separate detail pages are created.*

## Separate Admin Dashboard (Planned Phase 4)

- `admin/index.html` — Interactive frontend demo dashboard with Chart.js analytics, full CRUD, search, filters, validation, notifications, and LocalStorage persistence across 10 modules:
  Overview & Analytics · Courses · Programmes · Admissions · Enquiries · Faculty · Events · Testimonials · Achievements · Website Content.

---

## Development Phases

- [x] **Phase 1:** Project setup and design system
- [x] **Phase 2:** Homepage (`index.html`)
- [x] **Phase 3:** Remaining 13 public pages
- [x] **Phase 4:** Admin Dashboard (`admin/index.html`)
- [x] **Phase 5:** Responsive design and interactions
- [x] **Phase 6:** Testing and bug fixes *(Automated QA passed; live Chrome DevTools unavailable — see note below)*
