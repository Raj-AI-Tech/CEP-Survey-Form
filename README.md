# LocalTech — Community Engagement Project (Semester 4) Survey

**Project:** Public Awareness & Usage of Websites for Local Small Businesses

A modern glassmorphic public survey web application built with React, TypeScript, and Vite, paired with a server-side Google Forms verification endpoint (`/api/submit`) that validates all 15 required answers and confirms real HTTP acceptance by Google Forms before displaying the completion screen.

## Running Locally

```bash
npm install
npm run dev
```

Or build and serve the full production bundle with the Node verification server:

```bash
npm run build
npm start
```

The app runs on `http://localhost:3000` (or `http://localhost:5173` during `npm run dev`).

## Google Forms Backend Configuration Note

All 15 questions and exact `entry.*` IDs are centralized in `src/data/surveySchema.json` and mapped to:

`https://docs.google.com/forms/d/e/1FAIpQLScV1laVwyKP7nUp4gMeWOUeewR17mH8jt5yuCLAnywwa-8QbQ/formResponse`

### Important Note on Questions 8 & 12 (Multi-Select)

In the frontend, Questions 8 (`entry.73306370`) and 12 (`entry.1521718123`) allow selecting multiple options and submit repeated fields for the same entry ID via `FormData`.

If your live Google Form currently has Questions 8 and 12 set to **Multiple choice** (single-select radio buttons) instead of **Checkboxes** (multi-select), Google Forms will return HTTP `400` when more than one option is submitted for either question. Switch Questions 8 and 12 to **Checkboxes** in the Google Form editor (keeping the exact option text) to enable multi-select acceptance without changing any code.
