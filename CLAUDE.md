# TabSync Landing — Development Guide

A modern React landing page for TabSync built with Vite, React 19, Tailwind CSS, and Framer Motion.

## Project Overview

**TabSync Landing** is a marketing landing page showcasing the TabSync tab management solution. The site features:
- Responsive hero section with animations
- Feature showcase with statistics
- How-it-works explainer
- Pricing tiers
- Testimonials & community section
- FAQ and CTA banners
- Mobile-optimized navigation

## Architecture

### Directory Structure

```
src/
├── components/
│   ├── sections/        # Page sections (Hero, Features, Pricing, etc.)
│   ├── Section.tsx      # Wrapper component for consistent styling
│   └── ui/              # shadcn/ui components
├── pages/
│   └── LandingPage.tsx  # Main landing page composition
├── design-system/
│   ├── tokens/          # Design tokens (colors, typography, spacing, etc.)
│   ├── styles/          # Global CSS and animations
│   └── index.ts         # Design system exports
├── hooks/
│   └── use-mobile.tsx   # Mobile detection hook
├── lib/
│   ├── utils.ts         # Utility functions (cn, classnames)
│   └── animations.ts    # Reusable animation configs
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

### Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4 + class-variance-authority
- **Animations**: Framer Motion
- **Routing**: Wouter (lightweight)
- **Icons**: Lucide React
- **Type Safety**: TypeScript

## Design System

### Tokens

Design tokens are defined in `src/design-system/tokens/`:

- **Colors** (`colors.ts`): Brand palette, neutrals, semantic colors
- **Typography** (`typography.ts`): Font families, sizes, weights
- **Spacing** (`spacing.ts`): Consistent spacing scale
- **Shadows** (`shadows.ts`): Elevation shadows
- **Radius** (`radius.ts`): Border radius values

Usage:
```tsx
import { colors, typography, spacing } from '@/design-system';

const bgColor = colors.background.primary;
const fontSize = typography.sizes.lg;
```

### Styling Approach

1. **Tailwind CSS**: Use utility classes for styling
2. **Design Tokens**: Reference tokens from design-system for consistency
3. **CSS Modules**: Optional for component-scoped styles
4. **Class Variance Authority**: For component variants

## How to Develop New Features

### Adding a New Landing Page Section

1. **Create the component** in `src/components/sections/`:

```tsx
// src/components/sections/NewSection.tsx
import { Section } from '@/components/Section';
import { motion } from 'framer-motion';

export function NewSection() {
  return (
    <Section>
      <div className="space-y-6">
        <h2 className="text-4xl font-bold">Your Section Title</h2>
        <p className="text-lg text-gray-400">Description goes here</p>
      </div>
    </Section>
  );
}
```

2. **Add to LandingPage** in `src/pages/LandingPage.tsx`:

```tsx
import { NewSection } from "@/components/sections/NewSection";

export default function LandingPage() {
  return (
    <div className="...">
      <Navbar />
      <Hero />
      {/* ... other sections ... */}
      <NewSection />  {/* Add your section */}
      <Footer />
    </div>
  );
}
```

3. **Use the Section wrapper** for consistent margins and max-width.

### Adding Interactive Animations

Framer Motion is pre-configured. Common patterns:

```tsx
import { motion } from 'framer-motion';

// Fade-in on scroll
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>
  Content
</motion.div>

// Stagger children
<motion.div variants={containerVariants}>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

See `src/lib/animations.ts` for pre-configured animation variants.

### Mobile Responsiveness

Use the `useMobile()` hook to detect mobile:

```tsx
import { useMobile } from '@/hooks/use-mobile';

export function Component() {
  const isMobile = useMobile();
  
  return (
    <div className={isMobile ? 'text-sm' : 'text-lg'}>
      Responsive content
    </div>
  );
}
```

Or use Tailwind breakpoints directly:
```tsx
<h1 className="text-xl md:text-2xl lg:text-4xl">Heading</h1>
```

### Adding UI Components

Use shadcn/ui components or create custom ones. Components should:
- Be reusable
- Use design tokens for colors/sizing
- Accept variant props via class-variance-authority
- Have clear prop interfaces

Example button variant:
```tsx
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva('...', {
  variants: {
    variant: {
      primary: 'bg-blue-600 text-white',
      secondary: 'bg-gray-200 text-gray-900',
    },
  },
});

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children }: ButtonProps) {
  return <button className={buttonVariants({ variant })}>{children}</button>;
}
```

## Development Workflow

### Local Development

```bash
# Install dependencies
yarn install

# Start dev server (runs on http://localhost:5173)
yarn dev

# Type check
yarn typecheck
```

### Building

```bash
# Production build
yarn build

# Preview build locally
yarn preview
```

### Best Practices

1. **Component Naming**: Use PascalCase (e.g., `HeroSection.tsx`)
2. **Export Convention**: Export components as named exports
3. **Styling**: Prefer Tailwind utilities; use tokens for consistency
4. **Mobile First**: Design for mobile, enhance for desktop
5. **Accessibility**: Use semantic HTML, ARIA labels where needed
6. **Type Safety**: Always provide TypeScript types
7. **Reusability**: Extract repeated patterns into custom hooks or components

### Code Organization

- Keep components focused and single-purpose
- Use the `src/lib/utils.ts` for shared utilities
- Store animations in `src/lib/animations.ts`
- Use design tokens from `src/design-system/tokens/`
- Keep styling in component files or use Tailwind utilities

## Common Tasks

### Update Brand Colors

Edit `src/design-system/tokens/colors.ts` and all components will update automatically.

### Add a New Page

1. Create `src/pages/NewPage.tsx`
2. Set up routing in `src/App.tsx` if needed
3. Follow the section-based composition pattern

### Modify Typography

Edit `src/design-system/tokens/typography.ts` and apply via Tailwind classes or token imports.

### Add Animations to Existing Sections

Import Framer Motion and wrap content with motion components. Use pre-defined variants from `src/lib/animations.ts`.

## Deployment

Built files are in `dist/` after running `yarn build`. The build is optimized for production with code splitting and tree-shaking enabled.

## Dependencies Overview

- **framer-motion**: Smooth animations and transitions
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library
- **wouter**: Lightweight routing (if multi-page in future)
- **clsx**: Classname utilities

All dependencies are up-to-date and production-ready.
