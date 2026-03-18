import { useState, useCallback, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandDevelopment from './components/BrandDevelopment'
import Catalogue from './components/Catalogue'
import Testimonials from './components/Testimonials'
import Franchise from './components/Franchise'
import StoreLocator from './components/StoreLocator'
import InstagramFeed from './components/InstagramFeed'
import FeaturedPizzas from './components/FeaturedPizzas'
import Footer from './components/Footer'
import Terms from './components/Terms'
import Privacy from './components/Privacy'
import Refund from './components/Refund'
import Locations from './components/Locations'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState<string>('home')

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  // Scroll to top on page refresh/load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) // Remove the #
      if (hash === 'terms' || hash === 'privacy' || hash === 'refund' || hash === 'locations') {
        setCurrentPage(hash)
        // Scroll to top when navigating to these pages
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setCurrentPage('home')
      }
    }

    // Check initial hash
    handleHashChange()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Render legal pages or landing page
  const renderContent = () => {
    if (currentPage === 'terms') {
      return (
        <>
          <Navbar />
          <Terms />
          <Footer />
        </>
      )
    }
    if (currentPage === 'privacy') {
      return (
        <>
          <Navbar />
          <Privacy />
          <Footer />
        </>
      )
    }
    if (currentPage === 'refund') {
      return (
        <>
          <Navbar />
          <Refund />
          <Footer />
        </>
      )
    }
    if (currentPage === 'locations') {
      return (
        <>
          <Navbar />
          <Locations />
          <Footer />
        </>
      )
    }
    // Landing page
    return (
      <>
        <Navbar />
        <Hero />
        <BrandDevelopment />
        <Catalogue />
        <StoreLocator />
        <FeaturedPizzas />
        <Franchise />
        <Testimonials />
        <InstagramFeed />
        <Footer />
      </>
    )
  }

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
        {renderContent()}
      </div>
    </>
  )
}

export default App

