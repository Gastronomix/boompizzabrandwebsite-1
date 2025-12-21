import React, { useEffect, useState, useRef } from 'react'
import heroImage from '../../assets/heroimage.webp'
import handImage from '../../assets/lefthand.webp'
import rightHandImage from '../../assets/righthand.webp'

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const pizzaRef = useRef<HTMLDivElement>(null)
  const handsRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<SVGSVGElement>(null)

  // Optimized scroll handler - only update when section is visible
  useEffect(() => {
    let ticking = false
    let lastScrollY = 0
    let rafId: number | null = null
    
    const handleScroll = () => {
      if (ticking) return
      ticking = true
      
      rafId = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        // Only update if scroll changed significantly (throttle more aggressively)
        if (Math.abs(currentScrollY - lastScrollY) > 5) {
          setScrollY(currentScrollY)
          lastScrollY = currentScrollY
        }
        ticking = false
      })
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  // Pause animations when section is off-screen using IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current || !pizzaRef.current || !handsRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isVisible = entry.isIntersecting && entry.intersectionRatio > 0.1
          
          // Pause/resume pizza rotation
          if (pizzaRef.current) {
            const pizzaImg = pizzaRef.current.querySelector('.pizza-rotate') as HTMLElement
            if (pizzaImg) {
              pizzaImg.style.animationPlayState = isVisible ? 'running' : 'paused'
            }
          }
          
          // Pause/resume hand shake animations
          if (handsRef.current) {
            const handImgs = handsRef.current.querySelectorAll('.hand-shake')
            handImgs.forEach((hand) => {
              (hand as HTMLElement).style.animationPlayState = isVisible ? 'running' : 'paused'
            })
          }
        })
      },
      { threshold: [0, 0.1, 1], rootMargin: '100px' }
    )

    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section 
      id="home"
      ref={sectionRef}
      className="relative bg-primary-red w-full overflow-hidden" 
      style={{ minHeight: '85vh', paddingBottom: '100px' }}
    >
      {/* Background "BOOMBOOMBOOM" text - Subtle watermark effect */}
      {/* Desktop: 4 rows, Mobile: 6 rows with smaller text */}
      
      {/* Row 1 - Top */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '2%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem,20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 2 - Upper middle */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '28%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem,20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 3 - Lower middle */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '54%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem,20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 4 - Bottom (Desktop) / Middle (Mobile) */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '80%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem,20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Additional rows for mobile only */}
      {/* Row 5 - Mobile only */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none md:hidden"
        style={{ zIndex: 1, top: '15%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(4rem, 8vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 6 - Mobile only */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none md:hidden"
        style={{ zIndex: 1, top: '41%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(4rem, 8vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 7 - Mobile only */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none md:hidden"
        style={{ zIndex: 1, top: '67%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(4rem, 8vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      
      {/* Row 8 - Mobile only */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none md:hidden"
        style={{ zIndex: 1, top: '93%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(4rem, 8vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          BOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOMBOOM..
        </h1>
      </div>
      

      {/* Hands container for animation control - Hidden on mobile */}
      <div ref={handsRef} className="hidden md:block">
        {/* Hand reaching from left side - Outside container to align with browser edge */}
        <div 
          className="absolute left-0 hand-container"
          style={{
            zIndex: 25,
            top: '75%',
            transform: 'translateY(-50%)',
            width: 'clamp(276.25px, 34.53125vw, 483.4375px)',
            height: 'auto',
            left: '0'
          }}
        >
          <img
            src={handImage}
            alt="Hand reaching for pizza"
            className="w-full h-full object-contain hand-shake"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              filter: 'drop-shadow(0 5px 20px rgba(0, 0, 0, 0.3))',
              transform: 'translateZ(0)',
              aspectRatio: 'auto',
            }}
          />
        </div>

        {/* Hand reaching from right side - Outside container to align with browser edge */}
        <div 
          className="absolute right-0 hand-container"
          style={{
            zIndex: 25,
            top: '75%',
            transform: 'translateY(-50%)',
            width: 'clamp(276.25px, 34.53125vw, 483.4375px)',
            height: 'auto',
            right: '0'
          }}
        >
          <img
            src={rightHandImage}
            alt="Hand reaching for pizza"
            className="w-full h-full object-contain hand-shake"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              filter: 'drop-shadow(0 5px 20px rgba(0, 0, 0, 0.3))',
              transform: 'translateZ(0)',
              aspectRatio: 'auto',
            }}
          />
        </div>
      </div>

      <div className="container-custom h-full flex flex-col items-center justify-center py-16 md:py-20 relative">
        
        {/* NAMMAAA - Top Text - Behind image */}
        <h1 
          className="font-heading text-white uppercase tracking-wide leading-tight relative z-10"
          style={{ 
            fontSize: 'clamp(3.81225rem, 10.166vw, 7.6245rem)',
            marginBottom: '0.45rem',
            marginTop: '1%',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          NAMMAAA..
        </h1>

        {/* Rotating Pizza Image - Overlaps top text, overlapped by bottom text */}
        <div 
          ref={pizzaRef}
          className="relative pizza-container"
          style={{
            zIndex: 20,
            width: 'clamp(212.5px, 34vw, 382.5px)',
            height: 'clamp(212.5px, 34vw, 382.5px)',
            margin: '-1.275rem 0',
            marginTop: '-2.125rem'
          }}
        >
          <img
            src={heroImage}
            alt="Boom Pizza"
            className="w-full h-full object-contain pizza-rotate"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              filter: 'drop-shadow(0 10px 40px rgba(0, 0, 0, 0.4))',
              transform: 'translateZ(0)',
              aspectRatio: '1 / 1',
            }}
          />
        </div>

        {/* MIAAA - Bottom Text - Overlaps image */}
        <h1 
          className="font-heading text-white uppercase tracking-wide leading-tight relative z-30"
          style={{ 
            fontSize: 'clamp(3.81225rem, 10.166vw, 7.6245rem)',
            marginTop: '-2.125rem',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          MIAAAAA!
        </h1>

        {/* Find Nearby Store CTA */}
        <div className="flex items-center justify-center mt-8 relative z-30">
          <a
            href="#stores"
            className="btn-organic btn-inverted"
            style={{
              fontSize: 'clamp(0.95625rem, 2.125vw, 1.275rem)',
              paddingTop: 'clamp(0.74375rem, 1.0625vw, 1.0625rem)',
              paddingBottom: 'clamp(0.74375rem, 1.0625vw, 1.0625rem)',
              paddingLeft: 'clamp(1.275rem, 2.55vw, 2.125rem)',
              paddingRight: 'clamp(1.275rem, 2.55vw, 2.125rem)',
              fontWeight: '700',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(0.425rem, 0.85vw, 0.6375rem)',
            }}
          >
            <svg
              width="clamp(15.3px, 2.125vw, 20.4px)"
              height="clamp(15.3px, 2.125vw, 20.4px)"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ flexShrink: 0 }}
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                fill="currentColor"
              />
            </svg>
            <span>Find your nearby Boom Pizza</span>
          </a>
        </div>
      </div>

      {/* Animated Wavy Section Divider at bottom - optimized SVG */}
      <div 
        className="absolute bottom-0 left-0 right-0 overflow-hidden" 
        style={{ 
          zIndex: 30,
        }}
      >
        <svg
          ref={waveRef}
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="block h-24 md:h-40"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: `translate3d(${-scrollY * 0.8}px, 0, 0)`,
            width: '200%',
            minWidth: '2000px',
            willChange: 'auto',
          }}
        >
          <path
            fill="#FFFFFF"
            d="M0,50 
               C120,90 240,10 360,50 
               C480,90 600,10 720,50 
               C840,90 960,10 1080,50 
               C1200,90 1320,10 1440,50 
               C1560,90 1680,10 1800,50 
               C1920,90 2040,10 2160,50 
               C2280,90 2400,10 2520,50 
               C2640,90 2760,10 2880,50 
               L2880,120 L0,120 Z"
          />
        </svg>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes pizzaRotate {
          from {
            transform: translateZ(0) rotate(0deg);
          }
          to {
            transform: translateZ(0) rotate(360deg);
          }
        }

        .pizza-rotate {
          animation: pizzaRotate 20s linear infinite;
          will-change: auto;
          backface-visibility: hidden;
        }

        /* Pause animation on hover for better UX */
        .pizza-container:hover .pizza-rotate {
          animation-play-state: paused;
        }

        /* Hand shake/hover animation - Subtle but noticeable */
        @keyframes handShake {
          0%, 100% {
            transform: translate3d(0, -50%, 0) rotate(0deg);
          }
          10% {
            transform: translate3d(-1.5px, -50%, 0) rotate(-0.8deg);
          }
          20% {
            transform: translate3d(1.5px, -50%, 0) rotate(0.8deg);
          }
          30% {
            transform: translate3d(-1px, -50%, 0) rotate(-0.5deg);
          }
          40% {
            transform: translate3d(1px, -50%, 0) rotate(0.5deg);
          }
          50% {
            transform: translate3d(-0.5px, -50%, 0) rotate(-0.3deg);
          }
          60% {
            transform: translate3d(0.5px, -50%, 0) rotate(0.3deg);
          }
          70% {
            transform: translate3d(-1px, -50%, 0) rotate(-0.5deg);
          }
          80% {
            transform: translate3d(1px, -50%, 0) rotate(0.5deg);
          }
          90% {
            transform: translate3d(-0.5px, -50%, 0) rotate(-0.3deg);
          }
        }

        .hand-shake {
          animation: handShake 3s ease-in-out infinite;
          will-change: auto;
          backface-visibility: hidden;
        }

        .hand-container {
          transform: translateZ(0);
        }
      `}</style>
    </section>
  )
}

export default Hero
