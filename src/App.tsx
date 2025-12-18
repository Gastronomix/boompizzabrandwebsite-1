import { useState, useCallback } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandDevelopment from './components/BrandDevelopment'
import Catalogue from './components/Catalogue'
import Testimonials from './components/Testimonials'
import Franchise from './components/Franchise'
import StoreLocator from './components/StoreLocator'
import InstagramFeed from './components/InstagramFeed'
import Footer from './components/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      <div 
        className="min-h-screen bg-primary-red"
        style={{
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-out',
        }}
      >
        <Navbar />
        <Hero />
        <BrandDevelopment />
        <Catalogue />
        <Testimonials />
        <Franchise />
        <StoreLocator />
        <InstagramFeed />
        <Footer />
      </div>
    </>
  )
}

export default App

