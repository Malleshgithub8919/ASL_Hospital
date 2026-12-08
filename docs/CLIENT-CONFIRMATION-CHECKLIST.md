# Client Confirmation & Asset Verification Checklist

**Hospital:** ASL Multi Speciality Hospital  
**Purpose:** Track all unverified or missing items that must remain configurable/placeholder until confirmed or supplied by the hospital team. **Do not invent values for any item below.**

---

## 1. Critical Pre-Launch Confirmations

| ID | Category | Item Requiring Confirmation | Current Handling in Architecture | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CC-01** | Communication | Confirm `+91 96461 97777` is an active WhatsApp-enabled number (`919646197777`) | Configurable `hospitalConfig.whatsappEnabled`; appointment form notes hospital team confirmation required | Pending Client Confirmation |
| **CC-02** | Location / Map | Exact GPS latitude/longitude or verified Google Maps Place link for Balarama Reddy Hospital Road, near Bhasyam School Road, Vedireswaram Village, Ravulapalem – 533238 | Uses address-based Google Maps search query link/embed; flagged to verify pin accuracy before final deployment | Pending Client Verification |
| **CC-03** | Domain & SEO | Production domain URL (e.g., `https://...`) | `siteConfig.domainUrl` kept `null`/env-configurable; canonical URLs and sitemap domain injected once confirmed | Pending Client Confirmation |
| **CC-04** | Branding | Official hospital logo file (SVG/PNG) | Clean typographic/clinical placeholder emblem rendered until official logo is provided | Pending Client Asset |

---

## 2. Doctor Media & Optional Profile Details

| ID | Doctor | Item Requiring Confirmation / Asset | Current Handling | Status |
| :--- | :--- | :--- | :--- | :--- |
| **DOC-01** | Dr. M. Sandeep Reddy (`MBBS, MS Ortho`, Orthopedics) | Authentic portrait photograph | Marked placeholder avatar (`isPlaceholderPhoto: true`); no fake human photo generated | Pending Client Asset |
| **DOC-02** | Dr. M. Anush Reddy (`MBBS, MS OBS & Gynae`, Gynecology & Obstetrics) | Authentic portrait photograph | Marked placeholder avatar (`isPlaceholderPhoto: true`); no fake human photo generated | Pending Client Asset |
| **DOC-03** | All Doctors | Years of experience, consultation timings, consultation fees, registration numbers, languages | Optional nullable fields (`null` by default); omitted from UI unless verified values are added | Pending Client Confirmation |
| **DOC-04** | Additional Doctors | Any additional visiting/resident doctors for Emergency, Physiotherapy, or General Medicine | Expandable array in `src/data/doctors.js`; only confirmed doctors displayed | Pending Client Confirmation |

---

## 3. Gallery & Facility Visual Assets

| ID | Category | Asset Needed | Current Handling | Status |
| :--- | :--- | :--- | :--- | :--- |
| **GAL-01** | Hospital Exterior | Real exterior building photo | Marked placeholder visual with clear "Placeholder — Pending Hospital Photo" caption | Pending Client Asset |
| **GAL-02** | Reception | Real reception desk photo | Marked placeholder visual | Pending Client Asset |
| **GAL-03** | Waiting Area | Real patient waiting lounge photo | Marked placeholder visual | Pending Client Asset |
| **GAL-04** | Departments | Orthopedics & Gynecology/Obstetrics clinical photos | Marked placeholder visual | Pending Client Asset |
| **GAL-05** | Facilities | Physiotherapy & General Nursing Care areas | Marked placeholder visual | Pending Client Asset |
| **GAL-06** | Environment | Patient-friendly corridors/environment photos | Marked placeholder visual | Pending Client Asset |

---

## 4. Optional Hospital Information (Strictly Omitted Until Supplied)

- **FAC-01 (Specific Facilities & Equipment):** Bed capacity, ICU/NICU availability, Operation Theatre specifications, diagnostic lab/X-ray/scan availability, in-house pharmacy, ambulance service details.
- **CON-01 (Additional Contact Channels):** Official hospital email address, secondary landline/emergency number, official social media handles.
- **TRU-01 (Trust Signals & Content):** Genuine verified patient testimonials (`testimonials: []` currently empty/hidden), official certifications/registrations/accreditations, formal hospital mission/vision sign-off text (currently drafted as clean, neutral, non-promissory patient-care copy for client review).
