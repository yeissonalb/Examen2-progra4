# labcibe-home

Public marketing home for **LabCIBE-UNA** (Laboratorio de I+D+i en Ciberseguridad, Universidad Nacional de Costa Rica). It presents the lab and includes a functional public fraud-reporting module.

The `/reportar-estafa` route sends fraud reports to the .NET API, and `/reportes` lists the persisted records from PostgreSQL/Supabase.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/postcss`) with `tailwindcss-animate`
- `react-router-dom`, `framer-motion`, `lucide-react`
- shadcn-style primitives (`Button`, `Card`) via `class-variance-authority` + `tailwind-merge`

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Environment

Copy `.env.example` to `.env` and adjust as needed:

| Variable           | Description                                                                                  | Default                                   |
| ------------------ | -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `VITE_REPORTS_URL` | URL the "Reportar fraude" CTAs redirect to.                                                  | `/reportar-estafa`                        |
| `VITE_API_URL`     | Public base URL of the .NET fraud report API.                                                | `https://localhost:7000`                  |

Example for local development:

```
VITE_REPORTS_URL=/reportar-estafa
VITE_API_URL=https://localhost:7000
```

In Netlify, configure `VITE_API_URL` with the public URL of the deployed backend.

## Scripts

| Script           | What it does                  |
| ---------------- | ----------------------------- |
| `npm run dev`    | Start Vite dev server         |
| `npm run build`  | Type-check and build for prod |
| `npm run preview`| Preview the production build  |
| `npm run lint`   | Run ESLint                    |

## Project structure

```
src/
  assets/                 Hero, lab, alerts images
  components/
    landing/              Header, Hero, AboutProject, AboutLab, HowItWorks,
                          Benefits, Alerts, FAQ, Contact, Footer
    ui/                   Button, Card (shadcn-style primitives)
  lib/
    config.ts             VITE_REPORTS_URL constant
    utils.ts              cn() class merger
  pages/
    Landing.tsx           Single-page composition of all landing sections
    ReportFraud.tsx       Public fraud report form
    ReportsList.tsx       List of reports from the API
    NotFound.tsx          404 fallback
  App.tsx                 RouterProvider mount
  router.tsx              Routes (/, /reportar-estafa, /reportes, *)
  services/
    fraudApi.ts           API client for GET/POST /api/fraud
  index.css               Tailwind v4 entry + theme tokens
public/
  Logo/                   UNA + social media icons
```
