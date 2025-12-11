import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandDevelopment from './components/BrandDevelopment'
import Catalogue from './components/Catalogue'
import StoreLocator from './components/StoreLocator'
import InstagramFeed from './components/InstagramFeed'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BrandDevelopment />
      <Catalogue />
      <StoreLocator />
      <InstagramFeed />
      <Footer />
    </div>
  )
}

export default App

