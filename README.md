# Aarti Pandey | Business Support — Responsive Landing Page

High-fidelity, mobile-first single-page React, HTML5, and CSS3 landing page built for **Aarti Pandey | Business Support** based on the supplied desktop (`1440px`) and mobile (`390px`) design references, brand guidelines, and client-side registration specifications.

## Live Deployment
- **Live Preview URL (Netlify):** https://magnificent-druid-2daf67.netlify.app

## Tech Stack & Dependencies
- **Runtime Dependencies:**
  - `react` (`18.3.1`)
  - `react-dom` (`18.3.1`)
- **Development & Build Dependencies:**
  - `vite` (`6.4.1`)
  - `@vitejs/plugin-react` (`4.7.0`)
- **Styling & Markup:** Semantic HTML5 and mobile-first CSS3 using relative units (`rem`, `em`, `%`) with responsive layouts across `320px`, `390px`, `768px`, `1024px`, and `1440px`.

## Project Structure
- `index.html` — Root HTML5 document with viewport metadata and page title.
- `package.json` — Project metadata, scripts (`dev`, `build`, `preview`), and dependencies.
- `vite.config.js` — Vite configuration with the official React plugin.
- `public/assets/` — Supplied static brand assets (`logo.svg`, `planning.svg`).
- `src/main.jsx` — React DOM entry point mounting `<App />` and importing `styles.css`.
- `src/App.jsx` — Main semantic page layout with skip link, `<Header />`, `<main>`, and `<Footer />`.
- `src/styles.css` — Mobile-first stylesheet with brand tokens, accessible focus styles, and CSS3 media queries (`390px`, `768px`, `1024px`).
- `src/components/Header.jsx` — Sticky semantic `<header>` and `<nav>` with accessible mobile menu (`aria-expanded`, Escape key, and outside-click close).
- `src/components/Hero.jsx` — Two-column responsive hero section with CTA and planning illustration.
- `src/components/Services.jsx` — Responsive 3-card service grid (`Business planning`, `Process review`, `Growth readiness`).
- `src/components/RegistrationForm.jsx` — Controlled React registration form with inline validation, focus management, and local-only `role="status"` confirmation.
- `src/components/Footer.jsx` — Semantic `<footer>` with brand bar.

## Setup & Local Development Instructions
1. **Prerequisites:** Install Node.js (v18+ recommended) and npm.
2. **Clone the repository:** Run `git clone https://github.com/SreeRam2526/aarti-pandey-landing-page.git` and move into the folder with `cd aarti-pandey-landing-page`.
3. **Install dependencies:** Run `npm install`.
4. **Start local development server:** Run `npm run dev` and open the local Vite URL shown in the terminal.
5. **Build and preview production bundle:** Run `npm run build` followed by `npm run preview`.
6. **Deploy:** Upload the generated `dist/` folder to Netlify, or connect the GitHub repository to Netlify/Vercel with build command `npm run build` and publish directory `dist`.

## Performance Test Results (T10 — Production Cold Load)
- **Test Date:** 2026-12-07
- **Browser & OS:** Google Chrome `158.0.8127.108` (Official Build, 64-bit) on Windows 11 Version 26H2
- **Tested URL:** `http://localhost:4173` (Production build via `npm run build` and `npm run preview`)
- **Cache Setting:** `Disable cache` checked in Chrome DevTools Network panel
- **Network Throttling:** `No throttling`
- **Production Bundle Footprint:** 6 requests, 54.3 kB transferred, 162 kB resources, 0 console errors

| Cold-Load Run | Network `Load` Time (ms) | Network `Load` Time (s) |
| :--- | :--- | :--- |
| Run 1 | 106 ms | 0.106 s |
| Run 2 | 232 ms | 0.232 s |
| Run 3 | 100 ms | 0.100 s |

- **Sorted Load Times:** `0.100 s`, **`0.106 s`**, `0.232 s`
- **Median Load Time:** **`0.106 seconds`** (Target: `< 2.0 seconds` — **Pass**)

## Functional, Responsive & Accessibility Verification (T01–T09)

| Test ID | Scope / Scenario | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| T01 | `320px` viewport | No horizontal scrolling; navigation, cards, and form readable and usable | Verified in Chrome DevTools at `320px`; zero horizontal overflow and clean stacked layout | Pass |
| T02 | `768px` viewport | No overlaps; all content and buttons usable | Verified at `768px`; desktop navigation bar, 3-column services grid, and 2-column form render cleanly | Pass |
| T03 | `1024px` viewport | Wide layout with no overflow matching desktop structure | Verified at `1024px`; proportions, typography, and spacing match desktop design | Pass |
| T04 | `390px` & `1440px` visual check | Matches supplied mobile and desktop reference layouts | Confirmed visual alignment for Header, Hero, Services, Registration Form, and Footer | Pass |
| T05 | Empty form submission | Inline errors displayed for required fields; no confirmation shown | Blocked submission and displayed field-level errors without status confirmation | Pass |
| T06 | Invalid email & unchecked consent (`Asha Test`) | Rejects invalid email; rejects unchecked local-only acknowledgment | Displayed specific inline error messages and moved focus to the first invalid control | Pass |
| T07 | Valid test submission (`Asha Test`, `asha@example.com`, `Business planning`, checked) | Local confirmation announced in status region; zero network/storage activity | Displayed `"Interest registered locally. No information has been sent."` in `role="status"` live region with zero network requests or storage writes | Pass |
| T08 | Keyboard navigation, focus & anchors | Visible focus rings, keyboard-accessible menu (`aria-expanded`), working section anchors, clean console | Verified Tab/Enter/Escape flows, anchor scrolling (`#services`, `#registration`), and 0 console errors | Pass |
| T09 | Semantic HTML5 & CSS audit | Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`, proper heading hierarchy, labels, alt text | Inspected rendered DOM and CSS in Chrome DevTools; all landmarks, labels, and alt attributes verified | Pass |

## Limitations & Notes
- **Local-only registration form:** Per project specification, no backend API call, third-party form service, or browser persistent storage (`localStorage`/`sessionStorage`) is used.
- **Testing environment:** Browser testing and T10 cold-load measurements were recorded on Windows 11 using desktop Google Chrome (`158.0.8127.108`) with DevTools viewport emulation. Separate testing on Safari, Firefox, and physical mobile devices was not performed on this environment.