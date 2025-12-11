import React, { useMemo } from 'react'

// Import all moreimages (ALL must be included)
import moreImage00 from '../../assets/moreimages/unnamed.webp'
import moreImage01 from '../../assets/moreimages/unnamed (1).webp'
import moreImage02 from '../../assets/moreimages/unnamed (2).webp'
import moreImage03 from '../../assets/moreimages/unnamed (3).webp'
import moreImage04 from '../../assets/moreimages/unnamed (4).webp'
import moreImage05 from '../../assets/moreimages/unnamed (5).webp'
import moreImage06 from '../../assets/moreimages/unnamed (6).webp'
import moreImage07 from '../../assets/moreimages/unnamed (7).webp'
import moreImage08 from '../../assets/moreimages/unnamed (8).webp'
import moreImage09 from '../../assets/moreimages/unnamed (9).webp'
import moreImage10 from '../../assets/moreimages/unnamed (10).webp'
import moreImage11 from '../../assets/moreimages/unnamed (11).webp'
import moreImage12 from '../../assets/moreimages/unnamed (12).webp'
import moreImage13 from '../../assets/moreimages/unnamed (13).webp'
import moreImage14 from '../../assets/moreimages/unnamed (14).webp'
import moreImage15 from '../../assets/moreimages/unnamed (15).webp'

// Import outlet images
import outlet01 from '../../assets/outlet-images/IMG_20250720_190905.jpg'
import outlet02 from '../../assets/outlet-images/IMG_20250829_202339.jpg'
import outlet03 from '../../assets/outlet-images/IMG_20250920_182619.jpg'
import outlet04 from '../../assets/outlet-images/WhatsApp Image 2025-09-29 at 5.31.13 PM.jpeg'

// Import pizza images (only specified ones: 1, 3, 15, 7, 10, 12, 13, 17, 23)
import pizza01 from '../../assets/pizza-images-jpeg/01.jpg'
import pizza03 from '../../assets/pizza-images-jpeg/03.jpg'
import pizza07 from '../../assets/pizza-images-jpeg/07.jpg'
import pizza10 from '../../assets/pizza-images-jpeg/10.jpg'
import pizza12 from '../../assets/pizza-images-jpeg/12.jpg'
import pizza13 from '../../assets/pizza-images-jpeg/13.jpg'
import pizza15 from '../../assets/pizza-images-jpeg/15.jpg'
import pizza17 from '../../assets/pizza-images-jpeg/17.jpg'
import pizza23 from '../../assets/pizza-images-jpeg/23.jpg'

// Instagram Icon Component
const InstagramIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
  >
    <path
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
      fill="currentColor"
    />
  </svg>
)

// Better random number generator using multiple seeds
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

// Enhanced shuffle with Fisher-Yates algorithm ensuring no consecutive duplicates
const shuffleArray = <T,>(array: T[]): T[] => {
  if (array.length <= 1) return [...array]
  
  const shuffled: T[] = []
  const available = [...array]
  let lastItem: T | null = null
  
  // Use a combination of array length and a prime number for better seed distribution
  const baseSeed = array.length * 137 + 7919
  
  // Shuffle the available array first
  for (let pass = 0; pass < 3; pass++) {
    for (let i = available.length - 1; i > 0; i--) {
      const seed = baseSeed + i * 17 + pass * 23
      const j = Math.floor(seededRandom(seed) * (i + 1))
      ;[available[i], available[j]] = [available[j], available[i]]
    }
  }
  
  // Build shuffled array ensuring no consecutive duplicates
  while (available.length > 0) {
    let found = false
    
    // Try to find an item that's different from the last one
    for (let i = 0; i < available.length; i++) {
      if (available[i] !== lastItem) {
        shuffled.push(available[i])
        lastItem = available[i]
        available.splice(i, 1)
        found = true
        break
      }
    }
    
    // If all remaining items are the same as last, we have to use one anyway
    // (this handles edge cases where there are many duplicates)
    if (!found && available.length > 0) {
      shuffled.push(available[0])
      lastItem = available[0]
      available.splice(0, 1)
    }
  }
  
  return shuffled
}

// Image style variations for organic feel
interface ImageStyle {
  size: number // width/height in px
  offsetY: number // vertical offset
  rotation: number // rotation in degrees
  scale: number // additional scale
}

const getImageStyle = (index: number): ImageStyle => {
  // Use seeded random for consistent styles
  const seed = index * 13.37
  const random1 = seededRandom(seed)
  const random2 = seededRandom(seed + 1)
  const random3 = seededRandom(seed + 2)
  const random4 = seededRandom(seed + 3)
  
  // Different size variations (260-340px range)
  const sizeVariations = [260, 280, 300, 320, 340]
  const size = sizeVariations[Math.floor(random1 * sizeVariations.length)]
  
  // Vertical offset (-30 to +30 px)
  const offsetY = (random2 - 0.5) * 60
  
  // Slight rotation (-4 to +4 degrees)
  const rotation = (random3 - 0.5) * 8
  
  // Slight scale variation (0.95 to 1.05)
  const scale = 0.95 + random4 * 0.1
  
  return { size, offsetY, rotation, scale }
}

const InstagramFeed: React.FC = () => {
  // All moreimages (ALL must be included)
  const moreImages = [
    moreImage00, moreImage01, moreImage02, moreImage03,
    moreImage04, moreImage05, moreImage06, moreImage07,
    moreImage08, moreImage09, moreImage10, moreImage11,
    moreImage12, moreImage13, moreImage14, moreImage15,
  ]

  // Outlet images
  const outletImages = [
    outlet01, outlet02, outlet03, outlet04,
  ]

  // Pizza images (only specified ones: 1, 3, 15, 7, 10, 12, 13, 17, 23)
  const pizzaImages = [
    pizza01, pizza03, pizza15, pizza07,
    pizza10, pizza12, pizza13, pizza17, pizza23,
  ]

  // Create randomized mixed array with better randomization
  const shuffledImages = useMemo(() => {
    // Combine all images
    const allImages = [
      ...moreImages,
      ...outletImages,
      ...pizzaImages,
    ]
    
    // Shuffle with enhanced randomization ensuring no consecutive duplicates
    const shuffled = shuffleArray(allImages)
    
    // Ensure the last and first items are different for seamless loop
    if (shuffled.length > 1 && shuffled[0] === shuffled[shuffled.length - 1]) {
      // Find a different item to swap with the last one
      for (let i = shuffled.length - 2; i > 0; i--) {
        if (shuffled[i] !== shuffled[0] && shuffled[i] !== shuffled[shuffled.length - 1]) {
          ;[shuffled[shuffled.length - 1], shuffled[i]] = [shuffled[i], shuffled[shuffled.length - 1]]
          break
        }
      }
    }
    
    return shuffled
  }, [])

  // Duplicate images for seamless loop, ensuring no repeat at the boundary
  const duplicatedImages = useMemo(() => {
    const duplicated = [...shuffledImages, ...shuffledImages]
    
    // Double-check the boundary between first and second set
    if (duplicated.length > 1 && duplicated[shuffledImages.length - 1] === duplicated[shuffledImages.length]) {
      // If there's a repeat at the boundary, swap the first item of second set
      for (let i = shuffledImages.length + 1; i < duplicated.length; i++) {
        if (duplicated[i] !== duplicated[shuffledImages.length - 1]) {
          ;[duplicated[shuffledImages.length], duplicated[i]] = [duplicated[i], duplicated[shuffledImages.length]]
          break
        }
      }
    }
    
    return duplicated
  }, [shuffledImages])

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'var(--color-primary-red, #E52413)',
        paddingTop: 'var(--space-12, 48px)',
        paddingBottom: 'var(--space-12, 48px)',
        position: 'relative',
      }}
    >
      {/* Scrolling Images Container */}
      <div
        className="relative"
        style={{
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          height: '380px', // Increased to accommodate varied sizes and offsets
        }}
      >
        {/* Scrolling Images Strip */}
        <div
          className="instagram-scroll-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 'fit-content',
            height: '100%',
            gap: 'var(--space-5, 20px)',
            animation: 'scrollHorizontal 120s linear infinite', // Slower scrolling
            paddingTop: '40px',
            paddingBottom: '40px',
          }}
        >
          {duplicatedImages.map((image, index) => {
            const style = getImageStyle(index)
            return (
              <div
                key={index}
                className="flex-shrink-0 instagram-image-container"
                style={{
                  width: `${style.size}px`,
                  height: `${style.size}px`,
                  borderRadius: 'var(--radius-lg, 32px)',
                  overflow: 'hidden',
                  boxShadow: '0 6px 24px rgba(0, 0, 0, 0.25)',
                  position: 'relative',
                  contain: 'layout style paint',
                  transform: `translate3d(0, ${style.offsetY}px, 0) rotate(${style.rotation}deg) scale(${style.scale})`,
                  transition: 'transform 0.3s ease',
                }}
              >
                <img
                  src={image}
                  alt={`Instagram post ${(index % shuffledImages.length) + 1}`}
                  loading={index < 10 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Overlay Box - Bottom Right */}
      <div
        className="absolute instagram-overlay"
        style={{
          bottom: 'var(--space-4, 16px)',
          right: 'var(--space-4, 16px)',
          zIndex: 'var(--z-overlay, 300)',
          maxWidth: 'calc(100% - var(--space-8, 32px))',
        }}
      >
        <div
          style={{
            background: 'var(--color-white, #FFFFFF)',
            padding: 'var(--space-4, 16px)',
            borderRadius: 'var(--radius-lg, 32px)',
            boxShadow: 'var(--shadow-lg, 0 8px 32px rgba(0, 0, 0, 0.2))',
            border: '3px solid var(--color-white, #FFFFFF)',
            maxWidth: '400px',
          }}
        >
          {/* Certified Organic Text */}
          <p
            className="font-body"
            style={{
              fontSize: 'var(--text-base, 1rem)',
              color: 'var(--color-text-primary, #000000)',
              lineHeight: 'var(--leading-normal, 1.5)',
              marginBottom: 'var(--space-4, 16px)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
            }}
          >
            This Instagram Feed is Certified organic, like the rest
          </p>

          {/* Follow Us Link */}
          <a
            href="https://www.instagram.com/boompizza_india/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3"
            style={{
              textDecoration: 'none',
              color: 'var(--color-text-primary, #000000)',
              transition: 'all var(--duration-normal, 0.3s) var(--ease-default)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
              e.currentTarget.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <InstagramIcon
              style={{
                width: '24px',
                height: '24px',
                color: 'currentColor',
                flexShrink: 0,
              }}
            />
            <span
              className="font-body"
              style={{
                fontSize: 'var(--text-lg, 1.25rem)',
                fontWeight: 'bold',
                fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
              }}
            >
              Follow us
            </span>
          </a>
        </div>
      </div>

      {/* CSS Animation for Smooth Scrolling */}
      <style>{`
        @keyframes scrollHorizontal {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .instagram-scroll-container {
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000px;
        }

        .instagram-image-container {
          will-change: auto;
          backface-visibility: hidden;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .instagram-scroll-container {
            height: 280px;
            padding-top: 30px;
            padding-bottom: 30px;
          }

          /* Adjust overlay box for mobile */
          .instagram-overlay {
            bottom: var(--space-3, 12px) !important;
            right: var(--space-3, 12px) !important;
            max-width: calc(100% - var(--space-6, 24px)) !important;
          }

          .instagram-overlay > div {
            padding: var(--space-3, 12px) !important;
          }

          .instagram-overlay p {
            font-size: var(--text-sm, 0.875rem) !important;
            margin-bottom: var(--space-3, 12px) !important;
          }

          .instagram-overlay a span {
            font-size: var(--text-base, 1rem) !important;
          }
        }
      `}</style>
    </section>
  )
}

export default InstagramFeed

