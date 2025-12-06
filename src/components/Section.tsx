import React from 'react'
import { cn } from '../utils/cn'

export interface SectionProps {
  children: React.ReactNode
  className?: string
  inverted?: boolean
}

const Section: React.FC<SectionProps> = ({
  children,
  className,
  inverted = false,
}) => {
  return (
    <section
      className={cn(
        inverted ? 'section-inverted' : 'section',
        className
      )}
    >
      {children}
    </section>
  )
}

export default Section

