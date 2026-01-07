import React from 'react'
import { cn } from '../utils/cn'

export interface SectionDividerProps {
  color?: 'red' | 'white' | 'offwhite'
  position?: 'top' | 'bottom'
  className?: string
}

const SectionDivider: React.FC<SectionDividerProps> = ({
  color = 'red',
  position = 'bottom',
  className,
}) => {
  const fillColor = {
    red: 'var(--color-primary-red, #E52413)',
    white: 'var(--color-white, #FFFFFF)',
    offwhite: 'var(--color-offwhite, #FFFBF7)',
  }[color]

  return (
    <div
      className={cn(
        'absolute left-0 right-0 w-full overflow-hidden',
        position === 'top' ? 'top-0 rotate-180' : 'bottom-0',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="block w-full h-20 md:h-32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill={fillColor}
          d="M0,50 C180,100 360,0 540,50 C720,100 900,0 1080,50 C1260,100 1440,0 1440,50 L1440,100 L0,100 Z"
        />
      </svg>
    </div>
  )
}

export default SectionDivider

