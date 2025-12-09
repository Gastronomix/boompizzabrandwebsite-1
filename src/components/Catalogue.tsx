import React, { useEffect, useRef, useState } from 'react'

// Import images from assets (JPEG only)
import pizza01 from '../../assets/pizza-images-jpeg/03.jpg'
import pizza02 from '../../assets/pizza-images-jpeg/07.jpg'
import outlet01 from '../../assets/outlet-images/IMG_20250720_190905.jpg'
import outlet02 from '../../assets/outlet-images/IMG_20250829_202339.jpg'

interface CatalogueItem {
  image: string
  text: string
  layout: 'image-top' | 'text-top'
  offsetY: string // For uneven positioning
  rotate: string // Slight rotation for organic feel
}

const catalogueItems: CatalogueItem[] = [
  {
    image: pizza01,
    text: "Wood-fired to perfection, every single time.",
    layout: 'image-top',
    offsetY: '20px',
    rotate: '-2deg',
  },
  {
    image: outlet01,
    text: "Fresh dough stretched by hand, never rolled.",
    layout: 'text-top',
    offsetY: '-15px',
    rotate: '1.5deg',
  },
  {
    image: pizza02,
    text: "Toppings that actually taste like something.",
    layout: 'image-top',
    offsetY: '35px',
    rotate: '-1deg',
  },
  {
    image: outlet02,
    text: "Made with love, served with attitude.",
    layout: 'text-top',
    offsetY: '5px',
    rotate: '2.5deg',
  },
]

const Catalogue: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const scrollContainer = scrollContainerRef.current
    if (!section || !scrollContainer) return

    let ticking = false

    const handleScroll = () => {
      if (ticking) return
      ticking = true

      requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const sectionTop = rect.top
        const sectionHeight = rect.height
        const windowHeight = window.innerHeight
        
        // Calculate max horizontal scroll
        const maxScrollLeft = scrollContainer.scrollWidth - scrollContainer.clientWidth
        
        // Check if section is in the "lock zone"
        const shouldLock = sectionTop <= 0 && sectionTop > -(sectionHeight - windowHeight)
        
        if (shouldLock && maxScrollLeft > 0) {
          // Calculate progress through the section (0 to 1)
          const progress = Math.abs(sectionTop) / (sectionHeight - windowHeight)
          const clampedProgress = Math.max(0, Math.min(1, progress))
          setScrollProgress(clampedProgress)
          
          // Set horizontal scroll based on vertical scroll progress
          scrollContainer.scrollLeft = clampedProgress * maxScrollLeft
        }
        
        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative"
      style={{ 
        height: '200vh',
      }}
    >
      {/* Sticky container */}
      <div 
        className="sticky top-0 left-0 w-full overflow-hidden"
        style={{ 
          height: '100vh',
          maxHeight: '800px',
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
          className="w-full h-full flex flex-col justify-center"
          style={{ 
            backgroundColor: '#F8F7F3',
            paddingTop: 'clamp(70px, 11vw, 110px)',
            paddingBottom: 'clamp(70px, 11vw, 110px)',
          }}
        >
          {/* Horizontally scrollable content */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-x-auto overflow-y-hidden catalogue-scroll flex items-center"
            style={{ 
              scrollBehavior: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div 
              className="flex items-center gap-8 md:gap-16 lg:gap-24 h-full"
              style={{ 
                minWidth: 'max-content',
                paddingLeft: 'clamp(48px, 8vw, 120px)',
                paddingRight: 'clamp(24px, 4vw, 60px)',
              }}
            >
              {/* Opening text block */}
              <div 
                className="flex-shrink-0 flex items-center"
                style={{ 
                  width: 'clamp(350px, 55vw, 700px)',
                  paddingRight: 'clamp(40px, 8vw, 120px)',
                  paddingTop: '20px',
                  paddingBottom: '20px',
                  paddingLeft: '0',
                }}
              >
                <h2 
                  className="font-heading uppercase"
                  style={{ 
                    fontSize: 'clamp(2rem, 5vw, 4rem)',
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
              </div>

              {/* Catalogue items with alternating layouts */}
              {catalogueItems.map((item, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 flex flex-col items-center"
                  style={{ 
                    width: 'clamp(275px, 35vw, 475px)',
                    transform: `translateY(${item.offsetY}) rotate(${item.rotate})`,
                    transition: 'transform var(--duration-slow) var(--ease-organic)',
                  }}
                >
                  {item.layout === 'image-top' ? (
                    <>
                      {/* Image on top */}
                      <div 
                        className="relative overflow-hidden"
                        style={{
                          borderRadius: 'var(--radius-lg)',
                          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.18)',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={`Pizza ${index + 1}`}
                          className="block object-cover"
                          style={{
                            width: 'clamp(250px, 31.25vw, 425px)',
                            height: 'auto',
                            maxHeight: 'clamp(225px, 27.5vw, 350px)',
                            transition: 'transform var(--duration-normal) var(--ease-bounce)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.08)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)'
                          }}
                        />
                      </div>
                      {/* Text below */}
                      <p 
                        className="font-body text-center mt-6"
                        style={{
                          fontSize: 'clamp(1.25rem, 2.5vw, 1.6875rem)',
                          color: 'var(--color-text-primary)',
                          lineHeight: 'var(--leading-normal)',
                          maxWidth: '90%',
                        }}
                      >
                        {item.text}
                      </p>
                    </>
                  ) : (
                    <>
                      {/* Text on top */}
                      <p 
                        className="font-body text-center mb-6"
                        style={{
                          fontSize: 'clamp(1.25rem, 2.5vw, 1.6875rem)',
                          color: 'var(--color-text-primary)',
                          lineHeight: 'var(--leading-normal)',
                          maxWidth: '90%',
                        }}
                      >
                        {item.text}
                      </p>
                      {/* Image below */}
                      <div 
                        className="relative overflow-hidden"
                        style={{
                          borderRadius: 'var(--radius-lg)',
                          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.18)',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={`Pizza ${index + 1}`}
                          className="block object-cover"
                          style={{
                            width: 'clamp(250px, 31.25vw, 425px)',
                            height: 'auto',
                            maxHeight: 'clamp(225px, 27.5vw, 350px)',
                            transition: 'transform var(--duration-normal) var(--ease-bounce)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.08)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)'
                          }}
                        />
                      </div>
                    </>
                  )}
                </div>
              ))}

              {/* End spacer */}
              <div style={{ width: 'clamp(50px, 10vw, 150px)', flexShrink: 0 }} />
            </div>
          </div>

          {/* Scroll progress indicator */}
          <div className="flex justify-center items-center gap-3 mt-4 px-6">
            <div 
              className="h-1 rounded-full overflow-hidden"
              style={{ 
                width: 'clamp(120px, 20vw, 200px)',
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
              }}
            >
              <div 
                className="h-full rounded-full transition-all duration-100"
                style={{ 
                  width: `${scrollProgress * 100}%`,
                  backgroundColor: 'var(--color-primary-red)',
                }}
              />
            </div>
            <span 
              className="font-body"
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'rgba(0, 0, 0, 0.4)',
              }}
            >
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>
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

      {/* Hide scrollbar styles */}
      <style>{`
        .catalogue-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        
        .catalogue-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default Catalogue
