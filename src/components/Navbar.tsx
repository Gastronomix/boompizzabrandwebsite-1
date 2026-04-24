import React, { useState } from 'react'
import Button from './Button'
import ContactModal from './ContactModal'
import OrderModal from './OrderModal'
import logopng from '../../assets/logopng.webp'

const Navbar: React.FC = () => {
  const MENU_URL = 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Featured', href: '#featured-pizzas' },
    { label: 'Menu', href: MENU_URL },
    { label: 'Franchise', href: '#franchise' },
    { label: 'Locations', href: '#locations' },
  ]

  const scrollToSectionWhenReady = (selector: string) => {
    const start = Date.now()
    const timeoutMs = 2500

    const tick = () => {
      const el = document.querySelector(selector)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (Date.now() - start > timeoutMs) return
      requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()

    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer')
      setIsMenuOpen(false)
      return
    }
    
    // Handle page navigation for locations
    if (href === '#locations') {
      window.location.hash = 'locations'
      setIsMenuOpen(false)
      return
    }
    
    // If section exists on current page, scroll immediately.
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsMenuOpen(false)
      return
    }

    // Otherwise, we're likely on a different "page" (e.g. /#locations).
    // Navigate back to home view and then scroll when sections mount.
    const target = href.startsWith('#') ? href.slice(1) : href
    window.location.hash = target
    scrollToSectionWhenReady(href)
    setIsMenuOpen(false)
  }

  return (
    <div className="sticky top-0 z-sticky">
      {/* Main navbar with organic wavy bottom */}
      <nav 
        className={`relative bg-white w-full ${isMenuOpen ? 'mobile-menu-open' : ''}`}
        style={{
          clipPath: 'url(#navbar-wave-clip)',
          WebkitClipPath: 'url(#navbar-wave-clip)',
          paddingBottom: '30px'
        }}
      >
        {/* Main navbar content */}
        <div className="container-custom py-4 md:py-5 relative z-10">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* Left: Logo */}
            <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
              <img
                src={logopng}
                alt="Boom Pizza Logo"
                className="h-20 md:h-24 w-auto"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>

            {/* Center: Navigation Links - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:flex items-center gap-10 xl:gap-14 flex-1 justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-body text-text-primary hover:text-primary-red transition-colors duration-normal cursor-pointer"
                  style={{ fontSize: 'var(--text-nav, 1.125rem)', padding: '0 4px' }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
              <Button
                id="navbar-order-button"
                variant="primary"
                size="md"
                className="hidden sm:inline-flex"
                onClick={() => setIsOrderModalOpen(true)}
              >
                Order Now
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="hidden md:inline-flex"
                onClick={() => setIsContactModalOpen(true)}
              >
                Contact Us
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-primary-red hover:bg-primary-red/10 rounded-organic-1 transition-colors"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div 
              className="lg:hidden mt-4 pt-4 -mx-6 px-6 pb-6 bg-white border-t-2 border-primary-red/20 mobile-menu-dropdown"
              style={{
                marginBottom: '-30px',
                position: 'relative',
                zIndex: 10,
                borderRadius: '0',
                borderBottomLeftRadius: '0',
                borderBottomRightRadius: '0',
              }}
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="font-body text-text-primary hover:text-primary-red transition-colors duration-normal py-2 cursor-pointer"
                    style={{ fontSize: 'var(--text-nav-mobile, 1rem)' }}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex flex-col gap-3 pt-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setIsMenuOpen(false)
                      setIsOrderModalOpen(true)
                    }}
                  >
                    Order Now
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setIsMenuOpen(false)
                      setIsContactModalOpen(true)
                    }}
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* SVG clip path definition for organic wavy bottom */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="navbar-wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M0,0 L1,0 L1,0.7 C0.92,0.8 0.85,0.6 0.75,0.75 C0.65,0.9 0.55,0.65 0.45,0.8 C0.35,0.95 0.25,0.65 0.15,0.78 C0.08,0.85 0.03,0.7 0,0.75 L0,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* CSS to remove uneven edges when mobile menu is open */}
      <style>{`
        @media (max-width: 1024px) {
          nav.mobile-menu-open {
            clip-path: none !important;
            -webkit-clip-path: none !important;
            padding-bottom: 0 !important;
          }
          
          .mobile-menu-dropdown {
            margin-bottom: 0 !important;
            border-bottom: 2px solid rgba(229, 36, 19, 0.2) !important;
          }
        }
      `}</style>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </div>
  )
}

export default Navbar
