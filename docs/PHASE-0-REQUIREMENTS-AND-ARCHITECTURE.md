# Phase 0 — Requirements Analysis and System Architecture

**Project:** ASL Multi Speciality Hospital Website  
**Architecture Model:** Frontend-Only Static SPA (React + Vite + Tailwind CSS, hosted on Vercel)  
**Phase Status:** Phase 0 Deliverable (Pending Client/User Review & Approval before Phase 1)

---

## 1. Environment & Workspace Inspection

- **Workspace Path:** `d:\PROJECTS\ASL Multi Speciality Hospital`
- **Initial State:** Empty repository directory (no existing `package.json`, `src/`, `public/`, or `docs/` files).
- **Verified Local Toolchain:**
  - Node.js `v22.17.0`
  - npm `10.9.2`
  - Git `2.50.1.windows.1`
  - Vercel CLI (`vercel.ps1` available globally)

---

## 2. Verified Hospital Profile (Single Source of Truth)

Only the following facts are verified and permitted for public display without placeholders:

| Attribute | Verified Value |
| :--- | :--- |
| **Hospital Name** | ASL Multi Speciality Hospital |
| **Address** | Balarama Reddy Hospital Road, near Bhasyam School Road, Vedireswaram Village, Ravulapalem – 533238, Andhra Pradesh, India |
| **Contact Number** | `+91 96461 97777` |
| **WhatsApp Target Format** | `919646197777` *(use subject to client confirmation that WhatsApp is active on this line)* |
| **Availability** | 24/7 Healthcare Facility |
| **Confirmed Specialities** | 1. Orthopedics<br>2. Gynecology & Obstetrics<br>3. Emergency Care<br>4. Physiotherapy<br>5. General Nursing Care |
| **Confirmed Doctors** | 1. **Dr. M. Sandeep Reddy** — MBBS, MS Ortho (Orthopedics)<br>2. **Dr. M. Anush Reddy** — MBBS, MS OBS & Gynae (Gynecology & Obstetrics) |

### Strict Content Governance Rules
1. **Zero Fabrication:** Never invent doctor years of experience, consultation fees, OPD timings, accreditations (NABH/ISO), awards, bed counts, surgical/diagnostic equipment lists, patient statistics, or medical outcome claims.
2. **Testimonials Policy:** Patient testimonials are omitted by default (`testimonials: []`) until genuine, verified patient testimonials are supplied.
3. **Media Authenticity:** Never present AI-generated or stock doctor portraits as real doctors. Doctor portraits and unprovided hospital gallery photographs must use explicitly marked placeholders until authentic photographs are supplied.
4. **Booking Transparency:** Appointment submission never claims confirmed booking. It displays the required notice:
   > *"Your appointment request will be sent to the hospital through WhatsApp. The hospital team must confirm your appointment."*

---

## 3. Technology Stack & Dependency Policy

| Layer | Technology | Role & Justification |
| :--- | :--- | :--- |
| **UI Runtime** | React + Vite + JavaScript | Fast ESM dev/build pipeline, route-based code splitting, clean SPA output |
| **Styling** | Tailwind CSS | Utility-first mobile-first responsive system with centralized custom tokens |
| **Routing** | React Router DOM | Client-side routing across 8 pages + 404 fallback + deep-link query support (e.g., doctor prefill) |
| **Icons** | Lucide React | Crisp, consistent, accessible medical/UI vector icons |
| **Animation** | Framer Motion | Subtle transitions and scroll reveals wrapped in `<MotionConfig reducedMotion="user">` |
| **Forms & Validation** | React Hook Form + Zod (`@hookform/resolvers`) | Schema-driven browser validation for Indian mobile numbers, dates, and appointment inputs |
| **Hosting** | Vercel | Static edge deployment with `vercel.json` SPA rewrite rules |
| **Metadata / SEO** | Native React / Lightweight Custom `SeoHead` Hook | Zero unnecessary third-party SEO dependencies; injects page title, meta tags, OG tags, canonical URL (when domain verified), and JSON-LD |

**Explicit Prohibitions:** No Node/Express API server, no database (MongoDB/Firebase/Supabase), no mock API confirmation endpoints, no authentication layer.

---

## 4. Visual Design System Architecture

### Color Palette (WCAG 2.2 AA Contrast Verified Direction)
- **Primary (Deep Navy Blue):** `#0B2545` (Primary headers, footer, primary dark surfaces, brand authority) & `#13315C` (interactive hover/secondary navy)
- **Secondary (Medical Teal):** `#0F766E` (Primary actions, active indicators, department accents; >= 5.3:1 contrast on `#FFFFFF`) & `#0D5C63` (hover/text emphasis)
- **Background (Pure White):** `#FFFFFF`
- **Alternate Section Surfaces:**
  - Soft Medical Blue: `#F4F8FB`
  - Light Clinical Grey: `#F8FAFC`
  - Subtle Borders / Dividers: `#E2E8F0`
- **Accent (Subtle Aqua):** `#E0F2FE` / `#CCFBF1` (badge fills and quiet highlights, paired with `#0B2545` or `#0F766E` text)
- **Neutral Text:**
  - Primary Body: `#1E293B` (Slate 800)
  - Secondary Body / Labels: `#475569` (Slate 600)
- **Emergency Accent:** `#B91C1C` / `#991B1B` (High-contrast clinical red reserved strictly for 24/7 Emergency Callout strips so urgency stays distinct without visual noise)

### Typography & Spacing Discipline
- **Headings:** `Plus Jakarta Sans` (weights 600, 700; crisp, clinical, trustworthy geometry)
- **Body & Forms:** `Inter` (weights 400, 500, 600; high legibility across small viewports and numeric phone/date inputs)
- **Radius Scale:** Consistent disciplined curve (`8px` controls/inputs, `12px` cards, `16px` feature panels) — avoiding overly rounded pill layouts.
- **Elevation:** Subtle `1px` borders (`#E2E8F0`) paired with restrained soft shadows rather than heavy drop shadows or flashy gradients.

---

## 5. Folder & Module Architecture

```text
src/
  assets/               # Local vector assets, verified SVG placeholder graphics
  components/
    common/             # EmergencyCta, WhatsAppFloatingButton, CallFloatingButton,
                        # PageBanner, SectionHeading, SpecialtyCard, ServiceCard,
                        # ContactInformation, Breadcrumbs, LoadingState, SeoHead, MotionPrimitives
    layout/             # Layout, Header, DesktopNav, MobileNav, Footer
    home/               # Home-specific Hero & WhyChooseUs sections
    doctors/            # DoctorCard, DoctorPlaceholderAvatar
    appointments/       # AppointmentForm, AppointmentReviewModal/Panel
    gallery/            # GalleryGrid, Lightbox
  pages/                # Route-level page components (lazy-loaded except HomePage)
    HomePage.jsx
    AboutPage.jsx
    DoctorsPage.jsx
    SpecialitiesPage.jsx
    ServicesPage.jsx
    AppointmentsPage.jsx
    GalleryPage.jsx
    ContactPage.jsx
    NotFoundPage.jsx
  sections/             # Reusable multi-page content bands (e.g., FacilitiesOverview, EmergencyBanner)
  data/                 # Structured, client-editable frontend content modules
    hospital.js         # Core hospital info, verification flags, config toggles
    doctors.js          # Confirmed doctors + configurable optional fields
    specialities.js     # Confirmed 5 specialities with accurate neutral descriptions
    services.js         # Confirmed services overview + client verification markers
    facilities.js       # Confirmed general care environment & configurable expansion
    gallery.js          # Categorized gallery entries with explicit placeholder metadata
    navigation.js       # Header, footer, breadcrumb metadata
    seo.js              # Page-level titles, meta descriptions, JSON-LD factory
  hooks/                # Custom hooks (useDocumentHead, useMediaQuery, useFocusTrap, useScrollLock)
  utils/                # Pure helpers (whatsappUrlBuilder, phoneValidation, dateUtils, cn)
  styles/               # Tailwind directives, CSS variables, focus/reduced-motion base styles
  App.jsx               # Router & lazy route suspense wrapper
  main.jsx              # Root mount, MotionConfig wrapper

public/
  images/               # Hospital exterior, reception, waiting, facilities assets
  doctors/              # Doctor portrait assets (populated once authentic photos arrive)
  logo/                 # Brand SVG/PNG logo and favicon set
  robots.txt
  sitemap.xml

docs/                   # Architecture, governance, and client confirmation checklists
```

---

## 6. Routing & Page Architecture

| Route | Page Component | Key Sections & Functional Behavior |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero, 24/7 Emergency CTA, Hospital Intro, 5 Medical Specialties, Doctors Preview, Facilities Overview, Why Choose ASL Hospital, Appointment CTA, Conditional Testimonials *(hidden while empty)*, Contact Strip |
| `/about` | `AboutPage` | PageBanner + Breadcrumbs, Introduction, Mission, Vision, Patient Care Approach, Facilities Scope, Healthcare Philosophy *(zero invented accreditations/metrics)* |
| `/doctors` | `DoctorsPage` | PageBanner + Breadcrumbs, Doctor cards (`Dr. M. Sandeep Reddy`, `Dr. M. Anush Reddy`), clearly marked photo placeholders, Qualifications, Specialty, "Request Appointment" CTA pre-selecting doctor & department at `/appointments` |
| `/specialities` | `SpecialitiesPage` | Individual detailed sections for Orthopedics, Gynecology & Obstetrics, Emergency Care, Physiotherapy, General Nursing Care; linked doctors where applicable; accurate non-promissory descriptions |
| `/services` | `ServicesPage` | Overview of confirmed hospital care services mapped to verified specialities & 24/7 facility status; explicit configurable notice for specific diagnostics/procedures awaiting confirmation |
| `/appointments` | `AppointmentsPage` | React Hook Form + Zod validated form (Name, 10-digit Indian Mobile, Department, Doctor synced with department, Preferred Date >= today, Preferred Time slot, Reason for Visit), Review step, disclaimer notice, encoded `https://wa.me/919646197777?text=...` launcher |
| `/gallery` | `GalleryPage` | Filterable responsive grid (Exterior, Reception, Waiting Area, Departments, Facilities, Patient-Friendly Environment), clearly tagged placeholder visuals, accessible keyboard-navigable Lightbox (`Esc`, `Left`, `Right`, focus management) |
| `/contact` | `ContactPage` | Hospital name, full address, click-to-call (`tel:+919646197777`), WhatsApp link, Google Maps embed/directions query *(marked for coordinate verification)*, 24/7 availability & Emergency CTA |
| `*` | `NotFoundPage` | Accessible 404 recovery page with direct links to Home and Appointments |

---

## 7. Key Engineering Decisions

### 7.1 Appointment Form & WhatsApp Handoff Data Flow
1. **Validation Schema (Zod):**
   - `patientName`: Required, trimmed, 2–80 characters, valid name characters.
   - `mobileNumber`: Required, strips spaces/`+91`/`0` normalization option or validates strict 10-digit Indian mobile starting with `[6-9]\d{9}`.
   - `department`: Required, must match one of the confirmed departments (`Orthopedics`, `Gynecology & Obstetrics`, `Emergency Care`, `Physiotherapy`, `General Nursing Care`).
   - `doctor`: Optional or department-aware (`Dr. M. Sandeep Reddy` for Orthopedics, `Dr. M. Anush Reddy` for Gynecology & Obstetrics, or `"Any Available Doctor / Hospital Team"` for Emergency Care, Physiotherapy, General Nursing Care). Selecting a doctor via `/doctors` pre-populates both `department` and `doctor` via URL search params (`?department=...&doctor=...`).
   - `preferredDate`: Required, formatted `YYYY-MM-DD`, validated `>= today` (local IST/browser date, never accepting past dates) and bounded to a sensible window (e.g., up to 90 days ahead).
   - `preferredTime`: Required, clean clinical window selections (e.g., Morning, Afternoon, Evening, or Specific Time Preference) without claiming fixed doctor OPD hours.
   - `reason`: Required brief note (5–500 characters) for visit context.
2. **Review Before Redirect:**
   - Valid submission opens/scrolls into a structured **Review Appointment Request** summary card displaying all entered details alongside the mandatory notice:
     *"Your appointment request will be sent to the hospital through WhatsApp. The hospital team must confirm your appointment."*
   - Clicking **"Send Request via WhatsApp"** builds a cleanly formatted, URL-encoded `https://wa.me/919646197777?text=...` link (plus a safe fallback copy-message option if popups or desktop WhatsApp Web are unavailable).

### 7.2 Responsive & Mobile-First Engineering (`320px` to `1920px`)
- Breakpoint testing plan covers `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1366px`, and `1920px`.
- At `320px–430px`:
  - Floating Call and WhatsApp buttons are sized and positioned with bottom clearance (`pb-20` on main layout container) or unified compact floating dock so they never obscure form submit buttons or footer links.
  - All horizontal grids collapse cleanly to `1fr`; long words/addresses wrap safely (`break-words`) with zero horizontal overflow (`overflow-x-clip`).
- Mobile Navigation Drawer: slide-over panel with `aria-expanded`, `aria-controls`, focus trapping, `Escape` key closure, and body scroll lock.

### 7.3 SEO, Accessibility & Performance Architecture
- **Accessibility (WCAG 2.2 AA):** Skip-to-main-content link, semantic `<header>`, `<nav>`, `<main>`, `<footer>`, strict `<h1>`–`<h3>` hierarchy, `aria-current="page"`, accessible form error summaries and `aria-describedby` bindings, `prefers-reduced-motion` compliance.
- **Performance:** Route-level `React.lazy()` + `Suspense` for secondary pages, eager loading for `HomePage`, explicit image dimensions (`width`/`height` or `aspect-[...]`) to eliminate CLS, `loading="lazy"` on below-the-fold gallery imagery.
- **SEO:** Custom `SeoHead` component setting per-route `<title>`, `<meta name="description">`, Open Graph metadata, conditional `<link rel="canonical">` (active only when `siteConfig.domainUrl` is configured), and strictly verified `Hospital` / `MedicalOrganization` Schema.org JSON-LD (no invented `openingHours` mismatches beyond 24/7 status, no fake `aggregateRating`).

---

## 8. Phase-by-Phase Execution Plan (Phases 1–9)

| Phase | Scope | Primary Deliverables |
| :--- | :--- | :--- |
| **Phase 1** | Project Setup & Design System | Vite + React + Tailwind CSS setup, ESLint, `vercel.json`, folder structure, CSS tokens, typography, core `src/data/` skeleton, base `SeoHead` & `LoadingState` |
| **Phase 2** | Header, Navigation & Homepage | `Layout`, `Header`, `DesktopNav`, `MobileNav`, `Footer`, Floating Call/WhatsApp buttons, `EmergencyCta`, full `HomePage` sections |
| **Phase 3** | About Us & Facilities | `PageBanner`, `Breadcrumbs`, `AboutPage`, `ServicesPage`, reusable `FacilitiesOverview` & `ServiceCard` |
| **Phase 4** | Doctors & Specialities | `DoctorCard`, `SpecialtyCard`, `DoctorsPage`, `SpecialitiesPage`, doctor-to-appointment prefill flow |
| **Phase 5** | Appointment Form & WhatsApp | `AppointmentForm` (RHF + Zod), review summary state, `whatsappUrlBuilder`, `AppointmentsPage`, disclaimer UI |
| **Phase 6** | Gallery & Contact | `GalleryGrid`, keyboard-accessible `Lightbox`, `GalleryPage`, `ContactInformation`, `ContactPage` (maps + emergency CTA) |
| **Phase 7** | UI/UX Refinement & SEO | Micro-interactions polish, `robots.txt`, `sitemap.xml`, favicon set, JSON-LD structured data, metadata audit |
| **Phase 8** | Responsive QA & Testing | Automated tests (validation, utils, routes) + browser verification across `320px`–`1920px`, keyboard/a11y & console checks |
| **Phase 9** | Production Build & Vercel Deploy | `npm run build`, SPA fallback verification, Vercel deployment, live route/asset/link verification |
