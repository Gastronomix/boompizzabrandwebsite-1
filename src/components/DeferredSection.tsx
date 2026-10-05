import React, { Suspense, useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { REVEAL_ALL_SECTIONS } from '../utils/revealSections'

interface DeferredSectionProps {
  children: React.ReactNode
  /** Reserved height before the section mounts, so nothing jumps when it does. */
  minHeight?: string
  /** How early to start fetching, as an IntersectionObserver margin. */
  rootMargin?: string
}

/**
 * Holds a lazily-imported section back until the visitor is close to it.
 *
 * `React.lazy` alone would not help here: every section is rendered by App on
 * the first paint, so all their chunks would download immediately anyway. This
 * gates the *render*, which is what actually defers the network request — the
 * chunk and its images are fetched only once the section is near the viewport.
 */
const DeferredSection: React.FC<DeferredSectionProps> = ({
  children,
  minHeight = '60vh',
  rootMargin = '600px',
}) => {
  const { ref, isInView } = useInView({ threshold: 0, rootMargin, triggerOnce: true })
  const [forced, setForced] = useState(false)

  useEffect(() => {
    const reveal = () => setForced(true)
    window.addEventListener(REVEAL_ALL_SECTIONS, reveal)
    return () => window.removeEventListener(REVEAL_ALL_SECTIONS, reveal)
  }, [])

  const show = isInView || forced

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  )
}

export default DeferredSection
