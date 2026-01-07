import React, { useState } from 'react'
import graphic1 from '../../assets/graphics/Graphic1.webp'
import graphic6 from '../../assets/graphics/Graphic6.webp'
import AnimatedSection from './AnimatedSection'
import FranchiseModal from './FranchiseModal'

const Franchise: React.FC = () => {
  const [isFranchiseModalOpen, setIsFranchiseModalOpen] = useState(false)
  return (
    <section 
      id="franchise"
      className="relative bg-white overflow-hidden"
      style={{
        paddingTop: 'var(--section-padding-y, 80px)',
        paddingBottom: 'var(--section-padding-y, 80px)',
        borderTop: 'none',
        borderBottom: 'none',
      }}
    >
      {/* Left Side Graphic */}
      <AnimatedSection
        animation="fade-right"
        delay={200}
        duration={600}
        className="absolute left-0 pointer-events-none hidden md:block"
        style={{
          zIndex: 1,
          top: '50%',
          transform: 'translateY(-50%) rotate(-12deg)',
          width: 'clamp(80px, 12vw, 180px)',
          left: 'clamp(10px, 3vw, 40px)',
        }}
      >
        <img
          src={graphic1}
          alt="Decorative graphic"
          className="block w-full h-auto"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{
            filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1))',
            transform: 'translateZ(0)',
            opacity: 0.75,
            aspectRatio: 'auto',
          }}
        />
      </AnimatedSection>

      {/* Right Side Graphic */}
      <AnimatedSection
        animation="fade-left"
        delay={200}
        duration={600}
        className="absolute right-0 pointer-events-none hidden md:block"
        style={{
          zIndex: 1,
          top: '50%',
          transform: 'translateY(-50%) rotate(12deg)',
          width: 'clamp(80px, 12vw, 180px)',
          right: 'clamp(10px, 3vw, 40px)',
        }}
      >
        <img
          src={graphic6}
          alt="Decorative graphic"
          className="block w-full h-auto"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{
            filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1))',
            transform: 'translateZ(0)',
            opacity: 0.75,
            aspectRatio: 'auto',
          }}
        />
      </AnimatedSection>

      <div className="container-custom relative z-10">
        <div 
          className="flex flex-col items-center text-center"
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            gap: 'var(--space-6, 24px)',
          }}
        >
          {/* Heading - 2 lines, centered */}
          <AnimatedSection animation="fade-up" delay={0} duration={500}>
            <h2 
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                color: 'var(--color-text-primary, #000000)',
                fontWeight: 'bold',
                letterSpacing: 'var(--tracking-wide, 0.05em)',
                lineHeight: 'var(--leading-tight, 1.1)',
                marginBottom: 'var(--space-4, 16px)',
              }}
            >
              <div>Ready to bring the boom to your community?</div>
              <div 
                className="font-body"
                style={{ 
                  color: 'var(--color-primary-red, #E52413)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                }}
              >
                Let's make it happen.
              </div>
            </h2>
          </AnimatedSection>

          {/* Short paragraph */}
          <AnimatedSection animation="fade-up" delay={100} duration={500}>
            <p 
              className="font-body"
              style={{
                fontSize: 'var(--text-lg, 1.25rem)',
                color: 'var(--color-text-primary, #000000)',
                lineHeight: 'var(--leading-normal, 1.5)',
                maxWidth: '600px',
                marginBottom: 'var(--space-2, 8px)',
                fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
              }}
            >
              Join the Boom Pizza family and bring authentic Neapolitan wood-fired pizza to your neighborhood. We're looking for passionate partners who share our commitment to quality and community.
            </p>
          </AnimatedSection>

          {/* Franchise CTA Button */}
          <AnimatedSection animation="fade-up" delay={200} duration={500}>
            <div style={{ marginTop: 'var(--space-4, 16px)' }}>
              <button
                onClick={() => setIsFranchiseModalOpen(true)}
                className="btn-organic btn-primary"
                style={{
                  fontSize: 'var(--text-lg, 1.25rem)',
                  paddingTop: 'var(--space-4, 16px)',
                  paddingBottom: 'var(--space-4, 16px)',
                  paddingLeft: 'var(--space-8, 32px)',
                  paddingRight: 'var(--space-8, 32px)',
                  fontWeight: '700',
                  letterSpacing: '0.02em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-3, 12px)',
                  width: 'fit-content',
                  borderRadius: '40% 60% 55% 45% / 55% 45% 60% 40%',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                  transition: 'all var(--duration-normal, 0.3s) var(--ease-bounce)',
                  cursor: 'pointer',
                  border: 'none',
                  background: 'var(--color-primary-red, #E52413)',
                  color: 'var(--color-white, #FFFFFF)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.3))'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <span>Become a Franchise Partner</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ flexShrink: 0 }}
                >
                  <path
                    d="M9 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Franchise Modal */}
      <FranchiseModal
        isOpen={isFranchiseModalOpen}
        onClose={() => setIsFranchiseModalOpen(false)}
      />
    </section>
  )
}

export default Franchise
