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
    offsetY: '-45px', // Increased by 12% from -40px
    rotate: '-4.25deg',
    borderRadius: '34px 47px 38px 50px / 43px 39px 48px 36px', // Increased by 12%
    tapeRotate: '12deg',
    tapeOffsetX: '-18%',
  },
  { 
    offsetY: '63px', // Increased by 12% from 56px
    rotate: '5.1deg',
    borderRadius: '48px 36px 52px 39px / 38px 50px 34px 47px', // Increased by 12%
    tapeRotate: '-15deg',
    tapeOffsetX: '15%',
  },
  { 
    offsetY: '-22px', // Increased by 12% from -20px
    rotate: '-3.4deg',
    borderRadius: '39px 52px 34px 45px / 47px 36px 43px 50px', // Increased by 12%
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
    padding: 'calc(var(--space-6, 24px) * 0.896)', // Increased by 12% from 0.8
    maxWidth: '323px', // Increased by 12% from 288px
    margin: '0 auto',
    border: '2px solid rgba(229, 36, 19, 0.12)',
    boxShadow: '0 10px 32px rgba(0, 0, 0, 0.1), 0 3px 10px rgba(0, 0, 0, 0.06)',
    position: 'relative' as const,
  }), [config.borderRadius])

  // More playful, uneven image container borders (increased by 12%)
  const imageRadii = useMemo(() => [
    '20px 25px 21px 29px / 25px 20px 29px 21px',
    '25px 20px 29px 21px / 21px 25px 20px 29px',
    '21px 29px 20px 25px / 24px 21px 27px 25px',
  ], [])

  const imageContainerStyle = useMemo(() => ({
    borderRadius: imageRadii[index % 3],
    aspectRatio: '4 / 3',
    overflow: 'hidden' as const,
    marginBottom: 'calc(var(--space-5, 20px) * 0.896)', // Increased by 12% from 0.8
    contain: 'layout style paint' as const,
    boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.08)',
  }), [index, imageRadii])

  const innerWrapperStyle = useMemo(() => ({
    transform: `translateY(${config.offsetY}) rotate(${config.rotate})`,
    position: 'relative' as const,
    willChange: 'transform',
  }), [config.offsetY, config.rotate])

  const tapeStyle = useMemo(() => ({
    position: 'absolute' as const,
    top: '-58px', // Increased by 12% from -52px
    left: '50%',
    transform: `translateX(calc(-50% + ${config.tapeOffsetX})) rotate(${config.tapeRotate})`,
    width: 'clamp(108px, 21.5vw, 152px)', // Increased by 12% from 96px/136px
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
          className="testimonial-tape"
          style={tapeStyle}
          loading="lazy"
          decoding="async"
        />
        
        {/* Testimonial Card - Slightly organic border-radius */}
        <div className="testimonial-card" style={cardStyle}>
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
        <div style={{ marginBottom: 'calc(var(--space-4, 16px) * 0.896)' }}>
          <p
            className="font-body testimonial-quote"
            style={{
              fontSize: 'var(--text-lg, 1.25rem)',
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
            paddingTop: 'calc(var(--space-4, 16px) * 0.896)',
            marginTop: 'calc(var(--space-2, 8px) * 0.896)',
          }}
        >
          {/* Name */}
          <p
            className="font-heading uppercase"
            style={{
              fontSize: 'calc(var(--text-lg, 1.25rem) * 0.896)', // Increased by 12% from 0.8
              fontWeight: 'bold',
              color: 'var(--color-text-primary, #000000)',
              letterSpacing: 'var(--tracking-wide, 0.05em)',
              fontFamily: 'var(--font-heading, "Crossfit Bold", sans-serif)',
              marginBottom: 'calc(var(--space-1, 4px) * 0.896)',
            }}
          >
            {testimonial.name}
          </p>
          {/* Item Type */}
          <p
            className="font-body"
            style={{
              fontSize: 'calc(var(--text-sm, 0.875rem) * 0.896)', // Increased by 12% from 0.8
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
    borderTop: 'none',
    borderBottom: 'none',
  }), [])

  const gridStyle = useMemo(() => ({
    gridTemplateColumns: 'repeat(auto-fit, minmax(269px, 1fr))', // Increased by 12% from 240px
    maxWidth: '1200px',
    margin: '0 auto',
    gap: 'clamp(29px, 4.5vw, 43px)', // Increased by 12% from 26px/38px
    paddingTop: '60px',
    paddingBottom: '108px', // Increased by 12% from 96px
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
            marginTop: 'var(--space-8, 32px)', // Reduced from 64px to bring closer
            marginBottom: 'var(--space-4, 16px)', // Added margin to separate from cards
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
              marginBottom: 'var(--space-3, 12px)', // Reduced spacing
            }}
          >
            WHAT THE GANG SAYS
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: 'var(--text-tagline, 1.625rem)',
              color: 'var(--color-primary-red, #E52413)',
              fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
              maxWidth: '500px',
              margin: '0 auto',
              marginBottom: 'var(--space-2, 8px)', // Reduced spacing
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
              padding-top: 40px !important;
              padding-bottom: 54px !important; /* Increased by 12% from 48px */
              gap: calc(var(--space-8, 32px) * 0.896) !important; /* Increased by 12% from 0.8 */
            }

            /* Smaller cards on phones: about 15% narrower, with the text,
               padding and tape scaled down to match. */
            .testimonial-card {
              max-width: 275px !important;
              padding: 16px !important;
            }

            .testimonial-quote {
              font-size: 1.05rem !important;
            }

            .testimonial-tape {
              width: 96px !important;
              top: -44px !important;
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
