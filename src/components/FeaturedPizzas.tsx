import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'

// Import images
import pizzaPan from '../../assets/pizza-pan-Photoroom.png'
import verdurePizza from '../../assets/pizza-images-png/07.png'
import margheritaPizza from '../../assets/heroimage.png'
import pestoPaneerPizza from '../../assets/pizza-images-png/16.png'
import smokyPBMPizza from '../../assets/pizza-images-png/10.png'
import boomSaladPizza from '../../assets/pizza-images-png/11.png'
import desiButterChickenPizza from '../../assets/pizza-images-png/15.png'
import chickenGheeRoastPizza from '../../assets/pizza-images-png/13.png'
import cheesyGarlicBread from '../../assets/pizza-images-png/02.png'
import capreseCalzone from '../../assets/pizza-images-png/03.png'

interface PizzaData {
  id: number
  name: string
  tagline: string
  description: string
  price: number
  image: string
}

const pizzasData: PizzaData[] = [
  {
    id: 1,
    name: 'VERDURE PIZZA',
    tagline: 'All the colours of the garden on one crust.',
    description:
      'A veggie explosion—broccoli, peppers, tomatoes, and cilantro pesto drizzle for the final punch.',
    price: 299,
    image: verdurePizza,
  },
  {
    id: 2,
    name: 'MARGHERITA PIZZA',
    tagline: 'The classic that proves less really is more.',
    description:
      'Tomatoes, basil, and cheese—the holy trinity of pizza, straight from the wood-fired oven.',
    price: 199,
    image: margheritaPizza,
  },
  {
    id: 3,
    name: 'PESTO PANEER PIZZA',
    tagline: 'Paneer, pesto, and pure chaos—in the best way.',
    description:
      'Basil pesto, paneer, sun-dried tomatoes & olives—a desi-Italian power move.',
    price: 299,
    image: pestoPaneerPizza,
  },
  {
    id: 4,
    name: 'SMOKY PBM PIZZA',
    tagline: 'Paneer Butter Masala, officially promoted to main character.',
    description:
      'Paneer Butter Masala, but on a pizza. Smoky, creamy, and totally addictive—like the curry you lick clean, but with crispy edges.',
    price: 325,
    image: smokyPBMPizza,
  },
  {
    id: 5,
    name: 'BOOM SALAD PIZZA',
    tagline: 'Technically a salad. Emotionally, a full-blown cheat meal.',
    description:
      'Adding one green leaf to anything turns it into a salad. This is a salad, just with a tad bit more burrata and parmesan.',
    price: 425,
    image: boomSaladPizza,
  },
  {
    id: 6,
    name: 'DESI BUTTER CHICKEN PIZZA',
    tagline: 'Your comfort curry, now on crispy sourdough.',
    description:
      'Comforting and smoky Butter Chicken to soothe your soul? This pizza is the answer. Comes with red paprika to add the right kick.',
    price: 339,
    image: desiButterChickenPizza,
  },
  {
    id: 7,
    name: 'CHICKEN GHEE ROAST PIZZA',
    tagline: 'Coastal spice, city slice, and lots of cashews.',
    description:
      'Straight from Coastal Karnataka, this is our take on the Ghee Roast. We didn’t skimp on the cashews either.',
    price: 349,
    image: chickenGheeRoastPizza,
  },
  {
    id: 8,
    name: 'CHEESY GARLIC BREAD',
    tagline: 'Garlic bread, but make it dangerously cheesy.',
    description:
      'Like the classic, but cheesier. Because restraint is overrated—and garlic deserves a spotlight.',
    price: 129,
    image: cheesyGarlicBread,
  },
  {
    id: 9,
    name: 'CAPRESE CALZONE',
    tagline: 'All the Caprese vibes, secretly smuggled into a pocket.',
    description:
      'Marinara, fresh mozzarella, and basil wrapped up like a love letter from Naples—sealed warm and melty.',
    price: 149,
    image: capreseCalzone,
  },
]

// Playful arrow button component
const NavArrow: React.FC<{
  direction: 'left' | 'right'
  onClick: () => void
  disabled?: boolean
}> = ({ direction, onClick, disabled }) => {
  const isLeft = direction === 'left'
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="nav-arrow-btn"
      style={{
        width: 'clamp(48px, 8vw, 72px)',
        height: 'clamp(48px, 8vw, 72px)',
        borderRadius: isLeft 
          ? '45% 55% 50% 50% / 55% 45% 55% 45%' 
          : '55% 45% 50% 50% / 45% 55% 45% 55%',
        background: 'var(--color-primary-red, #E52413)',
        border: 'none',
        cursor: disabled ? 'default' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: disabled ? 0.4 : 1,
        transform: `rotate(${isLeft ? '-3deg' : '3deg'})`,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = `rotate(${isLeft ? '-3deg' : '3deg'}) scale(1.1)`
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${isLeft ? '-3deg' : '3deg'}) scale(1)`
      }}
      aria-label={isLeft ? 'Previous pizza' : 'Next pizza'}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          transform: isLeft ? 'rotate(180deg)' : 'none',
        }}
      >
        <path
          d="M9 6L15 12L9 18"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

// Auto-scroll duration in milliseconds
const AUTO_SCROLL_DURATION = 5000

// Progress dot indicator component with timer
const ProgressDotIndicator: React.FC<{
  total: number
  current: number
  progress: number // 0 to 1
  onSelect: (index: number) => void
}> = ({ total, current, progress, onSelect }) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-3, 12px)',
        justifyContent: 'center',
        marginBottom: 'var(--space-6, 24px)',
      }}
    >
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === current
        const dotWidth = isActive ? 48 : 12
        
        return (
          <button
            key={index}
            onClick={() => onSelect(index)}
            style={{
              position: 'relative',
              width: `${dotWidth}px`,
              height: '12px',
              borderRadius: isActive ? '20px 24px 22px 26px / 50%' : '50%',
              background: 'rgba(229, 36, 19, 0.25)',
              border: 'none',
              cursor: 'pointer',
              transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-radius 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: `rotate(${(index - 1) * 5}deg)`,
              overflow: 'hidden',
              padding: 0,
            }}
            aria-label={`Go to pizza ${index + 1}`}
          >
            {/* Progress fill for active dot */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: isActive ? `${progress * 100}%` : '0%',
                background: 'var(--color-primary-red, #E52413)',
                borderRadius: 'inherit',
                transition: isActive ? 'none' : 'width 0.3s ease',
              }}
            />
          </button>
        )
      })}
    </div>
  )
}

const FeaturedPizzas: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef(0)
  const lastTimeRef = useRef(Date.now())

  const currentPizza = pizzasData[currentIndex]

  // Reset progress timer
  const resetProgress = useCallback(() => {
    setProgress(0)
    progressRef.current = 0
    lastTimeRef.current = Date.now()
  }, [])

  // Auto-scroll effect
  useEffect(() => {
    let animationId: number

    const animate = () => {
      const now = Date.now()
      const delta = now - lastTimeRef.current
      lastTimeRef.current = now

      progressRef.current += delta / AUTO_SCROLL_DURATION

      if (progressRef.current >= 1) {
        // Auto-advance to next pizza (loop back to first)
        setIsTransitioning(true)
        setCurrentIndex(prev => (prev + 1) % pizzasData.length)
        setTimeout(() => setIsTransitioning(false), 400)
        progressRef.current = 0
      }

      setProgress(progressRef.current)
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [currentIndex])

  const handlePrev = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex(prev => (prev - 1 + pizzasData.length) % pizzasData.length)
    resetProgress()
    setTimeout(() => setIsTransitioning(false), 400)
  }, [isTransitioning, resetProgress])

  const handleNext = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex(prev => (prev + 1) % pizzasData.length)
    resetProgress()
    setTimeout(() => setIsTransitioning(false), 400)
  }, [isTransitioning, resetProgress])

  const handleDotSelect = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return
    setIsTransitioning(true)
    setCurrentIndex(index)
    resetProgress()
    setTimeout(() => setIsTransitioning(false), 400)
  }, [currentIndex, isTransitioning, resetProgress])

  const sectionStyle = useMemo(() => ({
    background: 'var(--color-offwhite, #FFFBF7)', // Off-white background
    paddingTop: 'var(--section-padding-y, 80px)', // Reduced padding
    paddingBottom: 'var(--section-padding-y, 80px)', // Reduced padding
    position: 'relative' as const,
    overflow: 'hidden' as const,
  }), [])

  const containerStyle = useMemo(() => ({
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 var(--space-6, 24px)',
  }), [])

  return (
    <section
      id="featured-pizzas"
      style={sectionStyle}
    >
      {/* Top uneven edge - white fill (from white section above) */}
      <SectionDivider color="white" position="top" />
      
      <div style={containerStyle}>
        {/* Section Heading */}
        <AnimatedSection animation="fade-up" delay={0} duration={500} className="section-heading-wrapper">
          <h2
            className="font-heading uppercase"
            style={{
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              color: 'var(--color-primary-red, #E52413)',
              fontWeight: 'bold',
              letterSpacing: 'var(--tracking-wide, 0.05em)',
              lineHeight: '1.1',
              textAlign: 'center',
              marginBottom: 'var(--space-8, 32px)',
              fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
            }}
          >
            THE HALL OF FLAME
          </h2>
        </AnimatedSection>
        
        {/* Mobile-only Pizza Name - Above image */}
        <h3
          key={`name-mobile-${currentPizza.id}`}
          className="font-heading uppercase pizza-name-mobile-only"
          style={{
            fontSize: 'clamp(1.8rem, 5.4vw, 2.7rem)',
            color: 'var(--color-primary-red, #E52413)',
            fontWeight: 'bold',
            letterSpacing: 'var(--tracking-wide, 0.05em)',
            lineHeight: '1.1',
            fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
            marginBottom: 'var(--space-4, 16px)',
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'none',
            textAlign: 'center',
          }}
        >
          {currentPizza.name}
        </h3>
        
        {/* Main Content - Left/Right Split */}
        <div
          className="featured-pizzas-content"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(24px, 5vw, 80px)',
            alignItems: 'center',
          }}
        >
          {/* LEFT SIDE - Visual Showcase */}
          <AnimatedSection
            animation="fade-right"
            delay={100}
            duration={600}
            className="visual-showcase"
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Pizza Tray with Pizza */}
            <div
              className="tray-container"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '520px',
                aspectRatio: '1 / 1.2',
              }}
            >
              {/* Wooden Tray */}
              <img
                src={pizzaPan}
                alt="Wooden pizza tray"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />

              {/* Pizza on Tray */}
              <div
                className="pizza-image-container"
                style={{
                  position: 'absolute',
                  top: '8%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '68%',
                  aspectRatio: '1 / 1',
                }}
              >
                <img
                  key={currentPizza.id}
                  src={currentPizza.image}
                  alt={currentPizza.name}
                  className="pizza-image"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '50%',
                    opacity: isTransitioning ? 0 : 1,
                    transform: isTransitioning ? 'scale(0.9) rotate(-10deg)' : 'scale(1) rotate(0deg)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
              </div>

              {/* Navigation Arrows - Positioned on tray */}
              <div
                className="nav-controls"
                style={{
                  position: 'absolute',
                  bottom: '28%',
                  left: '0',
                  right: '0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0 5%',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ pointerEvents: 'auto' }}>
                  <NavArrow
                    direction="left"
                    onClick={handlePrev}
                  />
                </div>
                <div style={{ pointerEvents: 'auto' }}>
                  <NavArrow
                    direction="right"
                    onClick={handleNext}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Mobile-only Tagline and Price - Below image */}
          <div className="mobile-tagline-price-container" style={{ display: 'none' }}>
            {/* Mobile-only Tagline - Below image, black color */}
            <p
              key={`tagline-mobile-${currentPizza.id}`}
              className="font-body pizza-tagline-mobile-only"
              style={{
                fontSize: 'clamp(1.215rem, 2.7vw, 1.6875rem)',
                lineHeight: '1.4',
                color: 'var(--color-text-primary, #000000)',
                fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                marginBottom: 'var(--space-4, 16px)',
                maxWidth: '100%',
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.03s',
                textAlign: 'center',
              }}
            >
              {currentPizza.tagline}
            </p>
            
            {/* Mobile-only Price - Below tagline */}
            <div
              key={`price-mobile-${currentPizza.id}`}
              className="price-container-mobile-only"
              style={{
                display: 'inline-block',
                background: 'var(--color-primary-red, #E52413)',
                padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 28px)',
                borderRadius: '50% 45% 55% 48% / 48% 52% 45% 55%',
                transform: 'rotate(1deg)',
                opacity: isTransitioning ? 0 : 1,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
              }}
            >
              <span
                className="font-body"
                style={{
                  fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)',
                  color: 'var(--color-white, #FFFFFF)',
                  fontWeight: 800,
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  letterSpacing: '0.02em',
                }}
              >
                ₹{currentPizza.price}
              </span>
            </div>
          </div>

          {/* RIGHT SIDE - Pizza Details */}
          <AnimatedSection
            animation="fade-left"
            delay={200}
            duration={600}
            className="pizza-details"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingRight: 'var(--space-8, 32px)',
            }}
          >
            <div
              className="details-inner"
              style={{
                position: 'relative',
                transform: 'rotate(-1deg)',
              }}
            >
              {/* Pizza Name - Will be moved above image on mobile via CSS order */}
              <h3
                key={`name-${currentPizza.id}`}
                className="font-heading uppercase pizza-name pizza-name-mobile-top"
                style={{
                  fontSize: 'clamp(2.25rem, 6.3vw, 4.5rem)',
                  color: 'var(--color-primary-red, #E52413)',
                  fontWeight: 'bold',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: '1',
                  fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
                  marginBottom: 'var(--space-3, 12px)',
                  opacity: isTransitioning ? 0 : 1,
                  transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {currentPizza.name}
              </h3>

              {/* Tagline/Subheading */}
              <p
                key={`tagline-${currentPizza.id}`}
                className="font-body pizza-tagline"
                style={{
                  fontSize: 'clamp(1.215rem, 2.7vw, 1.6875rem)',
                  lineHeight: '1.4',
                  color: 'var(--color-primary-red, #E52413)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  marginBottom: 'var(--space-6, 24px)',
                  maxWidth: '500px',
                  opacity: isTransitioning ? 0 : 1,
                  transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.03s',
                }}
              >
                {currentPizza.tagline}
              </p>

              {/* Description */}
              <p
                key={`desc-${currentPizza.id}`}
                className="font-body pizza-description"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                  lineHeight: '1.6',
                  color: 'var(--color-text-primary, #000000)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  marginBottom: 'var(--space-8, 32px)',
                  maxWidth: '450px',
                  opacity: isTransitioning ? 0 : 1,
                  transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.05s',
                }}
              >
                {currentPizza.description}
              </p>

              {/* Price */}
              <div
                key={`price-${currentPizza.id}`}
                className="price-container"
                style={{
                  display: 'inline-block',
                  background: 'var(--color-primary-red, #E52413)',
                  padding: 'var(--space-4, 16px) var(--space-8, 32px)',
                  borderRadius: '50% 45% 55% 48% / 48% 52% 45% 55%',
                  transform: 'rotate(2deg)',
                  opacity: isTransitioning ? 0 : 1,
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
                }}
              >
                <span
                  className="font-body"
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    color: 'var(--color-white, #FFFFFF)',
                    fontWeight: 800,
                    fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                    letterSpacing: '0.02em',
                  }}
                >
                  ₹{currentPizza.price}
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
      
      {/* Bottom uneven edge - white fill (to white section below) */}
      <SectionDivider color="white" position="bottom" />

      {/* CSS for responsive layout */}
      <style>{`
        /* Hide mobile-only elements on desktop */
        .pizza-name-mobile-only,
        .mobile-tagline-price-container,
        .pizza-tagline-mobile-only,
        .price-container-mobile-only {
          display: none;
        }
        
        /* Tablet and below */
        @media (max-width: 1024px) {
          .featured-pizzas-content {
            gap: clamp(20px, 4vw, 48px) !important;
          }
          
          .pizza-details {
            padding-right: var(--space-4, 16px) !important;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .section-heading-wrapper {
            display: none !important;
          }
          
          /* Show mobile-only pizza name */
          .pizza-name-mobile-only {
            display: block !important;
            margin-bottom: var(--space-4, 16px) !important;
          }
          
          /* Show mobile-only tagline and price container below image */
          .mobile-tagline-price-container {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            margin-top: var(--space-4, 16px) !important;
            order: 3 !important;
          }
          
          .pizza-tagline-mobile-only {
            display: block !important;
            margin-bottom: var(--space-4, 16px) !important;
            color: var(--color-text-primary, #000000) !important;
          }
          
          .price-container-mobile-only {
            display: inline-block !important;
          }
          
          /* Hide pizza name, tagline, description, and price inside details-inner on mobile */
          .details-inner .pizza-name,
          .details-inner .pizza-tagline,
          .details-inner .pizza-description,
          .details-inner .price-container {
            display: none !important;
          }
          
          .featured-pizzas-content {
            grid-template-columns: 1fr !important;
            gap: var(--space-6, 24px) !important;
            display: flex !important;
            flex-direction: column !important;
          }

          .pizza-name-mobile-only {
            order: 0 !important;
          }

          .visual-showcase {
            order: 1 !important;
          }
          
          .mobile-tagline-price-container {
            order: 2 !important;
          }

          .pizza-details {
            order: 3 !important;
            text-align: center;
            padding-right: 0 !important;
            padding-left: 0 !important;
          }

          .details-inner {
            transform: rotate(0deg) !important;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .pizza-tagline {
            text-align: center;
            max-width: 100% !important;
            margin-bottom: var(--space-4, 16px) !important;
          }

          .pizza-description {
            text-align: center;
            max-width: 100% !important;
            margin-bottom: var(--space-6, 24px) !important;
          }

          .tray-container {
            max-width: 340px !important;
          }

          .nav-controls {
            bottom: 22% !important;
            padding: 0 2% !important;
          }
        }

        /* Small mobile */
        @media (max-width: 480px) {
          .tray-container {
            max-width: 272px !important;
          }

          .nav-arrow-btn {
            width: 44px !important;
            height: 44px !important;
          }
        }

        /* Hover effect for arrows */
        .nav-arrow-btn:hover:not(:disabled) {
          transform: scale(1.1);
        }

        .nav-arrow-btn:active:not(:disabled) {
          transform: scale(0.95);
        }
      `}</style>
    </section>
  )
}

export default FeaturedPizzas

