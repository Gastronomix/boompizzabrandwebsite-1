import React, { useMemo, memo } from 'react'
import AnimatedSection from './AnimatedSection'

// Import images
import sourdoughPizza from '../../assets/pizza-images-jpeg/15.webp'
import tiramisu from '../../assets/pizza-images-jpeg/26.webp'
import calzone from '../../assets/pizza-images-jpeg/03.webp'
import whiteTape from '../../assets/white-tape-on-transparent-background-free-png.png'

interface TestimonialData {
  id: number
  image: string
  quote: string
  name: string
  itemType: string
}

// Card positioning config for staggered, playful layout with paper-like edges
const cardConfigs = [
  { 
    offsetY: '-50px', // Higher up
    rotate: '-4.25deg',
    borderRadius: '38px 52px 42px 56px / 48px 44px 54px 40px',
    tapeRotate: '12deg',
    tapeOffsetX: '-18%',
  },
  { 
    offsetY: '70px', // Lower down
    rotate: '5.1deg',
    borderRadius: '54px 40px 58px 44px / 42px 56px 38px 52px',
    tapeRotate: '-15deg',
    tapeOffsetX: '15%',
  },
  { 
    offsetY: '-25px', // Slightly above middle
    rotate: '-3.4deg',
    borderRadius: '44px 58px 38px 50px / 52px 40px 48px 56px',
    tapeRotate: '8deg',
    tapeOffsetX: '-5%',
  },
]

const testimonialsData: TestimonialData[] = [
  {
    id: 1,
    image: sourdoughPizza,
    quote: "The cheese pull is unreal! That blistered crust and light, airy sourdough base—like biting into a cloud wrapped in melted mozzarella.",
    name: "Priya",
    itemType: "Sourdough Pizzas"
  },
  {
    id: 2,
    image: tiramisu,
    quote: "The perfect ending to a perfect meal. Creamy layers, coffee-soaked ladyfingers, velvety mascarpone—I keep coming back just for this!",
    name: "Aryan",
    itemType: "Desserts"
  },
  {
    id: 3,
    image: calzone,
    quote: "That cheesy, gooey filling oozing out with every bite! Golden crust, pillowy soft inside, dipped in marinara—chef's kiss.",
    name: "Trisha",
    itemType: "Calzones"
  }
]

const TestimonialCard: React.FC<{ testimonial: TestimonialData; index: number }> = memo(({ testimonial, index }) => {
  const config = cardConfigs[index % cardConfigs.length]
  
  const cardStyle = useMemo(() => ({
    background: '#FAFAFA',
    borderRadius: config.borderRadius,
    padding: 'var(--space-6, 24px)',
    maxWidth: '360px',
    margin: '0 auto',
    border: '2.5px solid rgba(229, 36, 19, 0.12)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.06)',
    position: 'relative' as const,
  }), [config.borderRadius])

  // More playful, uneven image container borders
  const imageRadii = [
    '22px 28px 24px 32px / 28px 22px 32px 24px',
    '28px 22px 32px 24px / 24px 28px 22px 32px',
    '24px 32px 22px 28px / 26px 24px 30px 28px',
  ]

  const imageContainerStyle = useMemo(() => ({
    borderRadius: imageRadii[index % 3],
    aspectRatio: '4 / 3',
    overflow: 'hidden' as const,
    marginBottom: 'var(--space-5, 20px)',
    contain: 'layout style paint' as const,
    boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.08)',
  }), [index])

  const innerWrapperStyle = useMemo(() => ({
    transform: `translateY(${config.offsetY}) rotate(${config.rotate})`,
    position: 'relative' as const,
    willChange: 'transform',
  }), [config.offsetY, config.rotate])

  const tapeStyle = useMemo(() => ({
    position: 'absolute' as const,
    top: '-65px',
    left: '50%',
    transform: `translateX(calc(-50% + ${config.tapeOffsetX})) rotate(${config.tapeRotate})`,
    width: 'clamp(120px, 24vw, 170px)',
    height: 'auto',
    zIndex: 10,
    pointerEvents: 'none' as const,
    filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.15))',
    opacity: 0.95,
  }), [config.tapeOffsetX, config.tapeRotate])

  return (
    <AnimatedSection
      animation="fade-up"
      delay={index * 150}
      duration={500}
      className="flex flex-col"
    >
      <div className="testimonial-card-wrapper" style={innerWrapperStyle}>
        {/* White Tape on top */}
        <img 
          src={whiteTape} 
          alt="" 
          style={tapeStyle}
          loading="lazy"
          decoding="async"
        />
        
        {/* Testimonial Card - Slightly organic border-radius */}
        <div style={cardStyle}>
        {/* Item Image */}
        <div style={imageContainerStyle}>
          <img
            src={testimonial.image}
            alt={testimonial.itemType}
            className="w-full h-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'low'}
            style={{
              willChange: 'auto',
              backfaceVisibility: 'hidden' as const,
              aspectRatio: '4 / 3',
            }}
          />
        </div>

        {/* Quote */}
        <div style={{ marginBottom: 'var(--space-4, 16px)' }}>
          <p
            className="font-body"
            style={{
              fontSize: 'var(--text-base, 1rem)',
              lineHeight: 'var(--leading-normal, 1.5)',
              color: 'var(--color-text-primary, #000000)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
            }}
          >
            "{testimonial.quote}"
          </p>
        </div>

        {/* Testimonee Info */}
        <div
          style={{
            paddingTop: 'var(--space-4, 16px)',
            marginTop: 'var(--space-2, 8px)',
          }}
        >
          {/* Name */}
          <p
            className="font-heading uppercase"
            style={{
              fontSize: 'var(--text-lg, 1.25rem)',
              fontWeight: 'bold',
              color: 'var(--color-text-primary, #000000)',
              letterSpacing: 'var(--tracking-wide, 0.05em)',
              fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
              marginBottom: 'var(--space-1, 4px)',
            }}
          >
            {testimonial.name}
          </p>
          {/* Item Type */}
          <p
            className="font-body"
            style={{
              fontSize: 'var(--text-sm, 0.875rem)',
              color: 'var(--color-primary-red, #E52413)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
            }}
          >
            On our {testimonial.itemType}
          </p>
        </div>
      </div>
      </div>
    </AnimatedSection>
  )
})

TestimonialCard.displayName = 'TestimonialCard'

const Testimonials: React.FC = () => {
  const testimonials = useMemo(() => testimonialsData, [])

  const sectionStyle = useMemo(() => ({
    background: 'var(--color-white, #FFFFFF)',
    paddingTop: 'var(--section-padding-y, 80px)',
    paddingBottom: 'calc(var(--section-padding-y, 80px) + 40px)',
    zIndex: 2,
    position: 'relative' as const,
    contain: 'layout style' as const,
  }), [])

  const gridStyle = useMemo(() => ({
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    maxWidth: '1200px',
    margin: '0 auto',
    gap: 'clamp(32px, 5vw, 48px)',
    paddingTop: '110px', // Space for tape sticking out
    paddingBottom: '120px', // Space for staggered cards
    paddingLeft: 'var(--space-4, 16px)',
    paddingRight: 'var(--space-4, 16px)',
    contain: 'layout style' as const,
    alignItems: 'start',
  }), [])

  return (
    <section
      id="testimonials"
      className="relative"
      style={sectionStyle}
    >
      <div className="container-custom relative z-10">
        {/* Section Heading */}
        <AnimatedSection
          animation="fade-up"
          delay={0}
          duration={500}
          className="text-center"
          style={{
            marginTop: 'var(--space-18, 64px)',
            marginBottom: 'var(--space-2, 0px)',
          }}
        >
          <h2
            className="font-heading uppercase"
            style={{
              fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
              color: 'var(--color-text-primary, #000000)',
              fontWeight: 'bold',
              letterSpacing: 'var(--tracking-wide, 0.05em)',
              lineHeight: 'var(--leading-tight, 1.1)',
              fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
              marginBottom: 'var(--space-4, 16px)',
            }}
          >
            WHAT THE GANG SAYS
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: '1.625rem',
              color: 'var(--color-primary-red, #E52413)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            Real love from real pizza lovers in Bangalore
          </p>
        </AnimatedSection>

        {/* Testimonials Grid - Staggered Playful Layout */}
        <div
          className="grid testimonials-grid"
          style={gridStyle}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Mobile styles */}
        <style>{`
          @media (max-width: 768px) {
            .testimonials-grid {
              grid-template-columns: 1fr !important;
              padding-top: 80px !important;
              padding-bottom: 60px !important;
              gap: var(--space-8, 32px) !important;
            }
            
            .testimonial-card-wrapper {
              transform: translateY(0) !important;
            }
            
            .testimonial-card-wrapper:nth-child(1) {
              transform: translateY(0) rotate(-2deg) !important;
            }
            
            .testimonial-card-wrapper:nth-child(2) {
              transform: translateY(0) rotate(1.5deg) !important;
            }
            
            .testimonial-card-wrapper:nth-child(3) {
              transform: translateY(0) rotate(-1.5deg) !important;
            }
          }
        `}</style>
      </div>
    </section>
  )
}

export default Testimonials
