# React + D3 Data Visualization Dashboard

A responsive dashboard built with React, TypeScript, Vite, Tailwind CSS, and D3.js v7.

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

check the deployed version on (`https://kaushambd3graphstask.netlify.app/`)

## Production build

```bash
npm run build
npm run preview
```

The optimized output is created in `dist/`.

## Implementation

- Canonical JSON datasets are separated in `src/data/datasets.ts`.
- Each chart is an independent reusable React component in `src/components/`.
- D3 owns the contents of each SVG; React owns component structure and DOM refs.
- `useElementSize` uses `ResizeObserver` so charts respond to available container width.
- Chart marks support hover and keyboard focus tooltips where required.
- The tidy tree preserves the source hierarchy and uses a collapse set for expandable branches.
- Tailwind CSS provides responsive layout and consistent application styling.

## Scripts

- `npm run dev` — start Vite development server
- `npm run build` — strict TypeScript check and production build
- `npm run lint` — run Oxlint
- `npm run preview` — preview the production build

## Deployed To - Live
(`https://kaushambd3graphstask.netlify.app/`)