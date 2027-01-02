# Antixor Academy — Phase 1 Architecture & Design System Spec

**Developer:** RAJA D  
**Company:** MR CODERS HUB  
**Model:** Gemini Helium  
**Reference:** Approved `approved-ui-reference` (Forest Green & White Editorial Education UI)

---

## 1. Visual Audit of Approved Reference

- **Color Identity:** Deep forest-green structural bands (`#051F19` – `#093328`), crisp pure white canvas (`#FFFFFF`), pale sage card surfaces (`#F3F7F5`), emerald action buttons/tabs/date chips (`#0F6A4F`), and fresh mint accents on dark sections (`#16A36D` / `#56DBA6`).
- **Logo Lockup:** Shield emblem + bold geometric uppercase wordmark (`ANTIXOR`) + spaced emerald subtitle (`ACADEMY`), fitting both academic degree programmes and coaching classes while preserving reference proportions.
- **Typography Pairing:**
  - `Plus Jakarta Sans` (400–800) — primary headings, navigation, body, cards, tables, buttons.
  - `Playfair Display` (italic 500–600) — editorial italic accent word in hero (`Here`) and key statements.
  - `Caveat` (500–600) — subtle white handwritten callout annotations (`More Than Just Education`, `Your Future, Our Priority`).
- **Homepage Section Hierarchy (Phase 2 Blueprint):**
  1. Single-row sticky white Header (Logo, compact single-line nav + dropdowns, Search trigger, emerald `Apply Now →`).
  2. Full-bleed Campus Hero with deep forest directional wash, eyebrow, bold display headline + italic mint word, 2 CTAs (`Explore Programs →` + frosted `Watch Campus Tour`), Caveat annotation.
  3. Floating 4-column Key Metrics Bar overlapping hero bottom.
  4. Split "Explore Our Academic Programs" section + floating `Hands-on Learning` play badge + 5-column pale sage Discipline Icon Card row.
  5. Dark Forest Split Banner (`Find the Right Path for Your Future`) + horizontal Filter Tabs bar + 3×2 Program Image Cards with overlapping bottom-left icon chips.
  6. 50/50 Edge-to-Edge Split Band (`A Place to Learn, Grow and Belong`) with left campus photo and right deep forest panel + 3 icon highlights + white arrow CTA.
  7. Dark Full-Width Impact Strip (`Our Impact in Numbers`) with 4 animated stat blocks.
  8. 3-Card Testimonials Carousel (`Real Stories. Lasting Impact.`) with circular edge chevrons, avatars, 5 gold stars, and pill pagination dots.
  9. Latest News / Blog Grid (`News & Updates`) — 3 editorial cards with uppercase dates and `Read More →`.
  10. Light Sage Split Events Band (`Don't Miss Out`) — 3 stacked event rows with solid emerald square date badges + large rounded seminar photo with centered play trigger.
  11. Full-Bleed Campus Lawn Banner (`Explore. Learn. Achieve.`) with centered CTA.
  12. Pre-Footer Deep Forest CTA Strip (`Ready to Start Your Journey?`).
  13. Deep Forest 4-Column Footer + copyright bar crediting `RAJA D · MR CODERS HUB`.

---

## 2. Color Tokens (`assets/css/tokens.css`)

| Token | Hex | Primary Usage |
| :--- | :--- | :--- |
| `--ax-forest-950` | `#051F19` | Copyright bar, deepest hero anchor |
| `--ax-forest-900` | `#06241C` | Footer surface, impact band base |
| `--ax-forest-850` | `#072B22` | CTA banner, hero wash |
| `--ax-forest-800` | `#093328` | Split About panel |
| `--ax-emerald-600` | `#0F6A4F` | Primary button, active tab, event date badge |
| `--ax-emerald-500` | `#127A5A` | Hover emerald, eyebrow links, chips |
| `--ax-mint-500` | `#16A36D` | High-contrast CTA on dark forest |
| `--ax-mint-300` | `#56DBA6` | Italic hero accent & dark-bg eyebrows |
| `--ax-mint-50` | `#EEF7F3` | Soft hover fill, icon wells |
| `--ax-surface-100` | `#F3F7F5` | Discipline cards, light band tint |
| `--ax-border` | `#E2EAE6` | Hairline card borders & dividers |
| `--ax-text-900` | `#0B1F19` | Primary headings |
| `--ax-text-600` | `#445A52` | Body copy |
| `--ax-star` | `#F2B01E` | Testimonial 5-star ratings |

---

## 3. Exact 14 Public Pages (No Extras)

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

*Note: `docs/design-system-preview.html` is an internal Phase 1 component reference inside `docs/` — it is excluded from navigation and is not a public website page.*

---

## 4. Separate Admin Dashboard (`admin/index.html` — Phase 4)

Frontend demonstration powered by `LocalStorage` (`assets/js/storage.js`) and `Chart.js`:
1. Overview & Analytics (KPI cards + enrolment/enquiries charts)
2. Courses Management (CRUD, search, category filter)
3. Programmes Management (CRUD, level filter)
4. Admissions Management (review applications, approve/waitlist/reject, CRUD)
5. Enquiries Management (lead status workflow, notes, CRUD)
6. Faculty Management (profiles, departments, CRUD)
7. Events Management (dates, venues, status, CRUD)
8. Testimonials Management (ratings, featured toggle, CRUD)
9. Achievements Management (ranks, awards, year filter, CRUD)
10. Website Content Management (hero text, contact info, metrics, reset demo data)

---

## 5. Planned Educational Photography Manifest (Phases 2–3)

To guarantee zero broken links, zero watermarks, and cohesive forest-green/daylight photography across all 14 pages, cohesive bespoke assets will be placed under `assets/img/` in Phase 2 & 3:
- `hero-campus-student.jpg` — Smiling student holding books in front of modern glass-and-brick campus with lush trees.
- `programs-hands-on.jpg` — Students collaborating on laptops in bright modern library.
- `banner-right-student.jpg` — Focused student typing on laptop against softly lit green glass atrium.
- `program-cs.jpg`, `program-business.jpg`, `program-engineering.jpg`, `program-arts.jpg`, `program-health.jpg`, `program-social.jpg`.
- `campus-architecture.jpg`, `campus-lawn.jpg`, `campus-library.jpg`, `campus-lab.jpg`, `campus-classroom.jpg`, `campus-sports.jpg`.
- `event-seminar.jpg`, `event-workshop.jpg`, `event-career-fair.jpg`.
- `faculty-1.jpg` .. `faculty-6.jpg` & `avatar-1.jpg` .. `avatar-4.jpg`.
