/**
 * ============================================
 * BOOM PIZZA - REACT COMPONENT EXAMPLES
 * ============================================
 * 
 * Example React components using the design system
 * with Tailwind CSS classes.
 * 
 * These are reference implementations. You can use
 * these patterns or the components in src/components/
 */

import React from 'react'

// ==========================================
// EXAMPLE: Organic Button Component
// ==========================================

interface OrganicButtonProps {
  variant?: 'primary' | 'secondary' | 'inverted'
  children: React.ReactNode
  onClick?: () => void
}

export const OrganicButton: React.FC<OrganicButtonProps> = ({
  variant = 'primary',
  children,
  onClick,
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-body text-base px-8 py-4 border-none cursor-pointer transition-all duration-normal ease-bounce'
  
  const variantStyles = {
    primary: 'bg-primary-red text-white rounded-organic-1 hover:shadow-lg',
    secondary: 'bg-transparent text-primary-red border-[3px] border-primary-red rounded-organic-2 hover:bg-primary-red/10',
    inverted: 'bg-white text-primary-red rounded-organic-3 hover:shadow-lg',
  }
  
  return (
    <button
      className={`${baseClasses} ${variantStyles[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// ==========================================
// EXAMPLE: Organic Card Component
// ==========================================

interface OrganicCardProps {
  title: string
  description?: string
  image?: string
  featured?: boolean
}

export const OrganicCard: React.FC<OrganicCardProps> = ({
  title,
  description,
  image,
  featured = false,
}) => {
  return (
    <div
      className={`
        ${featured ? 'bg-white border-2 border-primary-red rounded-card-lg p-8 shadow-lg' : 'bg-white rounded-card p-6 shadow-md'}
        overflow-hidden transform transition-all duration-normal hover:scale-[1.02]
      `}
    >
      {image && (
        <div className="rounded-image overflow-hidden mb-4 aspect-[4/3]">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <h3 className="text-h4 font-heading uppercase tracking-wide mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-body text-base leading-normal text-text-primary/80">
          {description}
        </p>
      )}
    </div>
  )
}

// ==========================================
// EXAMPLE: Section with Divider
// ==========================================

interface SectionWithDividerProps {
  children: React.ReactNode
  inverted?: boolean
  dividerColor?: 'red' | 'white'
}

export const SectionWithDivider: React.FC<SectionWithDividerProps> = ({
  children,
  inverted = false,
  dividerColor = 'red',
}) => {
  const fillColor = {
    red: '#E52413',
    white: '#FFFFFF',
  }[dividerColor]

  return (
    <section
      className={`
        py-section-y px-section-x relative
        ${inverted ? 'bg-primary-red text-white' : 'bg-white text-black'}
      `}
    >
      {children}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block w-full h-20 md:h-32"
        >
          <path
            fill={fillColor}
            d="M0,50 C180,100 360,0 540,50 C720,100 900,0 1080,50 C1260,100 1440,0 1440,50 L1440,100 L0,100 Z"
          />
        </svg>
      </div>
    </section>
  )
}

// ==========================================
// USAGE EXAMPLES
// ==========================================

/*
// Example 1: Using Tailwind utilities directly
<div className="bg-primary-red text-white rounded-organic-1 px-8 py-4 font-body">
  Click Me
</div>

// Example 2: Using CSS variables in inline styles
<div style={{
  backgroundColor: 'var(--color-primary-red)',
  borderRadius: 'var(--radius-organic-1)',
  padding: 'var(--space-8)',
}}>
  Content
</div>

// Example 3: Using design-system.js in React
import { colors, typography, spacing } from '@/design-system/design-system.js'

const style = {
  backgroundColor: colors.primary.red,
  fontFamily: typography.fonts.body.family,
  padding: spacing.component.padding,
}
*/

