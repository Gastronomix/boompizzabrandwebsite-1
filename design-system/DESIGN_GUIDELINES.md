# 🍕 Boom Pizza Design System

> **Complete Design Guidelines & Component Specifications**

This document serves as the comprehensive reference for all design decisions in the Boom Pizza website. Refer to this document for every component, layout, and styling decision.

---

## Table of Contents

1. [Brand Overview](#brand-overview)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing System](#spacing-system)
5. [Component Guidelines](#component-guidelines)
   - [Buttons](#buttons)
   - [Cards & Containers](#cards--containers)
   - [Layout Composition](#layout-composition)
   - [Section Transitions](#section-transitions)
   - [Scroll Animations](#scroll-animations)
6. [Implementation Files](#implementation-files)
7. [Quick Reference](#quick-reference)

---

## Brand Overview

### About Boom Pizza

**Boom Pizza** is a Neapolitan-style wood-fired pizza brand in Bangalore that blends authentic Italian techniques with Indian flavors.

| Attribute | Description |
|-----------|-------------|
| **Style** | Neapolitan wood-fired pizza |
| **Location** | Bangalore, India |
| **Personality** | Playful, youthful, Gen-Z focused |
| **Tone** | Local Bangalore slang, friendly, energetic |
| **Aesthetic** | Organic, hand-crafted, dough-like, warm |

### Brand Story

> Boom Pizza serves authentic Neapolitan-style wood-fired pizzas with a light, airy, perfectly blistered crust. Every pizza is made using traditional Italian techniques with quality ingredients, from classic Margherita to signature specials like Chicken Gongura. Calzones and garlic breads maintain the same commitment to quality. Every order includes complimentary dips—a unique touch that sets Boom Pizza apart.

---

## Color System

### Primary Palette

| Color Name | Hex Code | Preview | Usage |
|------------|----------|---------|-------|
| **Primary Red** | `#E52413` | 🔴 | Primary brand color, CTAs, highlights |
| **White** | `#FFFFFF` | ⬜ | Primary backgrounds, inverted text |
| **Black** | `#000000` | ⬛ | Primary text, high contrast elements |

### Color Usage Guidelines

```
┌─────────────────────────────────────────────────────────────────┐
│  DEFAULT SECTIONS                                               │
│  ─────────────────                                              │
│  Background: White (#FFFFFF)                                    │
│  Text: Black (#000000)                                          │
│  Highlights/Graphics: Primary Red (#E52413)                     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  INVERTED SECTIONS (for emphasis)                               │
│  ─────────────────                                              │
│  Background: Primary Red (#E52413)                              │
│  Text: White (#FFFFFF)                                          │
│  Highlights: White (#FFFFFF)                                    │
│  Use sparingly for visual rhythm                                │
└─────────────────────────────────────────────────────────────────┘
```

### Color Strategy

- Website uses primarily **red-and-white scheme**
- Most sections: **white backgrounds** with red highlights
- Selected sections: **invert to red backgrounds** for contrast
- Use inversions **strategically** to create emphasis without overwhelming

---

## Typography

### Font Families

#### Headings: Crossfit Bold

| Property | Value |
|----------|-------|
| **Font Family** | `'Crossfit Bold', 'Impact', sans-serif` |
| **Style** | **ALL CAPS (UPPERCASE)** |
| **Weight** | Bold (700) |
| **Usage** | Section titles, hero text, main headings |

#### Body: Lunchbox

| Property | Value |
|----------|-------|
| **Font Family** | `'Lunchbox', 'Comic Sans MS', cursive, sans-serif` |
| **Weight** | Regular (400) |
| **Usage** | Paragraphs, descriptions, button text, all content |

### Font Size Scale

```
HEADINGS (Fluid/Responsive):
─────────────────────────────
Hero:  clamp(3rem, 8vw, 6rem)      // 48px → 96px
H1:    clamp(2.5rem, 6vw, 4.5rem)  // 40px → 72px
H2:    clamp(2rem, 5vw, 3.5rem)    // 32px → 56px
H3:    clamp(1.5rem, 4vw, 2.5rem)  // 24px → 40px
H4:    clamp(1.25rem, 3vw, 1.75rem) // 20px → 28px
H5:    clamp(1rem, 2.5vw, 1.25rem) // 16px → 20px

BODY TEXT (Fixed):
─────────────────────────────
XL:    1.5rem    (24px)
LG:    1.25rem   (20px)
Base:  1rem      (16px)
SM:    0.875rem  (14px)
XS:    0.75rem   (12px)
```

### Typography Rules

- ✅ Headings are **ALWAYS UPPERCASE**
- ✅ Use `letter-spacing: 0.05em` for headings
- ✅ Line height: `1.1` for headings, `1.5` for body
- ❌ Never use lowercase for main headings
- ❌ Don't mix fonts within the same text block

---

## Spacing System

### Base Unit: 4px

```
--space-1:   0.25rem   (4px)
--space-2:   0.5rem    (8px)
--space-3:   0.75rem   (12px)
--space-4:   1rem      (16px)
--space-5:   1.25rem   (20px)
--space-6:   1.5rem    (24px)
--space-8:   2rem      (32px)
--space-10:  2.5rem    (40px)
--space-12:  3rem      (48px)
--space-16:  4rem      (64px)
--space-20:  5rem      (80px)
--space-24:  6rem      (96px)
--space-32:  8rem      (128px)
```

### Section Spacing

| Property | Desktop | Mobile |
|----------|---------|--------|
| Vertical Padding | `5rem` (80px) | `3rem` (48px) |
| Horizontal Padding | `1.5rem` (24px) | `1rem` (16px) |
| Between Sections | `4rem` (64px) | `3rem` (48px) |

---

## Component Guidelines

### Buttons

#### Design Philosophy

> Buttons must break away from traditional UI patterns and feel **hand-crafted**.

#### ✅ DO

- Create shapes that resemble **soft dough blobs**
- Use **hand-drawn borders** with subtle irregularities
- Allow **slight variations** in border thickness
- Embrace **organic, imperfect forms**
- Use asymmetric border-radius values

#### ❌ DON'T

- Use pill shapes or standard rectangles
- Create perfectly symmetric buttons
- Use uniform border thickness
- Follow conventional button patterns

#### Organic Border-Radius Values

```css
/* Dough-like button shapes */
border-radius: 40% 60% 55% 45% / 55% 45% 60% 40%;  /* blob1 */
border-radius: 60% 40% 45% 55% / 45% 55% 40% 60%;  /* blob2 */
border-radius: 50% 50% 60% 40% / 40% 60% 50% 50%;  /* blob3 */
border-radius: 45% 55% 50% 50% / 55% 45% 55% 45%;  /* blob4 */
```

#### Button Styles

| Style | Background | Text | Border |
|-------|------------|------|--------|
| **Primary** | `#E52413` | `#FFFFFF` | None |
| **Secondary** | Transparent | `#E52413` | `2px solid #E52413` |
| **Inverted** | `#FFFFFF` | `#E52413` | None |

---

### Cards & Containers

#### Design Philosophy

> Create **warm, inviting containers** with cushiony aesthetics that feel like **pizza dough stretched into natural shapes**.

#### ✅ DO

- Use **very large border-radius** values (48px - 80px)
- Allow **slight asymmetry** in shapes
- Create **soft, rounded corners** that feel natural
- Clip images inside rounded containers
- Make containers feel **warm, approachable, cozy**

#### ❌ DON'T

- Use sharp corners
- Create uniform, rigid shapes
- Use standard card border-radius (8px, 12px)

#### Border-Radius Scale

```css
--radius-sm:    12px
--radius-md:    20px
--radius-lg:    32px
--radius-xl:    48px
--radius-2xl:   64px   /* Default card radius */
--radius-3xl:   80px   /* Large/featured cards */
```

#### Card Shadows (Warm, Red-Tinted)

```css
--shadow-sm:  0 2px 8px rgba(229, 36, 19, 0.08);
--shadow-md:  0 4px 16px rgba(229, 36, 19, 0.12);
--shadow-lg:  0 8px 32px rgba(229, 36, 19, 0.16);
--shadow-xl:  0 16px 48px rgba(229, 36, 19, 0.2);
```

---

### Layout Composition

#### Design Philosophy

> Move away from **rigid grid systems** toward **organic flow**.

#### ✅ DO

- Use **offset or staggered layouts**
- Create **airy, natural whitespace**
- Let components **breathe** with irregular spacing
- Prioritize **visual rhythm** over perfect alignment
- Allow elements to **overlap slightly** or sit at subtle angles

#### ❌ DON'T

- Use strict 12-column grids
- Cram elements together
- Force perfect alignment everywhere
- Create rigid, uniform spacing

#### Layout Principles

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│    ┌──────────────┐                                             │
│    │              │         ← Offset positioning                │
│    │   Card 1     │                                             │
│    │              │                                             │
│    └──────────────┘                                             │
│                          ┌──────────────┐                       │
│                          │              │   ← Staggered         │
│                          │   Card 2     │                       │
│                          │              │                       │
│                          └──────────────┘                       │
│         ┌──────────────┐                                        │
│         │   Card 3     │   ← Overlapping slightly               │
│         └──────────────┘                                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Section Transitions

#### Design Philosophy

> Sections should **flow into each other** using **organic, hand-formed shapes**.

#### ✅ DO

- Use **irregular, wavy, or blob-like** transition lines
- Create boundaries that feel like **stretched dough**
- Make transitions **smooth and continuous**
- Let each section **blend naturally** into the next
- Treat separators as **part of the design language**

#### ❌ DON'T

- Use straight horizontal dividers
- Create abrupt section breaks
- Use uniform wave patterns

#### Example SVG Divider

```svg
<svg viewBox="0 0 1440 100" preserveAspectRatio="none">
  <path 
    fill="currentColor" 
    d="M0,50 C180,100 360,0 540,50 C720,100 900,0 1080,50 C1260,100 1440,0 1440,50 L1440,100 L0,100 Z"
  />
</svg>
```

#### Wave Settings

| Parameter | Value | Description |
|-----------|-------|-------------|
| Amplitude | 50px | Height of wave peaks |
| Frequency | 2-3 | Number of wave cycles |
| Segments | 20 | Curve smoothness |
| Randomness | 0.3 | Irregularity factor (0-1) |

---

### Scroll Animations

#### Design Philosophy

> Add **subtle animation** to section separators as users scroll, reinforcing the **handmade, dough-like aesthetic**.

#### ✅ DO

- Shift organic lines **gently** during scroll
- Keep motion **smooth and subtle**
- Mimic **slow waves or slight deformations**
- Make animations feel **natural**

#### ❌ DON'T

- Create distracting animations
- Use aggressive motion
- Animate every element
- Sacrifice performance for effects

#### Animation Settings

```javascript
{
  parallaxFactor: 0.1,       // Subtle parallax movement
  morphSpeed: 0.05,          // Shape morphing speed
  maxDeformation: 10,        // Max pixels of change
  easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
}
```

---

## Implementation Files

### File Structure

```
boompizzabrandwebsite/
├── design-system/
│   ├── DESIGN_GUIDELINES.md    ← This file (reference)
│   ├── design-tokens.css       ← CSS custom properties
│   ├── design-system.js        ← JavaScript configuration
│   └── fonts.css               ← Font declarations
├── fonts/
│   ├── crossfit-bold.woff2     ← Add your font files
│   ├── crossfit-bold.ttf
│   ├── lunchbox-regular.woff2
│   └── lunchbox-regular.ttf
└── [project files...]
```

### How to Use

1. **CSS Variables**: Import `design-tokens.css` at the root of your CSS
2. **JavaScript**: Import from `design-system.js` for JS/TS frameworks
3. **Fonts**: Add font files to `/fonts` directory, `fonts.css` will load them

```css
/* Example: Using design tokens */
@import './design-system/design-tokens.css';
@import './design-system/fonts.css';

.my-component {
  color: var(--color-primary-red);
  font-family: var(--font-body);
  padding: var(--space-6);
  border-radius: var(--radius-card);
}
```

```javascript
// Example: Using JS configuration
import { colors, typography, components } from './design-system/design-system.js';

const buttonStyle = {
  backgroundColor: colors.primary.red,
  borderRadius: components.buttons.styles.primary.borderRadius
};
```

---

## Quick Reference

### Color Tokens

| Token | CSS Variable | Value |
|-------|--------------|-------|
| Primary Red | `--color-primary-red` | `#E52413` |
| White | `--color-white` | `#FFFFFF` |
| Black | `--color-black` | `#000000` |

### Typography Tokens

| Token | CSS Variable |
|-------|--------------|
| Heading Font | `--font-heading` |
| Body Font | `--font-body` |
| Hero Size | `--text-hero` |
| H1 Size | `--text-h1` |
| Base Size | `--text-base` |

### Common Patterns

```css
/* Organic button */
.btn {
  font-family: var(--font-body);
  background: var(--color-primary-red);
  color: var(--color-white);
  padding: var(--space-4) var(--space-8);
  border-radius: 40% 60% 55% 45% / 55% 45% 60% 40%;
  border: none;
  transition: transform var(--duration-normal) var(--ease-bounce);
}

/* Large rounded card */
.card {
  background: var(--color-white);
  border-radius: var(--radius-card);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}

/* Inverted section */
.section--inverted {
  background: var(--color-primary-red);
  color: var(--color-white);
}

/* ALL CAPS heading */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}
```

---

## Website Sections (Planned)

| Section | Theme | Notes |
|---------|-------|-------|
| Hero / Landing | Default (White) | Main introduction |
| Featured Products | Inverted (Red) | Showcase pizzas |
| Menu Preview | Default | Menu items |
| Outlet Locations | Default | Store finder |
| Delivery Links | Inverted | Ordering CTAs |
| About / Story | Default | Brand story |
| Contact / Footer | Default | Contact info |

---

## Notes for AI Assistant

When implementing components for this project:

1. **Always reference this file** for design decisions
2. **Use CSS variables** from `design-tokens.css`
3. **Maintain organic aesthetics** - avoid rigid, perfect shapes
4. **Headings are UPPERCASE** - use `text-transform: uppercase`
5. **Large border-radius** - minimum 32px for cards, 48px for featured
6. **Organic buttons** - use blob-like border-radius values
7. **Section transitions** - use wavy SVG dividers, not straight lines
8. **Color inversions** - use sparingly for emphasis

---

*Last Updated: December 2024*
*Version: 1.0.0*

