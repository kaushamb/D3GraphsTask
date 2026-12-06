# React + D3 Data Visualization Dashboard

A responsive analytics dashboard built with React 19, TypeScript, Vite, Tailwind CSS and D3.js v7.

**Live demo:** https://kaushambd3graphstask.netlify.app/

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![D3.js](https://img.shields.io/badge/D3.js-v7-F9A03C?logo=d3dotjs&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

## Charts

| Chart | Shows |
| --- | --- |
| Line chart | Monthly revenue |
| Donut chart | Share of website traffic sources |
| Bar chart | Units sold by product category |
| Scatter plot | Campaign performance |
| Tidy tree | Company hierarchy, with expandable and collapsible branches |

## Implementation

- Canonical JSON datasets are separated in `src/data/datasets.ts`.
- Each chart is an independent, reusable React component in `src/components/`.
- D3 owns the contents of each SVG; React owns component structure and DOM refs.
- `useElementSize` uses `ResizeObserver` so charts respond to the available container width.
- Chart marks support hover and keyboard-focus tooltips.
- The tidy tree preserves the source hierarchy and uses a collapse set for expandable branches.
- Tailwind CSS provides the responsive layout and consistent styling.

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Strict TypeScript check and production build (output in `dist/`) |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build |

---

Built by [Kaushamb Tiwari](https://github.com/kaushamb) · [LinkedIn](https://www.linkedin.com/in/kaushamb-tiwari-167004129/)
