import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'

// Import images
import pizzaPan from '../../assets/pizza-pan-Photoroom.webp'
import verdurePizza from '../../assets/pizza-images-png/07.webp'
import pestoPaneerPizza from '../../assets/pizza-images-png/16.webp'
import smokyPBMPizza from '../../assets/pizza-images-png/10.webp'
import boomSaladPizza from '../../assets/pizza-images-png/11.webp'
import chickenGheeRoastPizza from '../../assets/pizza-images-png/13.webp'
import capreseCalzone from '../../assets/pizza-images-png/03.webp'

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
    id: 7,
    name: 'CHICKEN GHEE ROAST PIZZA',
    tagline: 'Coastal spice, city slice, and lots of cashews.',
    description:
      'Straight from Coastal Karnataka, this is our take on the Ghee Roast. We didn’t skimp on the cashews either.',
    price: 349,
    image: chickenGheeRoastPizza,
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
const MENU_URL = 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'

const FeaturedPizzas: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const autoScrollRef = useRef<number | null>(null)

  const currentPizza = pizzasData[currentIndex]

  // Auto-scroll effect
  useEffect(() => {
    if (autoScrollRef.current) {
      window.clearInterval(autoScrollRef.current)
    }

    autoScrollRef.current = window.setInterval(() => {
      setIsTransitioning(true)
      setCurrentIndex(prev => (prev + 1) % pizzasData.length)
      window.setTimeout(() => setIsTransitioning(false), 400)
    }, AUTO_SCROLL_DURATION)

    return () => {
      if (autoScrollRef.current) {
        window.clearInterval(autoScrollRef.current)
        autoScrollRef.current = null
      }
    }
  }, [currentIndex])

  const handlePrev = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex(prev => (prev - 1 + pizzasData.length) % pizzasData.length)
    setTimeout(() => setIsTransitioning(false), 400)
  }, [isTransitioning])

  const handleNext = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex(prev => (prev + 1) % pizzasData.length)
    setTimeout(() => setIsTransitioning(false), 400)
  }, [isTransitioning])

  const sectionStyle = useMemo(() => ({
    // Pure white, so it runs straight on from the Catalogue's white bottom edge.
    background: 'var(--color-white, #FFFFFF)',
    paddingTop: 'var(--section-padding-y, 80px)', // Reduced padding
    // Extra room so the content clears the red wave into the Ambiance section.
    paddingBottom: 'calc(var(--section-padding-y, 80px) + clamp(48px, 7vw, 104px))',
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
      {/* No top edge: the Catalogue above ends in its own white wave. */}

      <div style={containerStyle}>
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
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />

              {/* Mobile only: the price sits on the pan's handle. The pan is a
                  square image centred in this 1 : 1.2 box, so the handle
                  (70–96% down the image, centred at 52% across) lands at
                  about 78% of the box height. */}
              <div
                key={`price-pan-${currentPizza.id}`}
                className="price-on-pan"
                aria-label={`Price ₹${currentPizza.price}`}
                style={{
                  position: 'absolute',
                  top: '78%',
                  left: '52%',
                  transform: 'translate(-50%, -50%) rotate(-3deg)',
                  zIndex: 3,
                  background: 'var(--color-primary-red, #E52413)',
                  color: 'var(--color-white, #FFFFFF)',
                  padding: '6px 16px',
                  borderRadius: '50% 45% 55% 48% / 48% 52% 45% 55%',
                  border: '2px solid var(--color-white, #FFFFFF)',
                  boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.15rem, 5vw, 1.4rem)',
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                  opacity: isTransitioning ? 0 : 1,
                  transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.1s',
                }}
              >
                ₹{currentPizza.price}
              </div>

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
                  loading="lazy"
                  decoding="async"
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

              {/* Price sticker — overlaid on the pizza's top-right corner */}
              <div
                className="pizza-price-sticker"
                style={{
                  transform: 'rotate(-7deg)',
                  background: 'var(--color-primary-red, #E52413)',
                  color: 'var(--color-white, #FFFFFF)',
                  padding: '16px 24px',
                  borderRadius: '55% 45% 55% 45% / 45% 55% 45% 55%',
                  boxShadow: '0 10px 22px rgba(0, 0, 0, 0.18)',
                  border: '3px solid rgba(255, 255, 255, 0.9)',
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  fontWeight: 900,
                  lineHeight: 1.05,
                  textAlign: 'center',
                  width: 'fit-content',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                <div className="sticker-label" style={{ fontSize: 'clamp(0.7rem, 1.1vw, 1rem)', padding: '0 4px' }}>Menu starting at</div>
                <div className="sticker-price" style={{ fontSize: 'clamp(1.05rem, 1.7vw, 1.5rem)' }}>₹99!</div>
              </div>
            </div>
          </AnimatedSection>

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

              {/* Full menu (Google Drive) */}
              <div className="full-menu-link" style={{ marginTop: 'var(--space-6, 24px)' }}>
                <a
                  href={MENU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-organic btn-secondary px-5 py-2 text-sm"
                  style={{ textDecoration: 'none' }}
                >
                  View Full Menu
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
      
      {/* Bottom uneven edge - red fill (into the red Ambiance section below) */}
      <SectionDivider color="red" position="bottom" />

      {/* CSS for responsive layout */}
      <style>{`
        /* Price sticker sits on the pizza's top-right corner. The pizza is
           inset in the tray box (top 8%, spanning 16%-84% across), so these
           offsets straddle that corner rather than floating above the tray.
           Percentages keep it in place at any width. */
        .pizza-price-sticker {
          position: absolute;
          top: 5%;
          right: 2%;
          z-index: 5;
        }

        /* Hide mobile-only elements on desktop */
        .pizza-name-mobile-only,
        .price-on-pan {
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
          /* The name now sits with the description instead of above the
             image, so this standalone copy is no longer used. */
          .pizza-name-mobile-only {
            display: none !important;
          }
          
          /* The price now sits on the pan's handle, so the separate price
             pill below the description (and its holder) is not shown. */
          .price-on-pan {
            display: block !important;
          }
          
          /* On phones the price is on the pan and the tagline is dropped
             (the description covers it); the name stays, directly above
             the description. */
          .details-inner .pizza-tagline,
          .details-inner .price-container {
            display: none !important;
          }

          .details-inner .pizza-name {
            font-size: clamp(1.5rem, 6.4vw, 1.95rem) !important;
            margin-bottom: var(--space-2, 8px) !important;
            text-align: center;
          }

          /* Smaller price sticker so it competes less with the pizza */
          .pizza-price-sticker {
            padding: 8px 14px !important;
            margin: 0 !important;
          }

          .pizza-price-sticker .sticker-label {
            font-size: 0.7rem !important;
          }

          .pizza-price-sticker .sticker-price {
            font-size: 1.05rem !important;
          }
          
          .featured-pizzas-content {
            grid-template-columns: 1fr !important;
            gap: var(--space-6, 24px) !important;
            display: flex !important;
            flex-direction: column !important;
          }

          .visual-showcase {
            order: 1 !important;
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
            margin-bottom: 0 !important;
          }

          .full-menu-link {
            margin-top: var(--space-4, 16px) !important;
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

