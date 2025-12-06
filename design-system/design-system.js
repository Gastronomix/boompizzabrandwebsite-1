/**
 * ============================================
 * BOOM PIZZA - DESIGN SYSTEM CONFIGURATION
 * ============================================
 * 
 * Complete design system for Boom Pizza website.
 * This file serves as the single source of truth for all
 * design decisions and can be imported into any JS/TS file.
 * 
 * Usage:
 * import { colors, typography, spacing, components } from './design-system';
 */

// ==========================================
// BRAND IDENTITY
// ==========================================

export const brand = {
  name: 'Boom Pizza',
  tagline: 'Neapolitan-style wood-fired pizza',
  location: 'Bangalore, India',
  personality: {
    tone: 'Playful, youthful, Gen-Z focused',
    voice: 'Local Bangalore slang, friendly, energetic',
    aesthetic: 'Organic, hand-crafted, dough-like, warm'
  },
  story: `Boom Pizza serves authentic Neapolitan-style wood-fired pizzas with a light, 
          airy, perfectly blistered crust. Every pizza is made using traditional Italian 
          techniques with quality ingredients, from classic Margherita to signature specials 
          like Chicken Gongura. Every order includes complimentary dips—a unique touch that 
          sets Boom Pizza apart.`
};

// ==========================================
// COLOR PALETTE
// ==========================================

export const colors = {
  // Primary palette
  primary: {
    red: '#E52413',
    white: '#FFFFFF',
    black: '#000000'
  },
  
  // Semantic tokens
  semantic: {
    background: {
      primary: '#FFFFFF',
      accent: '#E52413'
    },
    text: {
      primary: '#000000',
      secondary: '#E52413',
      inverted: '#FFFFFF',
      muted: 'rgba(0, 0, 0, 0.6)'
    },
    border: {
      default: '#E52413',
      subtle: 'rgba(229, 36, 19, 0.2)'
    },
    interactive: {
      hover: 'rgba(229, 36, 19, 0.1)',
      active: '#E52413',
      focus: '#E52413'
    }
  },
  
  // Theme variants
  themes: {
    default: {
      background: '#FFFFFF',
      text: '#000000',
      accent: '#E52413'
    },
    inverted: {
      background: '#E52413',
      text: '#FFFFFF',
      accent: '#FFFFFF'
    }
  },
  
  // Usage guidelines
  usage: {
    note: 'Website should primarily use red-and-white scheme',
    defaultSections: 'White backgrounds with red highlights and graphics',
    accentSections: 'Red backgrounds with white highlights for contrast',
    strategy: 'Use color inversions strategically for emphasis without overwhelming'
  }
};

// ==========================================
// TYPOGRAPHY
// ==========================================

export const typography = {
  // Font families
  fonts: {
    heading: {
      family: "'Crossfit Bold', 'Impact', sans-serif",
      fallback: 'Impact, sans-serif',
      style: 'uppercase', // ALL CAPS required
      usage: 'Section titles, hero text, main headings'
    },
    body: {
      family: "'Lunchbox', 'Comic Sans MS', cursive, sans-serif",
      fallback: 'Comic Sans MS, cursive, sans-serif',
      usage: 'Paragraphs, descriptions, button text, all other content'
    }
  },
  
  // Font sizes (using clamp for fluid typography)
  sizes: {
    hero: 'clamp(3rem, 8vw, 6rem)',      // 48px - 96px
    h1: 'clamp(2.5rem, 6vw, 4.5rem)',    // 40px - 72px
    h2: 'clamp(2rem, 5vw, 3.5rem)',      // 32px - 56px
    h3: 'clamp(1.5rem, 4vw, 2.5rem)',    // 24px - 40px
    h4: 'clamp(1.25rem, 3vw, 1.75rem)',  // 20px - 28px
    h5: 'clamp(1rem, 2.5vw, 1.25rem)',   // 16px - 20px
    xl: '1.5rem',    // 24px
    lg: '1.25rem',   // 20px
    base: '1rem',    // 16px
    sm: '0.875rem',  // 14px
    xs: '0.75rem'    // 12px
  },
  
  // Line heights
  lineHeight: {
    tight: 1.1,      // Headings
    snug: 1.25,      // Subheadings
    normal: 1.5,     // Body text
    relaxed: 1.75    // Large body text
  },
  
  // Letter spacing
  letterSpacing: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.05em',   // Headings
    wider: '0.1em'    // Emphasis
  }
};

// ==========================================
// SPACING SYSTEM
// ==========================================

export const spacing = {
  // Base unit: 4px
  scale: {
    1: '0.25rem',   // 4px
    2: '0.5rem',    // 8px
    3: '0.75rem',   // 12px
    4: '1rem',      // 16px
    5: '1.25rem',   // 20px
    6: '1.5rem',    // 24px
    8: '2rem',      // 32px
    10: '2.5rem',   // 40px
    12: '3rem',     // 48px
    16: '4rem',     // 64px
    20: '5rem',     // 80px
    24: '6rem',     // 96px
    32: '8rem'      // 128px
  },
  
  // Section-specific
  section: {
    paddingY: '5rem',      // 80px
    paddingYMobile: '3rem', // 48px
    paddingX: '1.5rem',    // 24px
    gap: '4rem'            // 64px between sections
  },
  
  // Component-specific
  component: {
    padding: '1.5rem',     // 24px
    paddingMobile: '1rem', // 16px
    gap: '1rem'            // 16px
  }
};

// ==========================================
// BORDER RADIUS (ORGANIC SHAPES)
// ==========================================

export const borderRadius = {
  // Standard radii - intentionally large for organic feel
  standard: {
    sm: '12px',
    md: '20px',
    lg: '32px',
    xl: '48px',
    '2xl': '64px',
    '3xl': '80px',
    full: '9999px'
  },
  
  // Organic/asymmetric radii for dough-like shapes
  // Format: top-left top-right bottom-right bottom-left / horizontal / vertical
  organic: {
    blob1: '40% 60% 55% 45% / 55% 45% 60% 40%',
    blob2: '60% 40% 45% 55% / 45% 55% 40% 60%',
    blob3: '50% 50% 60% 40% / 40% 60% 50% 50%',
    blob4: '45% 55% 50% 50% / 55% 45% 55% 45%'
  },
  
  // Component-specific
  card: '64px',
  cardLarge: '80px',
  image: '48px',
  button: '40% 60% 55% 45% / 55% 45% 60% 40%' // Organic button shape
};

// ==========================================
// SHADOWS
// ==========================================

export const shadows = {
  sm: '0 2px 8px rgba(229, 36, 19, 0.08)',
  md: '0 4px 16px rgba(229, 36, 19, 0.12)',
  lg: '0 8px 32px rgba(229, 36, 19, 0.16)',
  xl: '0 16px 48px rgba(229, 36, 19, 0.2)',
  glow: '0 0 40px rgba(229, 36, 19, 0.3)'
};

// ==========================================
// ANIMATIONS & TRANSITIONS
// ==========================================

export const animation = {
  // Durations
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '800ms'
  },
  
  // Easing functions
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    organic: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  },
  
  // Scroll-linked animation guidelines
  scroll: {
    behavior: 'Organic transition lines should shift gently during scroll',
    intensity: 'Subtle, never distracting',
    motion: 'Slow waves or slight deformations',
    aesthetic: 'Handmade, dough-like feel'
  }
};

// ==========================================
// BREAKPOINTS
// ==========================================

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// ==========================================
// COMPONENT SPECIFICATIONS
// ==========================================

export const components = {
  
  // BUTTONS
  buttons: {
    philosophy: 'Break away from traditional UI patterns, feel hand-crafted',
    
    guidelines: {
      shape: 'No pill shapes or standard rectangles',
      border: 'Hand-drawn appearance with subtle irregularities',
      symmetry: 'Avoid perfect symmetry',
      thickness: 'Allow slight variations in border thickness',
      visual: 'Resemble soft dough blobs rather than typical UI elements',
      readability: 'Maintain readability while embracing organic forms'
    },
    
    styles: {
      primary: {
        background: colors.primary.red,
        text: colors.primary.white,
        border: 'none',
        borderRadius: borderRadius.organic.blob1,
        padding: '1rem 2rem',
        fontSize: typography.sizes.base,
        fontFamily: typography.fonts.body.family,
        hover: {
          transform: 'scale(1.02)',
          boxShadow: shadows.md
        }
      },
      secondary: {
        background: 'transparent',
        text: colors.primary.red,
        border: `2px solid ${colors.primary.red}`,
        borderRadius: borderRadius.organic.blob2,
        padding: '1rem 2rem'
      },
      inverted: {
        background: colors.primary.white,
        text: colors.primary.red,
        border: 'none',
        borderRadius: borderRadius.organic.blob3
      }
    },
    
    // CSS for organic border effect
    organicBorderCSS: `
      /* Apply to button elements for hand-drawn effect */
      .btn-organic {
        position: relative;
        border: none;
        background: transparent;
      }
      .btn-organic::before {
        content: '';
        position: absolute;
        inset: 0;
        border: 3px solid currentColor;
        border-radius: 40% 60% 55% 45% / 55% 45% 60% 40%;
        /* Subtle animation for organic feel */
        animation: morphBorder 8s ease-in-out infinite;
      }
      @keyframes morphBorder {
        0%, 100% { border-radius: 40% 60% 55% 45% / 55% 45% 60% 40%; }
        25% { border-radius: 55% 45% 60% 40% / 40% 60% 45% 55%; }
        50% { border-radius: 60% 40% 45% 55% / 45% 55% 40% 60%; }
        75% { border-radius: 45% 55% 50% 50% / 55% 45% 55% 45%; }
      }
    `
  },
  
  // CARDS & IMAGE CONTAINERS
  cards: {
    philosophy: 'Warm, inviting containers with cushiony aesthetics',
    
    guidelines: {
      radius: 'Very large border-radius for soft, rounded shapes',
      corners: 'Natural and smooth feeling',
      asymmetry: 'Slight asymmetry acceptable and encouraged',
      images: 'Clipped inside rounded containers',
      feel: 'Warm, approachable, cozy',
      inspiration: 'Pizza dough stretched into natural shapes'
    },
    
    styles: {
      default: {
        background: colors.primary.white,
        borderRadius: borderRadius.card,
        padding: spacing.component.padding,
        boxShadow: shadows.md
      },
      featured: {
        background: colors.primary.white,
        borderRadius: borderRadius.cardLarge,
        padding: spacing.scale[8],
        boxShadow: shadows.lg
      },
      image: {
        borderRadius: borderRadius.image,
        overflow: 'hidden',
        aspectRatio: '4/3'
      }
    }
  },
  
  // LAYOUT COMPOSITION
  layout: {
    philosophy: 'Move away from rigid grids toward organic flow',
    
    guidelines: {
      grid: 'Avoid strict grid structures; use offset or staggered layouts',
      whitespace: 'Airy and natural, not cramped',
      breathing: 'Allow components to breathe with irregular spacing',
      flow: 'Relaxed and friendly visual flow',
      overlap: 'Elements can overlap slightly or sit at subtle angles',
      priority: 'Visual rhythm over perfect alignment'
    },
    
    container: {
      maxWidth: '1400px',
      padding: spacing.section.paddingX
    }
  },
  
  // SECTION TRANSITIONS
  sectionTransitions: {
    philosophy: 'Flow into each other using organic, hand-formed shapes',
    
    guidelines: {
      dividers: 'No straight horizontal dividers between sections',
      shape: 'Irregular, wavy, or blob-like transition lines',
      feel: 'Stretched dough or hand-drawn curves',
      continuity: 'Smooth and continuous, not abrupt',
      integration: 'Each section blends naturally into the next',
      importance: 'Separators are part of the design language'
    },
    
    // SVG wave generator settings
    waveSettings: {
      amplitude: 50,      // Height of wave peaks
      frequency: 2,       // Number of wave cycles
      segments: 20,       // Smoothness of curve
      randomness: 0.3     // Irregularity factor (0-1)
    },
    
    // Example SVG path for wavy divider
    exampleSVG: `
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path 
          fill="currentColor" 
          d="M0,50 C180,100 360,0 540,50 C720,100 900,0 1080,50 C1260,100 1440,0 1440,50 L1440,100 L0,100 Z"
        />
      </svg>
    `
  },
  
  // SCROLL ANIMATIONS
  scrollAnimations: {
    philosophy: 'Add subtle animation to section separators during scroll',
    
    guidelines: {
      movement: 'Organic transition lines shift gently during scroll',
      intensity: 'Smooth and subtle, never distracting',
      motion: 'Slow waves or slight deformations',
      aesthetic: 'Reinforces handmade, dough-like feel',
      natural: 'Should feel natural and enhance experience'
    },
    
    settings: {
      parallaxFactor: 0.1,      // Subtle parallax movement
      morphSpeed: 0.05,         // How fast shapes morph on scroll
      maxDeformation: 10,       // Max pixels of shape change
      easing: animation.easing.organic
    }
  }
};

// ==========================================
// Z-INDEX SCALE
// ==========================================

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  modal: 400,
  popover: 500,
  toast: 600,
  tooltip: 700
};

// ==========================================
// WEBSITE SECTIONS (Reference)
// ==========================================

export const sections = {
  expected: [
    'Hero / Landing',
    'Featured Products',
    'Menu Preview',
    'Outlet Locations',
    'Delivery Links',
    'About / Story',
    'Contact / Footer'
  ],
  
  colorStrategy: {
    note: 'Alternate between default and inverted themes for visual rhythm',
    example: [
      { section: 'Hero', theme: 'default' },
      { section: 'Featured', theme: 'inverted' },
      { section: 'Menu', theme: 'default' },
      { section: 'Locations', theme: 'default' },
      { section: 'Delivery', theme: 'inverted' },
      { section: 'Footer', theme: 'default' }
    ]
  }
};

// ==========================================
// EXPORT ALL
// ==========================================

export default {
  brand,
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animation,
  breakpoints,
  components,
  zIndex,
  sections
};

