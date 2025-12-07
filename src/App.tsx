import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-primary-red">
      <Navbar />
      <Hero />
      {/* Dead space - empty white space between Hero and Footer */}
      <div className="bg-white h-32 md:h-48 lg:h-64" />
      <Footer />
    </div>
  )
}

export default App

