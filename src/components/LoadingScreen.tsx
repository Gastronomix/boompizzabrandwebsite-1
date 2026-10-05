import React, { useEffect, useState, useRef, useMemo } from 'react'
import logopng from '../../assets/logopng.webp'

// Hero section images
import heroImage from '../../assets/heroimage.webp'
import leftHand from '../../assets/lefthand.webp'
import rightHand from '../../assets/righthand.webp'

// Pizza images for catalogue and testimonials
import pizza03 from '../../assets/pizza-images-jpeg/03.webp'
import pizza07 from '../../assets/pizza-images-jpeg/07.webp'
import pizza15 from '../../assets/pizza-images-jpeg/15.webp'
import pizza26 from '../../assets/pizza-images-jpeg/26.webp'

// Outlet images
import outlet02 from '../../assets/outlet-images/IMG_20250829_202339.webp'

// Graphics
import graphic1 from '../../assets/graphics/Graphic1.webp'
import graphic2 from '../../assets/graphics/Graphic2.webp'
import graphic3 from '../../assets/graphics/Graphic3.webp'
import graphic4 from '../../assets/graphics/Graphic4.webp'
import graphic5 from '../../assets/graphics/Graphic5.webp'
import graphic6 from '../../assets/graphics/Graphic6.webp'
import graphic7 from '../../assets/graphics/Graphic7.webp'

// Logos
import gastronomixLogo from '../../assets/gastronomix-logo.webp'
import swiggyLogo from '../../assets/swiggy.webp'
import zomatoLogo from '../../assets/square_zomato_logo_new.webp'

// Decorative images
import mushroomsImg from '../../assets/Mushrooms-sm-768x768.webp'
import pizzaDipImg from '../../assets/Pizza-dip-sm-768x768.webp'

// More images for Instagram feed
import moreImage00 from '../../assets/moreimages/unnamed.webp'
import moreImage02 from '../../assets/moreimages/unnamed (2).webp'
import moreImage03 from '../../assets/moreimages/unnamed (3).webp'
import moreImage04 from '../../assets/moreimages/unnamed (4).webp'
import moreImage05 from '../../assets/moreimages/unnamed (5).webp'
import moreImage07 from '../../assets/moreimages/unnamed (7).webp'
import moreImage08 from '../../assets/moreimages/unnamed (8).webp'
import moreImage09 from '../../assets/moreimages/unnamed (9).webp'
import moreImage10 from '../../assets/moreimages/unnamed (10).webp'
import moreImage11 from '../../assets/moreimages/unnamed (11).webp'
import moreImage13 from '../../assets/moreimages/unnamed (13).webp'

// Additional outlet images
import outlet03 from '../../assets/outlet-images/IMG_20250920_182619.webp'
import outlet04 from '../../assets/outlet-images/WhatsApp Image 2025-09-29 at 5.31.13 PM.webp'


interface LoadingScreenProps {
  onLoadingComplete: () => void
}

// Store preloaded images in memory to prevent garbage collection
const imageCache: HTMLImageElement[] = []

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadingComplete }) => {
  const [isExiting, setIsExiting] = useState(false)
  const hasCompletedRef = useRef(false)

  // Priority 1: Hero section images (highest priority)
  const priority1Images = useMemo(() => [
    heroImage,
    leftHand,
    rightHand,
    logopng,
  ], [])

  // Priority 3: Catalogue section images
  const priority3Images = useMemo(() => [
    pizza03,  // Used in catalogue
    pizza07,  // Used in catalogue
    outlet02, // Used in catalogue (outlet01 replaced with video)
    graphic2, // Used in catalogue
    graphic3, // Used in catalogue
    graphic4, // Used in catalogue
    graphic5, // Used in catalogue
  ], [])

  // Priority 4: Testimonials images
  const priority4Images = useMemo(() => [
    pizza15,  // Sourdough pizza testimonial
    pizza26,  // Tiramisu testimonial
    pizza03,  // Calzone testimonial (already in priority 3, but will be cached)
  ], [])

  // Priority 5: Instagram scroll images
  const priority5Images = useMemo(() => [
    moreImage00,
    moreImage02,
    moreImage03,
    moreImage04,
    moreImage05,
    moreImage07,
    moreImage08,
    moreImage09,
    moreImage10,
    moreImage11,
    moreImage13,
    outlet03,
    outlet04,
  ], [])

  // Other images (graphics, logos, decorative) - lower priority
  const otherImages = useMemo(() => [
    graphic1,
    graphic6,
    graphic7,
    gastronomixLogo,
    swiggyLogo,
    zomatoLogo,
    mushroomsImg,
    pizzaDipImg,
  ], [])

  useEffect(() => {
    const startTime = Date.now()
    // The screen is dismissed as soon as the hero images are ready. Everything
    // else keeps preloading behind the revealed page, so the only thing a
    // visitor waits for is what they are about to look at.
    const MIN_LOADING_TIME = 400 // just enough not to flash on a fast connection
    const MAX_LOADING_TIME = 3000 // safety net if the hero images stall
    let criticalRemaining = priority1Images.length
    let revealed = false

    const completeLoading = () => {
      if (hasCompletedRef.current || revealed) return
      revealed = true

      const elapsed = Date.now() - startTime
      const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsed)

      setTimeout(() => {
        if (hasCompletedRef.current) return
        hasCompletedRef.current = true

        // Start exit animation
        setIsExiting(true)

        // Complete after exit animation
        setTimeout(() => {
          onLoadingComplete()
        }, 500)
      }, remainingTime)
    }

    /** Settled = loaded or failed; a broken image must not hold the gate open. */
    const settled = (critical: boolean) => {
      if (!critical) return
      criticalRemaining--
      if (criticalRemaining <= 0) completeLoading()
    }

    const loadImage = (src: string, priority: 'high' | 'low' = 'low', critical = false) => {
      const img = new Image()

      img.onload = () => {
        // Keep image in cache to prevent garbage collection
        imageCache.push(img)
        settled(critical)
      }

      img.onerror = () => settled(critical)
      
      img.src = src
      img.fetchPriority = priority
    }

    // Load in priority order with small delays between batches
    // Priority 1: Hero section images — the only batch that gates the reveal
    priority1Images.forEach((src) => {
      loadImage(src, 'high', true)
    })

    // Videos are deliberately not preloaded here. The <video> elements that
    // need them fetch their own data when they are reached, which keeps the
    // connection free for the images that are actually on screen.

    // Priority 3: Catalogue section images
    setTimeout(() => {
      priority3Images.forEach((src) => {
        loadImage(src, 'high')
      })
    }, 200)

    // Priority 4: Testimonials images (load after catalogue)
    setTimeout(() => {
      priority4Images.forEach((src) => {
        loadImage(src, 'high')
      })
    }, 500)

    // Priority 5: Instagram scroll images (load last, low priority)
    setTimeout(() => {
      priority5Images.forEach((src) => {
        loadImage(src, 'low')
      })
    }, 600)

    // Other images (load in background)
    setTimeout(() => {
      otherImages.forEach((src) => {
        loadImage(src, 'low')
      })
    }, 700)

    // Safety net if a hero image never settles
    const maxTimer = setTimeout(() => {
      if (!hasCompletedRef.current) {
        completeLoading()
      }
    }, MAX_LOADING_TIME)

    return () => {
      clearTimeout(maxTimer)
    }
  }, [onLoadingComplete, priority1Images, priority3Images, priority4Images, priority5Images, otherImages])

  return (
    <div
      className={`loading-screen ${isExiting ? 'exiting' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF5ED 50%, #FFFBF7 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative circles */}
      <div
        className="bg-circle circle-1"
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(229, 36, 19, 0.05)',
          top: '-100px',
          left: '-100px',
        }}
      />
      <div
        className="bg-circle circle-2"
        style={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(229, 36, 19, 0.08)',
          bottom: '-50px',
          right: '-50px',
        }}
      />
      <div
        className="bg-circle circle-3"
        style={{
          position: 'absolute',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(229, 36, 19, 0.04)',
          top: '20%',
          right: '10%',
        }}
      />

      {/* Logo container with animations */}
      <div
        className="logo-wrapper"
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        {/* Pulsing ring behind logo */}
        <div
          className="pulse-ring"
          style={{
            position: 'absolute',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            border: '3px solid rgba(229, 36, 19, 0.2)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div
          className="pulse-ring pulse-ring-2"
          style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            border: '2px solid rgba(229, 36, 19, 0.1)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Logo */}
        <div
          className="logo-container"
          style={{
            position: 'relative',
            zIndex: 2,
          }}
        >
          <img
            src={logopng}
            alt="Boom Pizza"
            className="logo-image"
            style={{
              width: 'clamp(150px, 35vw, 220px)',
              height: 'auto',
            }}
          />
        </div>

        {/* Bouncing dots */}
        <div
          className="dots-container"
          style={{
            display: 'flex',
            gap: '12px',
            marginTop: '20px',
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`bounce-dot dot-${i}`}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: 'var(--color-primary-red, #E52413)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating graphics decorations */}
      <img
        src={graphic1}
        alt=""
        className="floating-graphic graphic-1"
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: 'clamp(60px, 8vw, 100px)',
          height: 'auto',
          opacity: 0.15,
          zIndex: 0,
        }}
      />
      <img
        src={graphic2}
        alt=""
        className="floating-graphic graphic-2"
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '8%',
          width: 'clamp(50px, 7vw, 85px)',
          height: 'auto',
          opacity: 0.12,
          zIndex: 0,
        }}
      />
      <img
        src={graphic3}
        alt=""
        className="floating-graphic graphic-3"
        style={{
          position: 'absolute',
          bottom: '35%',
          left: '3%',
          width: 'clamp(55px, 7.5vw, 90px)',
          height: 'auto',
          opacity: 0.18,
          zIndex: 0,
        }}
      />
      <img
        src={graphic4}
        alt=""
        className="floating-graphic graphic-4"
        style={{
          position: 'absolute',
          top: '22%',
          right: '5%',
          width: 'clamp(45px, 6vw, 75px)',
          height: 'auto',
          opacity: 0.14,
          zIndex: 0,
        }}
      />
      <img
        src={graphic5}
        alt=""
        className="floating-graphic graphic-5"
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '12%',
          width: 'clamp(50px, 7vw, 80px)',
          height: 'auto',
          opacity: 0.16,
          zIndex: 0,
        }}
      />
      <img
        src={graphic6}
        alt=""
        className="floating-graphic graphic-6"
        style={{
          position: 'absolute',
          top: '50%',
          right: '3%',
          width: 'clamp(55px, 7.5vw, 95px)',
          height: 'auto',
          opacity: 0.13,
          zIndex: 0,
        }}
      />
      <img
        src={graphic7}
        alt=""
        className="floating-graphic graphic-7"
        style={{
          position: 'absolute',
          top: '65%',
          left: '8%',
          width: 'clamp(48px, 6.5vw, 78px)',
          height: 'auto',
          opacity: 0.17,
          zIndex: 0,
        }}
      />

      <style>{`
        @keyframes logoEntrance {
          0% {
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
          }
          50% {
            transform: scale(1.1) rotate(3deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        @keyframes logoBounce {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-8px) rotate(-2deg);
          }
          75% {
            transform: translateY(-4px) rotate(2deg);
          }
        }

        @keyframes pulseRing {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.3;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 0;
          }
        }

        @keyframes dotBounce {
          0%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-15px);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(10deg);
          }
        }

        @keyframes circleFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(10px, -10px) scale(1.05);
          }
        }

        @keyframes fadeOut {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(1.1);
          }
        }

        .loading-screen {
          animation: none;
        }

        .loading-screen.exiting {
          animation: fadeOut 0.5s ease-out forwards;
        }

        .logo-image {
          animation: logoEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
                     logoBounce 2s ease-in-out 0.8s infinite;
        }

        .pulse-ring {
          animation: pulseRing 2s ease-out infinite;
        }

        .pulse-ring-2 {
          animation: pulseRing 2s ease-out 0.5s infinite;
        }

        .bounce-dot {
          animation: dotBounce 1.4s ease-in-out infinite;
        }

        .dot-0 {
          animation-delay: 0s;
        }

        .dot-1 {
          animation-delay: 0.2s;
        }

        .dot-2 {
          animation-delay: 0.4s;
        }

        .floating-graphic {
          animation: float 4s ease-in-out infinite;
          pointer-events: none;
        }

        .graphic-1 {
          animation-delay: 0s;
        }

        .graphic-2 {
          animation-delay: 0.8s;
        }

        .graphic-3 {
          animation-delay: 0.4s;
        }

        .graphic-4 {
          animation-delay: 1.2s;
        }

        .graphic-5 {
          animation-delay: 0.6s;
        }

        .graphic-6 {
          animation-delay: 1s;
        }

        .graphic-7 {
          animation-delay: 0.3s;
        }

        .bg-circle {
          animation: circleFloat 4s ease-in-out infinite;
        }

        .circle-1 {
          animation-delay: 0s;
        }

        .circle-2 {
          animation-delay: 1.5s;
        }

        .circle-3 {
          animation-delay: 0.8s;
        }

        /* Prevent graphics overlap on smaller screens */
        @media (max-width: 768px) {
          .floating-graphic {
            width: clamp(40px, 6vw, 65px) !important;
          }
          
          .graphic-1 {
            top: 8% !important;
            left: 2% !important;
          }
          
          .graphic-2 {
            bottom: 15% !important;
            right: 3% !important;
          }
          
          .graphic-3 {
            bottom: 30% !important;
            left: 1% !important;
          }
          
          .graphic-4 {
            top: 18% !important;
            right: 2% !important;
          }
          
          .graphic-5 {
            bottom: 10% !important;
            left: 8% !important;
          }
          
          .graphic-6 {
            top: 45% !important;
            right: 1% !important;
          }
          
          .graphic-7 {
            top: 60% !important;
            left: 5% !important;
          }
        }

        @media (max-width: 480px) {
          /* Hide some graphics on very small screens to prevent overlap */
          .graphic-3,
          .graphic-5,
          .graphic-7 {
            display: none;
          }
          
          .graphic-1 {
            top: 10% !important;
            left: 5% !important;
          }
          
          .graphic-2 {
            bottom: 15% !important;
            right: 5% !important;
          }
          
          .graphic-4 {
            top: 20% !important;
            right: 5% !important;
          }
          
          .graphic-6 {
            top: 50% !important;
            right: 5% !important;
          }
        }
      `}</style>
    </div>
  )
}

export default LoadingScreen

