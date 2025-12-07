import React, { useEffect, useState } from 'react'
import heroImage from '../../assets/heroimage.png'
import handImage from '../../assets/lefthand.png'
import rightHandImage from '../../assets/righthand.png'
import swiggyLogo from '../../assets/swiggy.png'
import zomatoLogo from '../../assets/square_zomato_logo_new.png'

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative bg-primary-red w-full overflow-hidden" style={{ minHeight: '85vh', paddingBottom: '100px' }}>
      {/* Background "NAMMAMI" text - Subtle watermark effect - 4 evenly spaced rows */}
      {/* Row 1 - Top */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '2%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem, 20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          NAAAAAAAAAAA..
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
            fontSize: 'clamp(10rem, 20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          NAMMAMIAAAAAAAAAAAAAAAAAAAAAAAAAAAAA..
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
            fontSize: 'clamp(10rem, 20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          NAMMAMIAAAAAAAAAAAAAAAAAAAAAAAAAAAAA..
        </h1>
      </div>
      
      {/* Row 4 - Bottom */}
      <div 
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ zIndex: 1, top: '80%' }}
      >
        <h1 
          className="font-heading uppercase tracking-wide leading-tight"
          style={{ 
            fontSize: 'clamp(10rem, 20vw, 18rem)',
            color: 'rgba(200, 20, 10, 0.31)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}
        >
          NAMMAMIAAAAAAAAAAAAAAAAAAAAAAAAAAAAA..
        </h1>
      </div>
      

      {/* Hand reaching from left side - Outside container to align with browser edge */}
      <div 
        className="absolute left-0 hand-container"
        style={{
          zIndex: 25,
          top: '75%',
          transform: 'translateY(-50%)',
          width: 'clamp(325px, 40.625vw, 568.75px)',
          height: 'auto',
          left: '0'
        }}
      >
        <img
          src={handImage}
          alt="Hand reaching for pizza"
          className="w-full h-full object-contain hand-shake"
          style={{
            filter: 'drop-shadow(0 5px 20px rgba(0, 0, 0, 0.3))'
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
          width: 'clamp(325px, 40.625vw, 568.75px)',
          height: 'auto',
          right: '0'
        }}
      >
        <img
          src={rightHandImage}
          alt="Hand reaching for pizza"
          className="w-full h-full object-contain hand-shake"
          style={{
            filter: 'drop-shadow(0 5px 20px rgba(0, 0, 0, 0.3))'
          }}
        />
      </div>

      <div className="container-custom h-full flex flex-col items-center justify-center py-16 md:py-20 relative">
        
        {/* NAMMAAA - Top Text - Behind image */}
        <h1 
          className="font-heading text-white uppercase tracking-wide leading-tight relative z-10"
          style={{ 
            fontSize: 'clamp(4.485rem, 11.96vw, 8.97rem)',
            marginBottom: '-1.5rem',
            marginTop: '1%',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          NAMMAAA..
        </h1>

        {/* Rotating Pizza Image - Overlaps top text, overlapped by bottom text */}
        <div 
          className="relative pizza-container"
          style={{
            zIndex: 20,
            width: 'clamp(250px, 40vw, 450px)',
            height: 'clamp(250px, 40vw, 450px)',
            margin: '-1.5rem 0',
            marginTop: '-2.5rem'
          }}
        >
          <img
            src={heroImage}
            alt="Boom Pizza"
            className="w-full h-full object-contain pizza-rotate"
            style={{
              filter: 'drop-shadow(0 10px 40px rgba(0, 0, 0, 0.4))'
            }}
          />
        </div>

        {/* MIAAA - Bottom Text - Overlaps image */}
        <h1 
          className="font-heading text-white uppercase tracking-wide leading-tight relative z-30"
          style={{ 
            fontSize: 'clamp(4.485rem, 11.96vw, 8.97rem)',
            marginTop: '-2.5rem',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          MIAAAAA!
        </h1>

        {/* Delivery Platform Logos */}
        <div className="flex items-center gap-6 justify-center mt-8 relative z-30">
          <a
            href="#"
            className="delivery-logo-link"
            aria-label="Order on Swiggy"
          >
            <img
              src={swiggyLogo}
              alt="Swiggy"
              className="delivery-logo"
              style={{
                width: 'clamp(42px, 5.6vw, 63px)',
                height: 'auto',
                borderRadius: '24px',
                transition: 'all 0.3s ease'
              }}
            />
          </a>
          <a
            href="#"
            className="delivery-logo-link"
            aria-label="Order on Zomato"
          >
            <img
              src={zomatoLogo}
              alt="Zomato"
              className="delivery-logo"
              style={{
                width: 'clamp(42px, 5.6vw, 63px)',
                height: 'auto',
                borderRadius: '24px',
                transition: 'all 0.3s ease'
              }}
            />
          </a>
        </div>
      </div>

      {/* Animated Wavy Section Divider at bottom - smooth wave that moves as you scroll */}
      <div 
        className="absolute bottom-0 left-0 right-0 overflow-hidden" 
        style={{ 
          zIndex: 30,
        }}
      >
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="block h-24 md:h-40"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: `translateX(${-scrollY * 1.2}px)`,
            width: '400%',
            minWidth: '4000px',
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
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .pizza-rotate {
          animation: pizzaRotate 20s linear infinite;
        }

        /* Pause animation on hover for better UX */
        .pizza-container:hover .pizza-rotate {
          animation-play-state: paused;
        }

        /* Hand shake/hover animation - Subtle but noticeable */
        @keyframes handShake {
          0%, 100% {
            transform: translateY(-50%) translateX(0) rotate(0deg);
          }
          10% {
            transform: translateY(-50%) translateX(-1.5px) rotate(-0.8deg);
          }
          20% {
            transform: translateY(-50%) translateX(1.5px) rotate(0.8deg);
          }
          30% {
            transform: translateY(-50%) translateX(-1px) rotate(-0.5deg);
          }
          40% {
            transform: translateY(-50%) translateX(1px) rotate(0.5deg);
          }
          50% {
            transform: translateY(-50%) translateX(-0.5px) rotate(-0.3deg);
          }
          60% {
            transform: translateY(-50%) translateX(0.5px) rotate(0.3deg);
          }
          70% {
            transform: translateY(-50%) translateX(-1px) rotate(-0.5deg);
          }
          80% {
            transform: translateY(-50%) translateX(1px) rotate(0.5deg);
          }
          90% {
            transform: translateY(-50%) translateX(-0.5px) rotate(-0.3deg);
          }
        }

        .hand-shake {
          animation: handShake 3s ease-in-out infinite;
        }

        /* Delivery logo hover effects */
        .delivery-logo-link {
          display: inline-block;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .delivery-logo-link:hover {
          transform: scale(1.15) translateY(-3px);
        }

        .delivery-logo-link:active {
          transform: scale(1.05);
        }

        .delivery-logo {
          filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2));
        }

        .delivery-logo-link:hover .delivery-logo {
          filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
        }
      `}</style>
    </section>
  )
}

export default Hero
