import { useState, useCallback, useEffect, lazy, Suspense } from 'react'
import LoadingScreen from './components/LoadingScreen'
import DeferredSection from './components/DeferredSection'

// Above the fold — part of the first paint, so these stay in the main bundle.
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

// Below the fold — each becomes its own chunk, fetched when scrolled near.
// StoreLocator matters most: it pulls in the whole Leaflet library.
const BrandDevelopment = lazy(() => import('./components/BrandDevelopment'))
const Catalogue = lazy(() => import('./components/Catalogue'))
const StoreLocator = lazy(() => import('./components/StoreLocator'))
const FeaturedPizzas = lazy(() => import('./components/FeaturedPizzas'))
const Ambiance = lazy(() => import('./components/Ambiance'))
const Franchise = lazy(() => import('./components/Franchise'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const InstagramFeed = lazy(() => import('./components/InstagramFeed'))

// Separate pages — most visitors never open these, so they should not be in
// the bundle everyone downloads.
const Terms = lazy(() => import('./components/Terms'))
const Privacy = lazy(() => import('./components/Privacy'))
const Refund = lazy(() => import('./components/Refund'))
const Locations = lazy(() => import('./components/Locations'))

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
    const Page = { terms: Terms, privacy: Privacy, refund: Refund, locations: Locations }[
      currentPage
    ]

    if (Page) {
      return (
        <>
          <Navbar />
          <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
            <Page />
          </Suspense>
          <Footer />
        </>
      )
    }

    // Landing page
    return (
      <>
        <Navbar />
        <Hero />
        <DeferredSection>
          <BrandDevelopment />
        </DeferredSection>
        <DeferredSection minHeight="100vh">
          <Catalogue />
        </DeferredSection>
        <DeferredSection minHeight="80vh">
          <FeaturedPizzas />
        </DeferredSection>
        <DeferredSection minHeight="100vh">
          <Ambiance />
        </DeferredSection>
        <DeferredSection minHeight="700px">
          <StoreLocator />
        </DeferredSection>
        <DeferredSection>
          <Franchise />
        </DeferredSection>
        <DeferredSection>
          <Testimonials />
        </DeferredSection>
        <DeferredSection minHeight="50vh">
          <InstagramFeed />
        </DeferredSection>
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

