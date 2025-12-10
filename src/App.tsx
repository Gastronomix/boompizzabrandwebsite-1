import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandDevelopment from './components/BrandDevelopment'
import Catalogue from './components/Catalogue'
import StoreLocator from './components/StoreLocator'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BrandDevelopment />
      <Catalogue />
      <StoreLocator />
      {/* Dead space - empty white space between StoreLocator and Footer */}
      <div className="bg-white h-32 md:h-48 lg:h-64" />
      <Footer />
    </div>
  )
}

export default App

