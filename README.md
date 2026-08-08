# Disney Clone

A small React + Vite project that reproduces a Disney+ style UI for browsing movies and studios. This repo is a frontend-focused demo using React, Vite, and Tailwind CSS with sample components and API utilities.

**Description**
- **Purpose:** A UI demo that displays sliders, movie cards, and production house sections similar to a streaming service landing page.
- **Main app:** The SPA mounts in `#root` and renders `App` which assembles `Header`, `Slider`, `ProductionHouse`, and `GenereMoviesList`.

**Quick Start**
Prerequisites: Node.js (16+) and npm.

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

The dev server (Vite) typically runs at `http://localhost:5173`.

**Usage & Entry Points**
- App entry: [index.html](index.html) loads `/src/main.jsx` which mounts the React tree.
- Root component: [src/App.jsx](src/App.jsx) composes the main layout and components.
- Main mount: [src/main.jsx](src/main.jsx)

**Scripts**
- `dev` — start Vite dev server
- `build` — create production build
- `preview` — locally preview production build
- `lint` — run ESLint across the project

These scripts are defined in [package.json](package.json).

**Key Files & Components**
- `src/components/Header.jsx` — site header and navigation
- `src/components/Slider.jsx` — carousel / hero slider
- `src/components/GenereMoviesList.jsx` — genre-based movie lists
- `src/components/MovieCard.jsx` — individual movie card UI
- `src/services/GlobalApi.jsx` — API helper(s) for fetching data
- `vite.config.js` — Vite configuration and plugins

**Tech Stack**
- React 19 (UI)
- Vite (dev server, bundling)
- Tailwind CSS (styling)
- Axios (HTTP requests)
- React Icons (icons)
- ESLint (linting)

**Notes & Tips**
- To tweak Tailwind or Vite behavior, edit `vite.config.js`.
- The project uses modern React (`createRoot`) and module imports — ensure Node and npm are up to date.
- If you plan to add data fetching, look at `src/services/GlobalApi.jsx` and the components that call it.

**Want help or changes?**
If you'd like me to add a CONTRIBUTING section, CI scripts, or deploy instructions, tell me which target (Netlify, Vercel, GitHub Pages) and I will add it.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
