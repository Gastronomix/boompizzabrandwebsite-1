/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ==========================================
      // COLORS - From design-tokens.css
      // ==========================================
      colors: {
        'primary-red': '#E52413',
        'white': '#FFFFFF',
        'black': '#000000',
        // Semantic colors
        'background': {
          'primary': '#FFFFFF',
          'accent': '#E52413',
        },
        'text': {
          'primary': '#000000',
          'secondary': '#E52413',
          'inverted': '#FFFFFF',
        },
        'border': {
          'default': '#E52413',
        },
      },
      
      // ==========================================
      // TYPOGRAPHY - From design-tokens.css
      // ==========================================
      fontFamily: {
        'heading': ['Crossfit Bold', 'Impact', 'sans-serif'],
        'body': ['Lunchbox', 'Comic Sans MS', 'cursive', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(3rem, 8vw, 6rem)',
        'h1': 'clamp(2.5rem, 6vw, 4.5rem)',
        'h2': 'clamp(2rem, 5vw, 3.5rem)',
        'h3': 'clamp(1.5rem, 4vw, 2.5rem)',
        'h4': 'clamp(1.25rem, 3vw, 1.75rem)',
        'h5': 'clamp(1rem, 2.5vw, 1.25rem)',
        'xl': '1.5rem',
        'lg': '1.25rem',
        'base': '1rem',
        'sm': '0.875rem',
        'xs': '0.75rem',
      },
      fontWeight: {
        'regular': '400',
        'medium': '500',
        'bold': '700',
      },
      lineHeight: {
        'tight': '1.1',
        'snug': '1.25',
        'normal': '1.5',
        'relaxed': '1.75',
      },
      letterSpacing: {
        'tight': '-0.02em',
        'normal': '0',
        'wide': '0.05em',
        'wider': '0.1em',
      },
      
      // ==========================================
      // SPACING - From design-tokens.css
      // ==========================================
      spacing: {
        '1': '0.25rem',   // 4px
        '2': '0.5rem',    // 8px
        '3': '0.75rem',   // 12px
        '4': '1rem',      // 16px
        '5': '1.25rem',   // 20px
        '6': '1.5rem',    // 24px
        '8': '2rem',      // 32px
        '10': '2.5rem',   // 40px
        '12': '3rem',     // 48px
        '16': '4rem',     // 64px
        '20': '5rem',     // 80px
        '24': '6rem',     // 96px
        '32': '8rem',     // 128px
        // Section spacing
        'section-y': '5rem',      // 80px
        'section-y-mobile': '3rem', // 48px
        'section-x': '1.5rem',    // 24px
        'section-gap': '4rem',    // 64px
        // Component spacing
        'component': '1.5rem',    // 24px
        'component-mobile': '1rem', // 16px
      },
      
      // ==========================================
      // BORDER RADIUS - Organic Shapes
      // ==========================================
      borderRadius: {
        'sm': '12px',
        'md': '20px',
        'lg': '32px',
        'xl': '48px',
        '2xl': '64px',
        '3xl': '80px',
        // Organic blob shapes for buttons
        'organic-1': '40% 60% 55% 45% / 55% 45% 60% 40%',
        'organic-2': '60% 40% 45% 55% / 45% 55% 40% 60%',
        'organic-3': '50% 50% 60% 40% / 40% 60% 50% 50%',
        'organic-4': '45% 55% 50% 50% / 55% 45% 55% 45%',
        // Component-specific
        'card': '64px',
        'card-lg': '80px',
        'image': '48px',
      },
      
      // ==========================================
      // SHADOWS - Warm, Red-Tinted
      // ==========================================
      boxShadow: {
        'sm': '0 2px 8px rgba(229, 36, 19, 0.08)',
        'md': '0 4px 16px rgba(229, 36, 19, 0.12)',
        'lg': '0 8px 32px rgba(229, 36, 19, 0.16)',
        'xl': '0 16px 48px rgba(229, 36, 19, 0.2)',
        'glow': '0 0 40px rgba(229, 36, 19, 0.3)',
      },
      
      // ==========================================
      // TRANSITIONS & ANIMATIONS
      // ==========================================
      transitionDuration: {
        'fast': '150ms',
        'normal': '300ms',
        'slow': '500ms',
        'slower': '800ms',
      },
      transitionTimingFunction: {
        'default': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'in': 'cubic-bezier(0.4, 0, 1, 1)',
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'organic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      
      // ==========================================
      // Z-INDEX
      // ==========================================
      zIndex: {
        'dropdown': '100',
        'sticky': '200',
        'overlay': '300',
        'modal': '400',
        'popover': '500',
        'toast': '600',
        'tooltip': '700',
      },
      
      // ==========================================
      // CONTAINER
      // ==========================================
      maxWidth: {
        'container': '1400px',
        'content': '800px',
      },
    },
  },
  plugins: [],
}

