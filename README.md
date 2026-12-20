# Léo Garcia Canelo — Portfolio

[![CI](https://github.com/MaitreGarcia/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MaitreGarcia/portfolio/actions/workflows/ci.yml)
![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6e9f18?logo=vitest&logoColor=white)

Interactive bilingual (**French / English**) portfolio and resume website for **Léo Garcia Canelo**, Lead Developer at Dassault Systèmes.

## Features

- **Bilingual Localization (`vue-i18n`)**: Full French & English support with automatic browser language detection, `localStorage` persistence, and live switching from the sticky navigation bar.
- **Locale-Aware PDF Resumes**: One-click download of the matching [French](public/CV_Leo_Garcia_Canelo_fr.pdf) or [English](public/CV_Leo_Garcia_Canelo_en.pdf) CV PDF.
- **Structured Portfolio Sections**: About me, vertical career timeline with tech stack tags, project showcase cards, categorized skills with proficiency badges, education, and contact footer.
- **Centralized Design System**: Semantic color tokens managed in a single Tailwind CSS v4 theme file (`src/assets/theme.css`).
- **Automated Quality & CI**: Unit tests (`Vitest` + `@vue/test-utils`), E2E smoke tests (`Cypress`), strict linting (`ESLint 10` flat config), and `vue-tsc` type-checking run automatically via GitHub Actions.

## Tech Stack

| Category | Tools |
| --- | --- |
| Framework | Vue 3, Vue Router, Pinia, vue-i18n |
| Language & Build | TypeScript, Vite 8, vue-tsc |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), Heroicons |
| Testing & Quality | Vitest, Vue Test Utils, Cypress, ESLint 10 |
| CI & Analytics | GitHub Actions, Vercel Analytics |

## Project Structure

```text
├── .github/workflows/ci.yml   # GitHub Actions CI pipeline
├── cypress/e2e/               # End-to-end smoke tests
├── public/                    # Static assets & FR/EN CV PDFs
└── src/
    ├── assets/                # CSS theme, FR/EN JSON data & NLS files
    ├── components/            # Reusable UI & section components (+ __tests__)
    ├── i18n/                  # vue-i18n setup & locale helpers (+ __tests__)
    ├── models/                # TypeScript domain types
    ├── router/                # Vue Router configuration (+ __tests__)
    ├── stores/                # Locale-aware Pinia stores (+ __tests__)
    └── views/                 # Page views (+ __tests__)
```

## Getting Started

### Prerequisites

- **Node.js** `>= 22.22` (CI uses Node 24)
- **Yarn** `1.22`

### Install Dependencies

```sh
yarn install --frozen-lockfile
```

### Available Scripts

```sh
# Start development server with hot-reload
yarn dev

# Run unit tests (watch mode)
yarn test:unit

# Run unit tests once (CI mode)
yarn test:unit --run

# Run ESLint
yarn eslint .

# Type-check with vue-tsc
yarn type-check

# Type-check and build for production
yarn build

# Run Cypress E2E tests against production preview
yarn test:e2e
```

## Contact

- **LinkedIn**: [linkedin.com/in/léo-garcia-canelo](https://www.linkedin.com/in/l%C3%A9o-garcia-canelo)
- **GitHub**: [github.com/MaitreGarcia](https://github.com/MaitreGarcia)
- **Email**: [garciacanelo.leo14@gmail.com](mailto:garciacanelo.leo14@gmail.com)
