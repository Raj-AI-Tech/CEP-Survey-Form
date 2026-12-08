<div align="center">

# LocalTech

### *Discover. Support. Grow.*

**Public Awareness & Usage of Websites for Local Small Businesses**  
*Semester 4 · Community Engagement Project (CEP)*

[![React](https://img.shields.io/badge/React-19-292528?style=flat-square&logo=react&logoColor=F1C1B2)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-292528?style=flat-square&logo=typescript&logoColor=F1C1B2)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-292528?style=flat-square&logo=vite&logoColor=F1C1B2)](https://vite.dev/)
[![Google Forms](https://img.shields.io/badge/Backend-Google%20Forms%20Verified-DE9185?style=flat-square)](https://docs.google.com/forms/)
[![Anonymous](https://img.shields.io/badge/Survey-100%25%20Anonymous-E7DFF0?style=flat-square&labelColor=292528)](#privacy--academic-use)

</div>

---

**LocalTech** is a modern, mobile-first public survey web application built for a Semester 4 Community Engagement Project. Instead of sending participants to a standard form link, it provides an editorial, distraction-free one-question-at-a-time experience while silently validating and submitting responses to Google Forms through a server-side verification endpoint.

---

## Visual Preview

### Desktop Landing Experience
<p align="center">
  <img src="docs/screenshots/landing-desktop.png" alt="LocalTech desktop landing page showing Discover. Support. Grow. and the Your Opinion Matters featured survey card" width="100%" />
</p>

### Interactive Questionnaire & Mobile View
<table>
  <tr>
    <td width="50%" valign="top">
      <p align="center"><strong>Focused Single-Choice Question</strong></p>
      <img src="docs/screenshots/survey-question.png" alt="LocalTech Question 01 of 15 single-choice card" width="100%" />
    </td>
    <td width="50%" valign="top">
      <p align="center"><strong>Multi-Select Question (Q8 &amp; Q12)</strong></p>
      <img src="docs/screenshots/survey-multiselect.png" alt="LocalTech Question 08 of 15 multi-select answer cards" width="100%" />
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <p><strong>Mobile-First Responsive Layout (390px)</strong></p>
      <img src="docs/screenshots/landing-mobile.png" alt="LocalTech mobile landing layout at 390px width" width="320" />
    </td>
  </tr>
</table>

---

## Key Highlights

- **Editorial Pastel & Liquid-Glass Aesthetic** — Layered peach, blush rose, lavender, and warm ivory gradients with custom liquid-glass artwork and subtle grain texture.
- **One Question at a Time** — Focused 15-question flow with animated progress tracking, smooth directional View Transitions, and persistent backward/forward navigation (`sessionStorage` draft protection).
- **Accessible & Keyboard-Friendly** — Semantic `<fieldset>` / `<legend>` radio and checkbox controls, `1`–`6` numeric quick-select shortcuts, `Tab` + `Enter` navigation, and full `prefers-reduced-motion` support.
- **Mobile-First Experience** — Touch-friendly answer cards, compact header, zero horizontal overflow, and sticky bottom navigation on smartphones.
- **Verified Google Forms Integration** — Never relies on unreadable `mode: "no-cors"` browser requests or displays a fake success screen.

---

## How Verified Submission Works

```
Visitor (Browser)                  /api/submit (Node / Vite)              Google Forms
─────────────────                  ─────────────────────────              ────────────
1. Answers all 15 questions
2. Builds FormData payload  ───▶  3. Validates all 15 entry IDs
   (repeated keys for Q8/Q12)        & exact option strings
                                  4. POSTs URLSearchParams       ───▶  5. Records response
                                  6. Inspects real HTTP status   ◀───     & returns 200 HTML
7. Shows "Thank You" screen ◀───     (200 + confirmation check)
   ONLY after verification
```

---

## Getting Started

### Prerequisites
- **Node.js 20+** and **npm**

### Local Development

```bash
git clone https://github.com/Raj-AI-Tech/CEP-Survey-Form.git
cd CEP-Survey-Form
npm install
npm run dev
```

Open `http://localhost:5173` — the Vite middleware automatically serves `/api/submit` locally.

### Production Build & Server

```bash
npm run build
npm start
```

Starts the zero-dependency Node server (`server/index.mjs`) at `http://localhost:3000`, serving the compiled `dist/` bundle alongside `/api/submit` and `/api/health`.

### Serverless Deployment (Vercel)

An API handler is included at [`api/submit.mjs`](api/submit.mjs) so the project deploys directly to Vercel with zero extra configuration.

---

## Google Forms Configuration Note

All 15 questions, exact option labels, and `entry.*` field IDs are centralized in [`src/data/surveySchema.json`](src/data/surveySchema.json).

- **Questions 8 (`entry.73306370`) & 12 (`entry.1521718123`)** support selecting multiple answers in the UI and submit repeated fields for the same entry ID.
- Ensure Questions 8 and 12 are set to **Checkboxes** (rather than single-select **Multiple choice**) in your Google Form editor so Google Forms accepts multi-option submissions with HTTP `200`.

---

## Privacy & Academic Use

- No Google sign-in is required.
- No names, emails, or personal contact details are collected.
- All responses are anonymous and used strictly for **Semester 4 Community Engagement Project** academic research.

---

## Project Structure

```text
CEP-Survey-Form/
├── api/
│   └── submit.mjs                  # Vercel serverless verification endpoint
├── docs/
│   └── screenshots/                # Desktop, mobile & survey screenshots
├── server/
│   ├── index.mjs                   # Production static + /api/submit Node server
│   └── submitCore.mjs              # Shared schema validation & Google Forms verifier
├── src/
│   ├── assets/                     # Bespoke liquid-glass & pastel artworks
│   ├── components/
│   │   ├── AmbientBackdrop.tsx     # Holographic radial washes & SVG ribbons
│   │   ├── BrandMark.tsx           # Custom pearlescent LocalTech orb mark
│   │   ├── CompletionView.tsx      # Verified submission confirmation screen
│   │   ├── OverviewView.tsx        # Simplified landing hero & featured card
│   │   ├── SidebarNav.tsx          # Minimal header navigation
│   │   └── SurveyView.tsx          # 15-question interactive card interface
│   ├── data/
│   │   ├── surveyQuestions.ts      # Typed schema helpers & answer validators
│   │   └── surveySchema.json       # Single source of truth for all 15 questions
│   ├── services/
│   │   └── googleFormSubmit.ts     # FormData builder & /api/submit client
│   └── styles/
│       ├── tokens.css              # Design system color, shadow & motion tokens
│       └── global.css              # Layout, glassmorphism & responsive styles
├── index.html
├── package.json
└── vite.config.mjs                 # Vite config with /api/submit dev middleware
```
