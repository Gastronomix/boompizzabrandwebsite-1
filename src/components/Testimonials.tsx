import React, { useMemo, memo } from 'react'
import AnimatedSection from './AnimatedSection'

// Import images
import sourdoughPizza from '../../assets/pizza-images-jpeg/15.webp'
import tiramisu from '../../assets/pizza-images-jpeg/26.webp'
import calzone from '../../assets/pizza-images-jpeg/03.webp'

interface TestimonialData {
  id: number
  image: string
  quote: string
  name: string
  itemType: string
}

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
  const cardStyle = useMemo(() => ({
    background: '#FAFAFA',
    borderRadius: 'var(--radius-xl, 48px)',
    padding: 'var(--space-6, 24px)',
    maxWidth: '360px',
    margin: '0 auto',
    border: '2px solid rgba(229, 36, 19, 0.08)',
    contain: 'layout style paint' as const,
  }), [])

  const imageContainerStyle = useMemo(() => ({
    borderRadius: 'var(--radius-md, 20px)',
    aspectRatio: '4 / 3',
    overflow: 'hidden' as const,
    marginBottom: 'var(--space-5, 20px)',
    contain: 'layout style paint' as const,
  }), [])

  const transformStyle = useMemo(() => ({
    transform: index === 1 ? 'translateY(var(--space-6, 24px))' : 'none',
  }), [index])

  return (
    <AnimatedSection
      animation="fade-up"
      delay={index * 150}
      duration={500}
      className="flex flex-col"
      style={transformStyle}
    >
      {/* Testimonial Card - Using standard large border-radius */}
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
            borderTop: '2px solid rgba(229, 36, 19, 0.1)',
            paddingTop: 'var(--space-4, 16px)',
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
    </AnimatedSection>
  )
})

TestimonialCard.displayName = 'TestimonialCard'

const Testimonials: React.FC = () => {
  const testimonials = useMemo(() => testimonialsData, [])

  const sectionStyle = useMemo(() => ({
    background: 'var(--color-white, #FFFFFF)',
    paddingTop: 'var(--section-padding-y, 80px)',
    paddingBottom: 'var(--section-padding-y, 80px)',
    zIndex: 2,
    position: 'relative' as const,
    contain: 'layout style' as const,
  }), [])

  const gridStyle = useMemo(() => ({
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    maxWidth: '1200px',
    margin: '0 auto',
    gap: 'var(--space-8, 32px)',
    contain: 'layout style' as const,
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
            marginBottom: 'var(--space-16, 64px)',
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

        {/* Testimonials Grid - Staggered Layout */}
        <div
          className="grid"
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
      </div>
    </section>
  )
}

export default Testimonials
