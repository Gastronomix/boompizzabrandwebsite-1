import React from 'react'
import ovenVideo from '../../assets/ovenvideo.mp4'
import AnimatedSection from './AnimatedSection'

const BrandDevelopment: React.FC = () => {
  const handleOrderClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const navbarOrderButton = document.getElementById('navbar-order-button') as HTMLButtonElement | null
    if (navbarOrderButton) {
      navbarOrderButton.click()
    }
  }

  return (
    <section className="relative bg-white overflow-hidden" style={{ paddingTop: 'clamp(4rem, 8vw, 8rem)', paddingBottom: 'clamp(4rem, 8vw, 8rem)' }}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Text Content - Left on desktop, top on mobile */}
          <div
            className="order-1 lg:order-1 space-y-6 md:space-y-8"
            style={{
              paddingLeft: 'clamp(1.25rem, 3vw, 2.75rem)',
            }}
          >
            {/* Heading */}
            <AnimatedSection animation="fade-up" delay={0} duration={500}>
              <h2 
                className="font-heading uppercase tracking-wide leading-tight"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  color: 'var(--color-black)',
                  fontWeight: 'bold',
                }}
              >
                Made with Love<br/>
                <span style={{ color: 'var(--color-primary-red)' }}>
                  devoured with joy.
                </span>
              </h2>
            </AnimatedSection>

            {/* Paragraph */}
            <AnimatedSection animation="fade-up" delay={100} duration={500}>
              <p 
                className="font-body leading-relaxed"
                style={{
                  fontSize: 'var(--text-lg, 1.25rem)',
                  color: 'var(--color-text-primary)',
                  lineHeight: '1.65',
                  maxWidth: '600px',
                }}
              >
                Every pizza at Boom Pizza is more than just a meal—it's a delicious adventure 
                crafted with authentic Neapolitan magic! From our wood-fired ovens to hand-stretched 
                dough, we bring the heart of Italy to Bangalore, one slice at a time. Leaving you with nothing to say but{' '}
                <span style={{ color: 'var(--color-primary-red)', whiteSpace: 'nowrap' }}>
                  Nammmaa Miaaa!
                </span>
              </p>
            </AnimatedSection>

            {/* CTAs */}
            <AnimatedSection animation="fade-up" delay={200} duration={500}>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-2">
                {/* Primary CTA */}
                <a
                  href="#stores"
                  className="btn-organic btn-primary"
                  style={{
                    fontSize: 'var(--text-button-md, 1rem)',
                    paddingTop: 'clamp(0.875rem, 1.25vw, 1.125rem)',
                    paddingBottom: 'clamp(0.875rem, 1.25vw, 1.125rem)',
                    paddingLeft: 'clamp(1.25rem, 2.5vw, 2rem)',
                    paddingRight: 'clamp(1.25rem, 2.5vw, 2rem)',
                    fontWeight: '700',
                    letterSpacing: '0.02em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'clamp(0.5rem, 1vw, 0.75rem)',
                    width: 'fit-content',
                    borderRadius: '20% 40% 40% 30% / 35% 55% 50% 50%',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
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

                {/* Secondary CTA */}
                <div className="hidden md:block">
                  <a
                    href="#order"
                    onClick={handleOrderClick}
                    className="btn-organic btn-secondary"
                    style={{
                      fontSize: 'var(--text-button-md, 1rem)',
                      paddingTop: 'clamp(0.875rem, 1.25vw, 1.125rem)',
                      paddingBottom: 'clamp(0.875rem, 1.25vw, 1.125rem)',
                      paddingLeft: 'clamp(1.25rem, 2.5vw, 2rem)',
                      paddingRight: 'clamp(1.25rem, 2.5vw, 2rem)',
                      fontWeight: '700',
                      letterSpacing: '0.02em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'clamp(0.5rem, 1vw, 0.75rem)',
                      width: 'fit-content',
                      borderRadius: '50% 50% 60% 40% / 40% 60% 50% 50%',
                    }}
                  >
                    <span>Order</span>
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
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Video - Right on desktop, bottom on mobile */}
          <AnimatedSection 
            animation="fade-left" 
            delay={150} 
            duration={600}
            className="order-2 lg:order-2 flex items-center justify-center lg:justify-end"
          >
            <div 
              className="relative w-full max-w-[650px] overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
              style={{
                borderRadius: 'var(--radius-2xl)',
                boxShadow: '0 8px 32px rgba(229, 36, 19, 0.18)',
              }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-auto"
                style={{
                  display: 'block',
                  borderRadius: 'var(--radius-2xl)',
                  aspectRatio: '16 / 9',
                  objectFit: 'cover',
                  transform: 'translateZ(0)',
                }}
              >
                <source src={ovenVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

export default BrandDevelopment
