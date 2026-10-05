import React, { useEffect, useMemo, useRef, useState } from 'react'

// Import images from assets (WebP format)
import flavoursImage from '../../assets/IMG20260110165254.webp'
import woodFiredImage from '../../assets/IMG_20250131_171143.webp'
import doughVideo from '../../assets/dough-stretch.mp4'
import doughPoster from '../../assets/dough-stretch-poster.webp'
import LazyVideo from './LazyVideo'
import { useMediaQuery } from '../hooks/useMediaQuery'
import toppingsImage from '../../assets/IMG_20251220_175118 (1).webp'

// Import graphics
import graphic2 from '../../assets/graphics/Graphic2.webp'
import graphic3 from '../../assets/graphics/Graphic3.webp'
import graphic4 from '../../assets/graphics/Graphic4.webp'
import graphic5 from '../../assets/graphics/Graphic5.webp'

interface CatalogueItem {
  image?: string
  video?: string
  text: string
  layout: 'image-top' | 'text-top'
  offsetY: string // For uneven positioning
  rotate: string // Slight rotation for organic feel
}

const catalogueItems: CatalogueItem[] = [
  {
    image: woodFiredImage,
    text: "Wood-fired at 400°C, for a crust that's airy, blistered, unforgettable.",
    layout: 'image-top',
    offsetY: '20px',
    rotate: '-2deg',
  },
  {
    video: doughVideo,
    text: "Signature 36-hour fermented dough made with '00' flour — the slow OG Neapolitan way",
    layout: 'text-top',
    offsetY: '-15px',
    rotate: '1.5deg',
  },
  {
    image: toppingsImage,
    text: "All-natural ingredients, generous toppings. No shortcuts, no fillers.",
    layout: 'image-top',
    offsetY: '35px',
    rotate: '-1deg',
  },
  {
    image: flavoursImage,
    text: "Flavours that stay with you even after the last slice",
    layout: 'text-top',
    offsetY: '5px',
    rotate: '2.5deg',
  },
]

const Catalogue: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  
  // All images used in the catalogue section. Memoised so the preload effect
  // below does not re-run on every render.
  const allCatalogueImages = useMemo(() => [
    woodFiredImage,
    toppingsImage,
    flavoursImage,
    graphic2,
    graphic3,
    graphic4,
    graphic5,
  ], [])

  const totalImages = allCatalogueImages.length

  // Preload all catalogue images before showing the section
  useEffect(() => {
    let loadedCount = 0
    const imageElements: HTMLImageElement[] = []
    
    // Preload all images
    allCatalogueImages.forEach((src) => {
      const img = new Image()
      img.fetchPriority = 'high'
      
      img.onload = () => {
        loadedCount++
        
        // Keep image in memory
        imageElements.push(img)
        
        // All images loaded
        if (loadedCount >= totalImages) {
          setImagesLoaded(true)
        }
      }
      
      img.onerror = () => {
        loadedCount++
        
        // Still count errors as "loaded" to prevent blocking
        if (loadedCount >= totalImages) {
          setImagesLoaded(true)
        }
      }
      
      img.src = src
    })
  }, [allCatalogueImages, totalImages])

  useEffect(() => {
    const section = sectionRef.current
    const scrollContainer = scrollContainerRef.current
    const content = contentRef.current
    if (!section || !scrollContainer || !content) return

    let ticking = false
    let rafId: number | null = null
    
    // Cache dimensions to avoid repeated calculations
    let cachedSectionHeight = section.offsetHeight
    let cachedWindowHeight = window.innerHeight
    let cachedMaxScroll = 0
    
    const updateCachedDimensions = () => {
      cachedSectionHeight = section.offsetHeight
      cachedWindowHeight = window.innerHeight
      cachedMaxScroll = content.scrollWidth - scrollContainer.clientWidth
    }
    
    // Initial cache
    updateCachedDimensions()
    
    // Update cache on resize
    const handleResize = () => {
      updateCachedDimensions()
    }
    window.addEventListener('resize', handleResize, { passive: true })

    let lastProgress = 0

    const handleScroll = () => {
      if (ticking) return
      ticking = true

      rafId = requestAnimationFrame(() => {
        const sectionTop = section.getBoundingClientRect().top
        const sectionBottom = sectionTop + cachedSectionHeight
        
        // Check if section is in the "lock zone" (visible in viewport)
        const shouldLock = sectionTop <= 0 && sectionTop > -(cachedSectionHeight - cachedWindowHeight)
        
        // Check if we've scrolled past the section (below it)
        const isPastSection = sectionTop < -(cachedSectionHeight - cachedWindowHeight)
        
        // Check if we're above the section (before it)
        const isBeforeSection = sectionBottom > cachedWindowHeight
        
        if (shouldLock && cachedMaxScroll > 0) {
          // We're in the lock zone - smoothly scroll horizontally
          content.style.transition = 'none' // Disable transition during active scrolling
          
          // Calculate progress through the section (0 to 1)
          const progress = Math.abs(sectionTop) / (cachedSectionHeight - cachedWindowHeight)
          const clampedProgress = Math.max(0, Math.min(1, progress))
          lastProgress = clampedProgress
          
          // Use transform instead of scrollLeft for smoother performance
          const translateX = -clampedProgress * cachedMaxScroll
          content.style.transform = `translate3d(${translateX}px, 0, 0)`

          // Stays up for the whole section — there is more to scroll until
          // the very end, so the hint is still telling the truth.
          if (scrollHintRef.current) scrollHintRef.current.style.opacity = '1'
        } else if (isPastSection) {
          if (scrollHintRef.current) scrollHintRef.current.style.opacity = '0'
          // We've scrolled past - keep it at the end
          if (lastProgress < 1) {
            // Only add transition if we need to move to the end
            content.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            content.style.transform = `translate3d(${-cachedMaxScroll}px, 0, 0)`
            lastProgress = 1
          } else {
            // Already at the end, no transition needed
            content.style.transition = 'none'
            content.style.transform = `translate3d(${-cachedMaxScroll}px, 0, 0)`
          }
        } else if (isBeforeSection) {
          // Approaching the section again: the hint should be ready.
          if (scrollHintRef.current) scrollHintRef.current.style.opacity = '1'
          // We're before the section - smoothly reset to start
          if (lastProgress > 0) {
            // Only add transition if we need to move back to start
            content.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            content.style.transform = 'translate3d(0, 0, 0)'
            lastProgress = 0
          } else {
            // Already at start, no transition needed
            content.style.transition = 'none'
            content.style.transform = 'translate3d(0, 0, 0)'
          }
        }
        
        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative catalogue-section"
      style={{ 
        zIndex: 1,
        // The sticky panel below is shorter than the viewport (capped on
        // desktop, offset by the navbar on mobile). Without this, the red page
        // background shows through that gap as a bar along the bottom.
        backgroundColor: '#F8F7F3',
      }}
    >
      {/* Sticky container */}
      <div 
        className="sticky catalogue-sticky left-0 w-full overflow-hidden"
        style={{ 
          zIndex: 1,
          backgroundColor: '#F8F7F3',
          top: 0,
        }}
      >
        {/* Top organic wavy edge - White wave overlapping the off-white section */}
        <div 
          className="absolute top-0 left-0 right-0 z-20 pointer-events-none" 
          style={{ marginTop: '-1px' }}
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block w-full"
            style={{ height: 'clamp(55px, 9vw, 95px)' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* White background that covers top portion */}
            <rect x="0" y="0" width="1440" height="45" fill="#FFFFFF" />
            {/* Organic wavy edge - hand-drawn style */}
            <path
              fill="#FFFFFF"
              d="M0,35 C80,75 180,30 300,65 C420,100 500,40 620,70 C740,100 840,35 960,60 C1080,90 1160,30 1280,65 C1360,90 1400,50 1440,55 L1440,0 L0,0 Z"
            />
          </svg>
        </div>

        {/* Main catalogue content area */}
        <div 
          className="w-full h-full flex flex-col justify-center catalogue-content-area"
          style={{ 
            backgroundColor: '#F8F7F3',
            paddingTop: 'clamp(70px, 11vw, 110px)',
            paddingBottom: 'clamp(70px, 11vw, 110px)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Horizontally scrollable content */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-hidden catalogue-scroll flex items-center"
            style={{ 
              position: 'relative',
            }}
          >
            <div 
              ref={contentRef}
              className="flex items-center gap-8 md:gap-16 lg:gap-24 h-full"
              style={{ 
                minWidth: 'max-content',
                paddingLeft: 'clamp(48px, 8vw, 120px)',
                paddingRight: 'clamp(24px, 4vw, 60px)',
                willChange: 'transform',
                transform: 'translate3d(0, 0, 0)',
                backfaceVisibility: 'hidden',
                perspective: '1000px',
              }}
            >
              {/* Opening text block with graphic */}
              <div 
                className="flex-shrink-0 relative catalogue-text-block"
                style={{ 
                  width: 'clamp(350px, 55vw, 700px)',
                  paddingRight: 'clamp(40px, 8vw, 120px)',
                  paddingTop: '20px',
                  paddingBottom: '20px',
                  paddingLeft: '0',
                }}
              >
                <h2 
                  className="font-heading uppercase catalogue-heading"
                  style={{ 
                    fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                    color: 'var(--color-black)',
                    fontWeight: 'bold',
                    letterSpacing: 'var(--tracking-wide)',
                    lineHeight: '1.1',
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  What's the scene?<br/>
                  <span style={{ color: 'var(--color-primary-red)' }}>No corners cut.</span><br/>
                    Only crusts.
                </h2>
                
                {/* Graphic3 positioned where the red circle was - to the right of the text */}
                <div
                  className="absolute"
                    style={{
                      top: 'calc(100% + -85px)',
                      left: 'clamp(500px, 25vw, 320px)',
                      transform: 'translateZ(0) rotate(8deg)',
                      opacity: 0.7,
                      zIndex: 1,
                      pointerEvents: 'none',
                      contain: 'layout style paint',
                    }}
                >
                    <img
                      src={graphic3}
                      alt="Decorative graphic"
                      className="block catalogue-graphic"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      style={{
                        width: 'clamp(120px, 18vw, 200px)',
                        height: 'auto',
                        filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))',
                        transform: 'translateZ(0)',
                        opacity: imagesLoaded ? 1 : 0,
                        transition: 'opacity 0.3s ease-in-out',
                      }}
                    />
                </div>
              </div>

              {/* Catalogue items with alternating layouts */}
              {catalogueItems.map((item, index) => (
                <React.Fragment key={index}>
                  <div 
                    className="flex-shrink-0 catalogue-item-outer"
                    style={{ 
                      transform: `translate3d(0, ${item.offsetY}, 0) rotate(${item.rotate})`,
                      contain: 'layout style paint',
                    }}
                  >
                    <div 
                      className="flex flex-col items-center catalogue-item-inner"
                      style={{ 
                        width: 'clamp(275px, 35vw, 475px)',
                      }}
                    >
                    {item.layout === 'image-top' ? (
                      <>
                        {/* Image or Video on top */}
                        <div 
                          className="relative catalogue-image-container"
                          style={{
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.18)',
                            backgroundColor: 'transparent',
                            minHeight: item.image === woodFiredImage ? 'clamp(280px, 38vw, 450px)' : 'clamp(225px, 27.5vw, 350px)',
                            display: item.image === woodFiredImage ? 'flex' : 'block',
                            alignItems: item.image === woodFiredImage ? 'center' : 'stretch',
                            justifyContent: item.image === woodFiredImage ? 'center' : 'flex-start',
                            overflow: 'hidden',
                            border: 'none',
                            outline: 'none',
                            isolation: 'isolate',
                          }}
                        >
                          {item.video ? (
                            <LazyVideo
                              src={item.video}
                              poster={doughPoster}
                              still={reduceMotion}
                              className="block object-cover"
                              style={{
                                width: '100%',
                                height: '100%',
                                minHeight: 'clamp(225px, 27.5vw, 350px)',
                                objectFit: 'cover',
                                transform: 'translateZ(0)',
                                contain: 'layout style paint',
                                aspectRatio: '4 / 3',
                                borderRadius: 'var(--radius-lg)',
                              }}
                              onMouseEnter={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1.08)'
                                })
                              }}
                              onMouseLeave={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1)'
                                })
                              }}
                            />
                          ) : (
                            <img
                              src={item.image}
                              alt={`Pizza ${index + 1}`}
                              className="block"
                              loading="lazy"
                              decoding="async"
                              fetchPriority="high"
                              style={{
                                width: item.image === woodFiredImage ? 'auto' : '100%',
                                height: item.image === woodFiredImage ? '100%' : '100%',
                                maxWidth: '100%',
                                maxHeight: item.image === woodFiredImage ? 'clamp(280px, 38vw, 450px)' : 'clamp(225px, 27.5vw, 350px)',
                                objectFit: item.image === woodFiredImage ? 'contain' : 'cover',
                                transform: 'translateZ(0)',
                                contain: 'layout style paint',
                                opacity: imagesLoaded ? 1 : 0,
                                transition: 'opacity 0.3s ease-in-out',
                                aspectRatio: item.image === woodFiredImage ? 'auto' : '4 / 3',
                                border: 'none',
                                outline: 'none',
                                display: 'block',
                              }}
                              onMouseEnter={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1.08)'
                                })
                              }}
                              onMouseLeave={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1)'
                                })
                              }}
                            />
                          )}
                        </div>
                        {/* Text below */}
                        <p 
                          className="font-body text-center mt-6 catalogue-text"
                          style={{
                            fontSize: 'var(--text-lg, 1.25rem)',
                            color: 'var(--color-text-primary)',
                            lineHeight: 'var(--leading-normal)',
                            maxWidth: '95%',
                            marginLeft: 'auto',
                            marginRight: 'auto',
                          }}
                        >
                          {item.text}
                        </p>
                      </>
                    ) : (
                      <>
                        {/* Text on top */}
                        <p 
                          className="font-body text-center mb-6 catalogue-text"
                          style={{
                            fontSize: 'var(--text-lg, 1.25rem)',
                            color: 'var(--color-text-primary)',
                            lineHeight: 'var(--leading-normal)',
                            maxWidth: '95%',
                          }}
                        >
                          {item.text}
                        </p>
                        {/* Image or Video below */}
                        <div 
                          className="relative catalogue-image-container"
                          style={{
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.18)',
                            backgroundColor: 'transparent',
                            minHeight: 'clamp(225px, 27.5vw, 350px)',
                            overflow: 'hidden',
                            border: 'none',
                            outline: 'none',
                            isolation: 'isolate',
                          }}
                        >
                          {item.video ? (
                            <LazyVideo
                              src={item.video}
                              poster={doughPoster}
                              still={reduceMotion}
                              className="block object-cover"
                              style={{
                                width: '100%',
                                height: '100%',
                                minHeight: 'clamp(225px, 27.5vw, 350px)',
                                objectFit: 'cover',
                                transform: 'translateZ(0)',
                                contain: 'layout style paint',
                                aspectRatio: '4 / 3',
                                border: 'none',
                                outline: 'none',
                                display: 'block',
                              }}
                              onMouseEnter={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1.08)'
                                })
                              }}
                              onMouseLeave={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1)'
                                })
                              }}
                            />
                          ) : (
                            <img
                              src={item.image}
                              alt={`Pizza ${index + 1}`}
                              className="block object-cover"
                              loading="lazy"
                              decoding="async"
                              fetchPriority="high"
                              style={{
                                width: '100%',
                                height: '100%',
                                minHeight: 'clamp(225px, 27.5vw, 350px)',
                                objectFit: 'cover',
                                transform: 'translateZ(0)',
                                contain: 'layout style paint',
                                opacity: imagesLoaded ? 1 : 0,
                                transition: 'opacity 0.3s ease-in-out',
                                aspectRatio: '4 / 3',
                                border: 'none',
                                outline: 'none',
                                display: 'block',
                              }}
                              onMouseEnter={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1.08)'
                                })
                              }}
                              onMouseLeave={(e) => {
                                requestAnimationFrame(() => {
                                  e.currentTarget.style.transform = 'translateZ(0) scale(1)'
                                })
                              }}
                            />
                          )}
                        </div>
                      </>
                    )}
                    </div>
                  </div>
                  
                  {/* Decorative graphics between items */}
                  {index < catalogueItems.length - 1 && (
                    <div 
                      className="flex-shrink-0 flex items-center justify-center"
                      style={{
                        width: 'clamp(120px, 15vw, 200px)',
                        transform: `translate3d(0, ${index % 2 === 0 ? '30px' : '-20px'}, 0) rotate(${index % 2 === 0 ? '5deg' : '-3deg'})`,
                        opacity: 0.7,
                        contain: 'layout style paint',
                      }}
                      onMouseEnter={(e) => {
                        requestAnimationFrame(() => {
                          e.currentTarget.style.transform = `translate3d(0, ${index % 2 === 0 ? '30px' : '-20px'}, 0) rotate(${index % 2 === 0 ? '8deg' : '-6deg'}) scale(1.1)`
                          e.currentTarget.style.opacity = '0.9'
                        })
                      }}
                      onMouseLeave={(e) => {
                        requestAnimationFrame(() => {
                          e.currentTarget.style.transform = `translate3d(0, ${index % 2 === 0 ? '30px' : '-20px'}, 0) rotate(${index % 2 === 0 ? '5deg' : '-3deg'}) scale(1)`
                          e.currentTarget.style.opacity = '0.7'
                        })
                      }}
                    >
                      <img
                        src={[graphic4, graphic5, graphic2][index % 3]}
                        alt="Decorative graphic"
                        className="block catalogue-graphic"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        style={{
                          width: '100%',
                          height: 'auto',
                          maxWidth: 'clamp(100px, 12vw, 180px)',
                          filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1))',
                          transform: 'translateZ(0)',
                          opacity: imagesLoaded ? 1 : 0,
                          transition: 'opacity 0.3s ease-in-out',
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}

              {/* End spacer */}
              <div style={{ width: 'clamp(50px, 10vw, 150px)', flexShrink: 0 }} />
            </div>
          </div>

        </div>

        {/* Scroll hint (mobile) — the row moves horizontally as you scroll
            down, which isn't obvious on a phone. Fades out once it's moving. */}
        <div
          ref={scrollHintRef}
          className="catalogue-scroll-hint pointer-events-none"
          aria-hidden="true"
        >
          <span className="catalogue-scroll-hint-label">Scroll</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Bottom organic wavy edge - White wave overlapping from below */}
        <div 
          className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none" 
          style={{ marginBottom: '-1px' }}
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block w-full"
            style={{ height: 'clamp(55px, 9vw, 95px)' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* White background that covers bottom portion */}
            <rect x="0" y="75" width="1440" height="45" fill="#FFFFFF" />
            {/* Organic wavy edge - hand-drawn style */}
            <path
              fill="#FFFFFF"
              d="M0,85 C100,55 200,95 340,60 C480,30 560,80 700,50 C840,25 920,75 1060,45 C1200,20 1280,70 1360,50 C1400,40 1420,60 1440,55 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </div>

      {/* Performance optimization styles */}
      <style>{`
        .catalogue-section {
          height: 350vh;
        }
        
        .catalogue-sticky {
          height: 100vh;
          max-height: 800px;
        }

        .catalogue-scroll-hint {
          display: none;
        }

        @keyframes catalogueScrollNudge {
          0%, 100% { transform: translate(-50%, 0); }
          50%      { transform: translate(-50%, 7px); }
        }
        
        @media (max-width: 768px) {
          .catalogue-section {
            height: 206vh; /* 15% shorter than the previous 242vh */
          }

          .catalogue-scroll-hint {
            display: flex;
            position: absolute;
            left: 50%;
            bottom: clamp(34px, 7vw, 62px);
            z-index: 21;
            align-items: center;
            gap: 6px;
            padding: 6px 14px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.82);
            border: 1.5px solid rgba(229, 36, 19, 0.28);
            color: var(--color-primary-red, #E52413);
            font-family: var(--font-body, 'Lunchbox', sans-serif);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
            opacity: 1;
            transition: opacity 0.25s ease-out;
            animation: catalogueScrollNudge 1.8s ease-in-out infinite;
            will-change: transform, opacity;
          }

          .catalogue-scroll-hint-label {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            line-height: 1;
          }
          
          .catalogue-sticky {
            height: calc(100vh - 100px);
            max-height: none;
            top: 100px !important;
          }
          
          .catalogue-content-area {
            padding-top: clamp(90px, 13vw, 130px) !important;
            padding-bottom: clamp(90px, 13vw, 130px) !important;
          }
        }
        
        .catalogue-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
          contain: layout style paint;
        }
        
        .catalogue-scroll::-webkit-scrollbar {
          display: none;
        }
        
        /* GPU acceleration for smoother scrolling */
        .catalogue-scroll > div {
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
        
        /* Remove any default borders or outlines from images and videos */
        .catalogue-image-container img,
        .catalogue-image-container video {
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
        }
        
        .catalogue-image-container {
          border: none !important;
          outline: none !important;
        }
      `}</style>
    </section>
  )
}

export default Catalogue
