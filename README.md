# 🍕 Boom Pizza Website

A modern, playful website for Boom Pizza - authentic Neapolitan-style wood-fired pizza in Bangalore.

## 🚀 Tech Stack

- **React 18** with TypeScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Design System** - Custom design tokens and components

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Add your font files to `/fonts`:
   - `crossfit-bold.woff2` (or .ttf/.otf)
   - `lunchbox-regular.woff2` (or .ttf/.otf)

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🎨 Design System

The design system is located in `/design-system` and includes:

- **`design-tokens.css`** - CSS custom properties (variables)
- **`design-system.js`** - JavaScript/TypeScript configuration
- **`DESIGN_GUIDELINES.md`** - Complete design documentation
- **`fonts.css`** - Font declarations
- **`react-components.tsx`** - Example React components

### Using Design Tokens

#### With Tailwind Classes

```tsx
// Colors
<div className="bg-primary-red text-white">Content</div>

// Typography
<h1 className="text-h1 font-heading uppercase">Heading</h1>
<p className="text-body text-base">Body text</p>

// Spacing
<div className="p-6 gap-4">Content</div>

// Border Radius (Organic)
<button className="rounded-organic-1">Click</button>
```

#### With CSS Variables

```tsx
<div style={{
  backgroundColor: 'var(--color-primary-red)',
  borderRadius: 'var(--radius-organic-1)',
  padding: 'var(--space-6)',
}}>
  Content
</div>
```

#### With JavaScript/TypeScript

```tsx
import { colors, typography, spacing } from '@/design-system/design-system.js'

const style = {
  backgroundColor: colors.primary.red,
  fontFamily: typography.fonts.body.family,
  padding: spacing.component.padding,
}
```

## 📁 Project Structure

```
boompizzabrandwebsite/
├── design-system/          # Design system files
│   ├── design-tokens.css   # CSS variables
│   ├── design-system.js    # JS/TS config
│   ├── fonts.css           # Font declarations
│   └── DESIGN_GUIDELINES.md # Full documentation
├── src/
│   ├── components/         # React components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Section.tsx
│   │   └── SectionDivider.tsx
│   ├── utils/              # Utility functions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Main stylesheet
├── fonts/                  # Font files (add here)
├── tailwind.config.js      # Tailwind configuration
└── package.json
```

## 🧩 Components

### Button

```tsx
import Button from '@/components/Button'

<Button variant="primary">Order Now</Button>
<Button variant="secondary">View Menu</Button>
<Button variant="inverted" size="lg">Large Button</Button>
```

### Card

```tsx
import Card from '@/components/Card'

<Card
  title="Margherita"
  description="Classic Italian pizza"
  image="/path/to/image.jpg"
  featured
/>
```

### Section

```tsx
import Section from '@/components/Section'
import SectionDivider from '@/components/SectionDivider'

<Section inverted>
  <div className="container-custom">
    <h2>Content</h2>
  </div>
  <SectionDivider color="white" position="bottom" />
</Section>
```

## 🎯 Key Design Principles

1. **Organic Shapes** - Buttons and cards use blob-like, dough-inspired shapes
2. **Large Border Radius** - Cards use 64-80px border radius for soft, warm feel
3. **Uppercase Headings** - All headings use Crossfit Bold in ALL CAPS
4. **Wavy Dividers** - Sections transition with organic, wavy SVG dividers
5. **Color Inversion** - Alternate between white and red backgrounds for rhythm

## 📝 Tailwind Utilities

Custom Tailwind utilities available:

- Colors: `bg-primary-red`, `text-primary-red`
- Typography: `font-heading`, `font-body`, `text-h1`, `text-h2`, etc.
- Spacing: `p-6`, `gap-4`, `py-section-y`, `px-section-x`
- Border Radius: `rounded-organic-1`, `rounded-organic-2`, `rounded-card`, `rounded-card-lg`
- Shadows: `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-glow`

## 🔧 Development

- **Dev Server**: `npm run dev` - Runs on http://localhost:5173
- **Build**: `npm run build` - Creates production build in `/dist`
- **Preview**: `npm run preview` - Preview production build
- **Lint**: `npm run lint` - Run ESLint

## 📚 Resources

- [Design Guidelines](./design-system/DESIGN_GUIDELINES.md) - Complete design documentation
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - Tailwind documentation
- [React Docs](https://react.dev) - React documentation

## 🎨 Design System Files

All design system files are compatible with:
- ✅ React/TypeScript
- ✅ Tailwind CSS
- ✅ CSS Variables
- ✅ JavaScript/TypeScript imports

The design system is the single source of truth for all design decisions.

