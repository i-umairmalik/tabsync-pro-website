# TabSync Landing — Skills & Features

## Feature Development Skills

### 1. Hero Section (`src/components/sections/Hero.tsx`)

**Purpose**: Main landing hero with headline, subheadline, and CTA buttons

**Key Components**:
- Headline text with brand colors
- Call-to-action buttons (primary/secondary)
- Background gradient or decorative elements
- Optional video/image background

**How to Modify**:
```tsx
// Update headline
<h1 className="text-5xl md:text-6xl font-bold">Your Headline</h1>

// Update CTA buttons
<button className="...">Get Started</button>
<button className="...">Learn More</button>

// Add animations with Framer Motion
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
```

**Animation Pattern**:
```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
```

---

### 2. Navbar (`src/components/sections/Navbar.tsx`)

**Purpose**: Top navigation with logo, menu, and mobile menu toggle

**Key Features**:
- Logo/brand name
- Navigation links (Home, Features, Pricing, Docs, etc.)
- Mobile hamburger menu
- Sticky or scrollable positioning
- Dark mode support

**How to Add Links**:
```tsx
const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#docs' },
];

{navItems.map(item => (
  <a key={item.href} href={item.href}>{item.label}</a>
))}
```

**Mobile Detection**:
```tsx
import { useMobile } from '@/hooks/use-mobile';
const isMobile = useMobile();
```

---

### 3. Features Section (`src/components/sections/Features.tsx`)

**Purpose**: Showcase key product features with icons and descriptions

**Structure**:
- Grid layout (2-3 columns on desktop, 1 on mobile)
- Feature cards with icon, title, and description
- Optional animation on scroll (staggered)

**Feature Card Pattern**:
```tsx
<div className="bg-gray-800 rounded-lg p-6 space-y-3">
  <Icon className="w-8 h-8 text-blue-500" />
  <h3 className="text-lg font-semibold">Feature Name</h3>
  <p className="text-gray-400">Feature description</p>
</div>
```

**Grid Layout**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map(feature => <FeatureCard key={feature.id} {...feature} />)}
</div>
```

---

### 4. How It Works (`src/components/sections/HowItWorks.tsx`)

**Purpose**: Step-by-step explanation of using TabSync

**Pattern**:
- Numbered steps (1, 2, 3, etc.)
- Icon/image for each step
- Description text
- Optional connecting lines between steps

**Step Card**:
```tsx
<div className="flex gap-4">
  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
    1
  </div>
  <div>
    <h3 className="font-semibold">Step Title</h3>
    <p className="text-gray-400">Step description</p>
  </div>
</div>
```

---

### 5. Pricing Section (`src/components/sections/Pricing.tsx`)

**Purpose**: Display pricing tiers and plans

**Components**:
- Price cards with plan name, price, and features list
- Toggle between monthly/annual pricing
- Highlight recommended plan (badge or styling)
- CTA buttons per plan

**Pricing Card**:
```tsx
<div className={`p-6 rounded-lg border ${isHighlighted ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
  <h3 className="text-xl font-bold">{plan.name}</h3>
  <p className="text-3xl font-bold mt-2">${plan.price}/mo</p>
  <ul className="mt-4 space-y-2">
    {plan.features.map(f => <li key={f}>✓ {f}</li>)}
  </ul>
  <button className="w-full mt-6 bg-blue-600 text-white rounded-lg py-2">Get Started</button>
</div>
```

**Toggle Monthly/Annual**:
```tsx
const [isAnnual, setIsAnnual] = useState(false);
const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
```

---

### 6. Testimonials (`src/components/sections/Testimonials.tsx`)

**Purpose**: Display user testimonials and social proof

**Pattern**:
- Testimonial cards with avatar, quote, and author name
- Carousel or grid layout
- Star rating (optional)
- Company logo (optional)

**Testimonial Card**:
```tsx
<div className="bg-gray-800 rounded-lg p-6">
  <div className="flex items-center gap-3 mb-4">
    <img src={avatar} alt={author} className="w-10 h-10 rounded-full" />
    <div>
      <p className="font-semibold">{author}</p>
      <p className="text-sm text-gray-400">{title}</p>
    </div>
  </div>
  <p className="text-gray-300 italic">"{quote}"</p>
</div>
```

---

### 7. Pricing (`src/components/sections/Pricing.tsx`)

**Purpose**: Display pricing tiers, plans, and feature comparisons

**See Feature #5 for details**

---

### 8. Stats Bar (`src/components/sections/StatsBar.tsx`)

**Purpose**: Show key metrics (users, downloads, satisfaction rate, etc.)

**Pattern**:
- Horizontal layout with stats side-by-side
- Number, label, and optional icon
- Often placed near hero section

**Stat Card**:
```tsx
<div className="text-center">
  <p className="text-3xl md:text-4xl font-bold text-blue-500">10K+</p>
  <p className="text-gray-400">Active Users</p>
</div>
```

**Container**:
```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
  {stats.map(stat => <StatCard key={stat.id} {...stat} />)}
</div>
```

---

### 9. Developer Community (`src/components/sections/DeveloperCommunity.tsx`)

**Purpose**: Highlight developer resources, API, documentation

**Elements**:
- Call-to-action for developers
- Links to API docs, GitHub, Discord
- Community badges or stats
- Code snippet examples

**Pattern**:
```tsx
<div className="space-y-6">
  <h2 className="text-4xl font-bold">Join Our Developer Community</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <a href="/api-docs" className="bg-blue-600 p-4 rounded-lg">API Documentation</a>
    <a href="/github" className="bg-gray-700 p-4 rounded-lg">GitHub Repo</a>
    <a href="/discord" className="bg-purple-600 p-4 rounded-lg">Discord Server</a>
  </div>
</div>
```

---

### 10. FAQ Section (`src/components/sections/FAQ.tsx`)

**Purpose**: Answer common customer questions

**Pattern**:
- Accordion or collapsible Q&A
- Expandable/collapsible on click
- Icon indicates expanded state

**FAQ Item**:
```tsx
const [open, setOpen] = useState(false);

<div className="bg-gray-800 rounded-lg p-4">
  <button
    onClick={() => setOpen(!open)}
    className="w-full flex justify-between items-center"
  >
    <span className="font-semibold">{question}</span>
    <span>{open ? '−' : '+'}</span>
  </button>
  {open && <p className="mt-3 text-gray-400">{answer}</p>}
</div>
```

---

### 11. CTA Banner (`src/components/sections/CTABanner.tsx`)

**Purpose**: Final call-to-action before footer

**Pattern**:
- Bold headline
- Subheading (optional)
- Single or dual CTA buttons
- Background color/gradient

**Banner**:
```tsx
<div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-center">
  <h2 className="text-4xl font-bold text-white mb-3">Ready to Get Started?</h2>
  <p className="text-lg text-blue-100 mb-6">Start managing tabs like never before</p>
  <div className="flex gap-4 justify-center">
    <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold">Get Started Free</button>
    <button className="border-2 border-white text-white px-6 py-2 rounded-lg">Learn More</button>
  </div>
</div>
```

---

### 12. Footer (`src/components/sections/Footer.tsx`)

**Purpose**: Links, copyright, social media, and legal info

**Sections**:
- Company info
- Product links
- Resources/docs
- Legal (Privacy, Terms)
- Social media links
- Copyright

**Footer Layout**:
```tsx
<footer className="bg-gray-900 border-t border-gray-800 py-12">
  <div className="max-w-6xl mx-auto">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
      <div>
        <h3 className="font-semibold mb-3">Product</h3>
        <ul className="space-y-2 text-gray-400">
          <li><a href="/features">Features</a></li>
          <li><a href="/pricing">Pricing</a></li>
        </ul>
      </div>
      {/* More sections */}
    </div>
    <div className="border-t border-gray-800 pt-8 flex justify-between items-center">
      <p className="text-gray-500">© 2024 TabSync. All rights reserved.</p>
      <div className="flex gap-4">{/* Social icons */}</div>
    </div>
  </div>
</footer>
```

---

## How to Add a New Feature

### Step 1: Plan the Component
- Define the purpose and content
- Sketch the layout (desktop & mobile)
- Determine interactions/animations
- Choose a section number/placement

### Step 2: Create the Component
```bash
# Create new component file
touch src/components/sections/NewFeature.tsx
```

```tsx
// src/components/sections/NewFeature.tsx
import { Section } from '@/components/Section';
import { motion } from 'framer-motion';
import { colors, spacing } from '@/design-system';

export function NewFeature() {
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="space-y-6"
      >
        <h2 className="text-4xl font-bold">Feature Title</h2>
        <p className="text-lg text-gray-400">Feature description</p>
      </motion.div>
    </Section>
  );
}
```

### Step 3: Add to Landing Page
```tsx
// src/pages/LandingPage.tsx
import { NewFeature } from "@/components/sections/NewFeature";

export default function LandingPage() {
  return (
    <div className="...">
      {/* ... */}
      <NewFeature />
      {/* ... */}
    </div>
  );
}
```

### Step 4: Style & Animate
- Use Tailwind utilities for styling
- Use design tokens for consistency
- Add Framer Motion animations for interactivity
- Test on mobile and desktop

### Step 5: Type Check & Test
```bash
yarn typecheck
yarn dev
# Test in browser at http://localhost:5173
```

---

## Design System Reference

### Colors
```tsx
import { colors } from '@/design-system';
colors.background.primary    // Main background
colors.text.primary          // Main text
colors.text.secondary        // Secondary text
colors.accent.blue           // Primary accent
colors.accent.purple         // Secondary accent
```

### Spacing
```tsx
import { spacing } from '@/design-system';
spacing.xs, spacing.sm, spacing.md, spacing.lg, spacing.xl
```

### Typography
```tsx
import { typography } from '@/design-system';
typography.sizes.sm, typography.sizes.base, typography.sizes.lg, typography.sizes.2xl
```

### Animations
Pre-configured animation variants are available in `src/lib/animations.ts`.

---

## Common Patterns

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### Section Wrapper
```tsx
import { Section } from '@/components/Section';

<Section>
  {/* Content is automatically centered and has consistent margins */}
</Section>
```

### Fade In on Scroll
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

### Mobile Conditional Rendering
```tsx
import { useMobile } from '@/hooks/use-mobile';

const isMobile = useMobile();
{isMobile ? <MobileComponent /> : <DesktopComponent />}
```

---

## Testing & QA Checklist

When adding a new feature:
- [ ] Component renders without errors
- [ ] Responsive on mobile, tablet, desktop
- [ ] Animations are smooth (no jank)
- [ ] Colors match design tokens
- [ ] Typography is consistent
- [ ] Links/buttons are clickable
- [ ] Accessibility: semantic HTML, ARIA labels
- [ ] TypeScript: no type errors
- [ ] Performance: no console warnings

---

## Quick Reference

| Task | Location | Command |
|------|----------|---------|
| Start dev server | Project root | `yarn dev` |
| Build for production | Project root | `yarn build` |
| Type check | Project root | `yarn typecheck` |
| Add new section | `src/components/sections/` | Create `.tsx` file |
| Update colors | `src/design-system/tokens/colors.ts` | Edit file |
| Add animation | `src/lib/animations.ts` | Add variant |
| Update fonts | `src/design-system/tokens/typography.ts` | Edit file |
