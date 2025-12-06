import React, { useEffect, useState } from 'react'
import SectionDivider from './SectionDivider'
import heroImage from '../../assets/heroimage.png'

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
      <div className="container-custom h-full flex flex-col items-center justify-center py-16 md:py-20 relative">
        
        {/* NAMMAAA - Top Text - Behind image */}
        <h1 
          className="font-heading text-white uppercase tracking-wide leading-tight relative z-10"
          style={{ 
            fontSize: 'clamp(3.45rem, 9.2vw, 6.9rem)',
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
            fontSize: 'clamp(3.45rem, 9.2vw, 6.9rem)',
            marginTop: '-2.5rem',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          MIAAA..
        </h1>
      </div>

      {/* Animated Wavy Section Divider at bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0" 
        style={{ 
          zIndex: 30,
          transform: `translateY(${scrollY * 0.1}px)`
        }}
      >
        <SectionDivider color="white" position="bottom" />
      </div>

      {/* CSS Animation for Pizza Rotation */}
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
      `}</style>
    </section>
  )
}

export default Hero
