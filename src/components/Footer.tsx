import React from 'react'
import SectionDivider from './SectionDivider'
import logopng from '../../assets/logopng.webp'
import gastronomixLogo from '../../assets/gastronomix-logo.webp'
import swiggyLogo from '../../assets/swiggy.webp'
import zomatoLogo from '../../assets/square_zomato_logo_new.webp'

// Social Media Icons
const InstagramIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
  >
    <path
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
      fill="currentColor"
    />
  </svg>
)

const LinkedInIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
  >
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      fill="currentColor"
    />
  </svg>
)

const Footer: React.FC = () => {
  return (
    <footer 
      className="relative bg-white text-black"
      style={{
        paddingTop: '135px',
        paddingBottom: '100px',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {/* Uneven top edge divider - red since footer is white */}
      <SectionDivider color="red" position="top" />

      <div 
        className="mx-auto relative"
        style={{
          maxWidth: '1400px',
        }}
      >
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 relative"
          style={{
            gap: '50px',
          }}
        >

          {/* Left Column: Logos and Copyright */}
          <div 
            className="lg:col-span-2 flex flex-col relative z-10"
            style={{
              gap: '40px',
            }}
          >
            {/* Logos */}
            <div 
              className="flex items-center flex-wrap"
              style={{
                gap: '30px',
              }}
            >
              <img
                src={logopng}
                alt="Boom Pizza Logo"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                style={{
                  height: '108px',
                  width: 'auto',
                  aspectRatio: 'auto',
                }}
              />
              <img
                src={gastronomixLogo}
                alt="Gastronomix Logo"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                style={{
                  height: '108px',
                  width: 'auto',
                  aspectRatio: 'auto',
                }}
              />
            </div>

            {/* Copyright */}
            <div 
              className="flex flex-col"
              style={{
                gap: '8px',
              }}
            >
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  color: '#000000',
                }}
              >
                Copyright @ Delectable
              </p>
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  color: '#000000',
                }}
              >
                Gourmet Private Limited
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div 
            className="flex flex-col relative z-10"
            style={{
              gap: '24px',
            }}
          >
            <h3 
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-footer-heading, 1.25rem)',
                letterSpacing: 'var(--tracking-wide, 0.05em)',
                lineHeight: 'var(--leading-tight, 1.1)',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '8px',
              }}
            >
              Quick Links
            </h3>
            <nav 
              className="flex flex-col"
              style={{
                gap: '20px',
              }}
            >
              <a
                href="#featured"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Featured
              </a>
              <a
                href="#menu"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Menu
              </a>
              <a
                href="#franchise"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Franchise
              </a>
              <a
                href="#stores"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Stores
              </a>
            </nav>
          </div>

          {/* Order Now */}
          <div 
            className="flex flex-col"
            style={{
              gap: '24px',
            }}
          >
            <h3 
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-footer-heading, 1.25rem)',
                letterSpacing: '0.05em',
                lineHeight: '1.1',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '8px',
              }}
            >
              Order Now
            </h3>
            <div 
              className="flex flex-col"
              style={{
                gap: '20px',
              }}
            >
              <a
                href="https://www.swiggy.com/city/bangalore/boom-pizza-woodfired-pizzeria-indiranagar-rest1250138"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  gap: '16px',
                  transition: 'color 0.3s ease, transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#000000'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <img
                  src={swiggyLogo}
                  alt="Swiggy"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  style={{
                    height: '36px',
                    width: 'auto',
                    borderRadius: '8px',
                    aspectRatio: 'auto',
                  }}
                />
                <span>Swiggy</span>
              </a>
              <a
                href="https://www.zomato.com/bangalore/boom-pizza-wood-fired-pizza-indiranagar-bangalore"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  gap: '16px',
                  transition: 'color 0.3s ease, transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#000000'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <img
                  src={zomatoLogo}
                  alt="Zomato"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  style={{
                    height: '36px',
                    width: 'auto',
                    borderRadius: '8px',
                    aspectRatio: 'auto',
                  }}
                />
                <span>Zomato</span>
              </a>
            </div>
          </div>

          {/* Legal Section */}
          <div 
            className="flex flex-col"
            style={{
              gap: '24px',
            }}
          >
            <h3 
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-footer-heading, 1.25rem)',
                letterSpacing: '0.05em',
                lineHeight: '1.1',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '8px',
              }}
            >
              Legal
            </h3>
            <nav 
              className="flex flex-col"
              style={{
                gap: '20px',
              }}
            >
              <a
                href="#terms"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Terms & Conditions
              </a>
              <a
                href="#privacy"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Privacy Policy
              </a>
              <a
                href="#refund"
                className="font-body"
                style={{
                  fontSize: 'var(--text-footer-link, 1rem)',
                  lineHeight: '1.5',
                  color: '#000000',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Customer Refund
              </a>
            </nav>
          </div>

          {/* Connect Section */}
          <div 
            className="flex flex-col"
            style={{
              gap: '24px',
            }}
          >
            <h3 
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-footer-heading, 1.25rem)',
                letterSpacing: '0.05em',
                lineHeight: '1.1',
                fontWeight: '700',
                color: '#000000',
                marginBottom: '8px',
              }}
            >
              Connect
            </h3>
            <div 
              className="flex items-center"
              style={{
                gap: '24px',
                marginBottom: '24px',
              }}
            >
              <a
                href="https://www.instagram.com/boompizza_india/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#E52413',
                  transition: 'color 0.3s ease, transform 0.3s ease',
                  display: 'inline-block',
                }}
                aria-label="Instagram"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <InstagramIcon 
                  style={{
                    width: '32.4px',
                    height: '32.4px',
                    display: 'block',
                  }}
                />
              </a>
              <a
                href="https://www.linkedin.com/company/gastronomix1/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#E52413',
                  transition: 'color 0.3s ease, transform 0.3s ease',
                  display: 'inline-block',
                }}
                aria-label="LinkedIn"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#E52413'
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <LinkedInIcon 
                  style={{
                    width: '32.4px',
                    height: '32.4px',
                    display: 'block',
                  }}
                />
              </a>
            </div>
            <a
              href="tel:+918296181110"
              className="font-body"
              style={{
                fontSize: 'var(--text-footer-caption, 0.875rem)',
                lineHeight: '1.5',
                color: '#000000',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
            >
              +91 82961 81110
            </a>
            <a
              href="mailto:info@gastronomix.life"
              className="font-body"
              style={{
                fontSize: 'var(--text-footer-caption, 0.875rem)',
                lineHeight: '1.5',
                color: '#000000',
                textDecoration: 'none',
                wordBreak: 'break-all',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#E52413'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
            >
              info@gastronomix.life
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
