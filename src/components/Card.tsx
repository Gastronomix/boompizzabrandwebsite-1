import React from 'react'
import { cn } from '../utils/cn'

export interface CardProps {
  title: string
  description?: string
  image?: string
  featured?: boolean
  className?: string
  children?: React.ReactNode
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  featured = false,
  className,
  children,
}) => {
  return (
    <div
      className={cn(
        featured ? 'card-featured' : 'card-organic',
        'transform transition-transform duration-normal hover:scale-[1.02]',
        className
      )}
      style={{ willChange: 'transform', transform: 'translateZ(0)' }}
    >
      {image && (
        <div className="rounded-image overflow-hidden mb-4 aspect-[4/3]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            style={{
              transform: 'translateZ(0)',
              aspectRatio: '4 / 3',
            }}
          />
        </div>
      )}
      <h3 className="text-h4 mb-2">{title}</h3>
      {description && (
        <p className="text-body text-base leading-normal text-text-primary/80">
          {description}
        </p>
      )}
      {children}
    </div>
  )
}

export default Card

