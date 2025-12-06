import { useState } from 'react'
import Button from './components/Button'
import Card from './components/Card'
import Section from './components/Section'
import SectionDivider from './components/SectionDivider'

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="bg-white">
        <div className="container-custom">
          <h1 className="text-hero mb-6">BOOM PIZZA</h1>
          <p className="text-xl text-body mb-8 max-w-content">
            Authentic Neapolitan-style wood-fired pizzas with a light, airy, perfectly blistered crust.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button variant="primary">Order Now</Button>
            <Button variant="secondary">View Menu</Button>
          </div>
        </div>
        <SectionDivider color="red" position="bottom" />
      </Section>

      {/* Featured Products Section - Inverted */}
      <Section className="section-inverted">
        <div className="container-custom">
          <h2 className="text-h2 mb-12 text-center">FEATURED PIZZAS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card 
              title="Margherita"
              description="Classic Italian pizza with fresh mozzarella, basil, and tomato sauce"
              image="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400"
            />
            <Card 
              title="Chicken Gongura"
              description="Signature special with Indian flavors and tender chicken"
              image="https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400"
              featured
            />
            <Card 
              title="Pepperoni"
              description="Traditional favorite with spicy pepperoni and mozzarella"
              image="https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400"
            />
          </div>
        </div>
        <SectionDivider color="white" position="bottom" />
      </Section>

      {/* About Section */}
      <Section className="bg-white">
        <div className="container-narrow text-center">
          <h2 className="text-h2 mb-6">OUR STORY</h2>
          <p className="text-lg text-body leading-relaxed mb-8">
            Boom Pizza serves authentic Neapolitan-style wood-fired pizzas with a light, airy, 
            perfectly blistered crust. Every pizza is made using traditional Italian techniques 
            with quality ingredients, from classic Margherita to signature specials like Chicken Gongura.
          </p>
          <p className="text-base text-body leading-relaxed">
            Every order includes complimentary dips—a unique touch that sets Boom Pizza apart.
          </p>
        </div>
      </Section>
    </div>
  )
}

export default App

