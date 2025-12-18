import React from 'react'
import { useInView } from '../hooks/useInView'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  animation?: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale'
  delay?: number
  duration?: number
  threshold?: number
  rootMargin?: string
  as?: keyof JSX.IntrinsicElements
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  style = {},
  animation = 'fade-up',
  delay = 0,
  duration = 600,
  threshold = 0.1,
  rootMargin = '50px',
  as: Component = 'div',
}) => {
  const { ref, isInView } = useInView({ threshold, rootMargin, triggerOnce: true })

  const getInitialTransform = () => {
    switch (animation) {
      case 'fade-up':
        return 'translate3d(0, 40px, 0)'
      case 'fade-left':
        return 'translate3d(-40px, 0, 0)'
      case 'fade-right':
        return 'translate3d(40px, 0, 0)'
      case 'scale':
        return 'scale(0.95)'
      case 'fade-in':
      default:
        return 'translate3d(0, 0, 0)'
    }
  }

  const animatedStyle: React.CSSProperties = {
    ...style,
    opacity: isInView ? 1 : 0,
    transform: isInView ? 'translate3d(0, 0, 0) scale(1)' : getInitialTransform(),
    transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
    willChange: isInView ? 'auto' : 'opacity, transform',
  }

  return React.createElement(
    Component,
    {
      ref,
      className,
      style: animatedStyle,
    },
    children
  )
}

export default AnimatedSection

