# TabSync Landing Page

A modern, animated marketing landing page for **TabSync** — a browser tab management solution. Built with React 19, Vite, Tailwind CSS 4, and Framer Motion.

---

## About the Project

TabSync Landing is a fully responsive, single-page marketing site designed to showcase the TabSync product. It includes all the sections a modern SaaS landing page needs:

| Section | Description |
|---|---|
| **Navbar** | Sticky navigation with mobile-friendly menu |
| **Hero** | Animated headline, CTA buttons, and product preview |
| **Stats Bar** | Key product metrics and social proof numbers |
| **Features** | Feature cards with icons and descriptions |
| **How It Works** | Step-by-step explainer of the product flow |
| **Pricing** | Tiered pricing cards with feature lists |
| **Testimonials** | User reviews and quotes |
| **Developer Community** | Community resources and open-source links |
| **FAQ** | Collapsible frequently asked questions |
| **CTA Banner** | Final conversion call-to-action |
| **Footer** | Links, legal, and brand info |

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework |
| [Vite](https://vitejs.dev/) | 8 | Build tool and dev server |
| [TypeScript](https://www.typescriptlang.org/) | — | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 12 | Animations and transitions |
| [Lucide React](https://lucide.dev/) | — | Icon library |
| [class-variance-authority](https://cva.style/) | — | Type-safe component variants |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | — | Conditional classname utilities |
| [Wouter](https://github.com/molefrog/wouter) | 3 | Lightweight client-side routing |

---

## Getting Started

### Prerequisites

- **Node.js** v18 or later
- **Yarn** (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd tabsync-landing

# Install dependencies
yarn install
```

### Running the Dev Server

```bash
yarn dev
```

The site will be available at [http://localhost:5173](http://localhost:5173).

The dev server is bound to `0.0.0.0`, so it is also accessible from other devices on the same network.

### Type Checking

```bash
yarn typecheck
```

### Production Build

```bash
yarn build
```

Built files are output to the `dist/` folder, optimized with code splitting and tree-shaking.

### Preview Production Build Locally

```bash
yarn preview
```

Serves the `dist/` folder locally so you can verify the production build before deploying.

---

## Project Structure

```
src/
├── components/
│   ├── sections/        # Page sections (Hero, Features, Pricing, etc.)
│   ├── Section.tsx      # Shared section wrapper (max-width, padding)
│   └── ui/              # shadcn/ui base components
├── pages/
│   └── LandingPage.tsx  # Composes all sections into the full page
├── design-system/
│   ├── tokens/          # Design tokens (colors, typography, spacing, shadows, radius)
│   ├── styles/          # Global CSS and animation keyframes
│   └── index.ts         # Barrel export for the design system
├── hooks/
│   └── use-mobile.tsx   # Mobile breakpoint detection hook
├── lib/
│   ├── utils.ts         # cn() helper (clsx + tailwind-merge)
│   └── animations.ts    # Reusable Framer Motion variants
├── App.tsx              # Root component with router
├── main.tsx             # App entry point
└── index.css            # Global styles and Tailwind imports
```

---

## Design System

Design tokens live in `src/design-system/tokens/` and cover colors, typography, spacing, shadows, and border radius. Import and use them directly:

```tsx
import { colors, typography } from '@/design-system';
```

All page sections use the `<Section>` wrapper component for consistent horizontal padding and max-width constraints.

---

## Adding a New Section

1. Create `src/components/sections/YourSection.tsx`
2. Wrap content in `<Section>` for consistent layout
3. Import and add it to `src/pages/LandingPage.tsx`

---

## Deployment

Run `yarn build` and deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, S3, etc.).
