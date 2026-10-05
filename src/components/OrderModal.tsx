import React, { useEffect, useState } from 'react'
import swiggyLogo from '../../assets/swiggy.webp'
import zomatoLogo from '../../assets/square_zomato_logo_new.webp'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          zIndex: 'var(--z-overlay, 300)',
          animation: 'fadeIn 0.3s ease-out',
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: '900px',
          maxHeight: '90vh',
          background: 'var(--color-white, #FFFFFF)',
          borderRadius: 'var(--radius-2xl, 64px)',
          boxShadow: 'var(--shadow-xl, 0 16px 48px rgba(229, 36, 19, 0.2))',
          zIndex: 'var(--z-modal, 400)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          animation: 'modalSlideIn 0.4s var(--ease-bounce, cubic-bezier(0.34, 1.56, 0.64, 1))',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 'var(--space-4, 16px)',
            right: 'var(--space-4, 16px)',
            width: '40px',
            height: '40px',
            background: 'var(--color-white, #FFFFFF)',
            border: '2px solid var(--color-primary-red, #E52413)',
            borderRadius: 'var(--radius-organic-1, 40% 60% 55% 45% / 55% 45% 60% 40%)',
            color: 'var(--color-primary-red, #E52413)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'var(--text-xl, 1.5rem)',
            fontWeight: 'bold',
            transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-primary-red, #E52413)'
            e.currentTarget.style.color = 'var(--color-white, #FFFFFF)'
            e.currentTarget.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-white, #FFFFFF)'
            e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
            e.currentTarget.style.transform = 'scale(1)'
          }}
          aria-label="Close modal"
        >
          ×
        </button>

        {/* Modal Content */}
        <div
          className="order-modal-content"
          style={{
            padding: 'var(--space-10, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-8, 32px)',
            overflow: 'auto',
          }}
        >
          {/* Header */}
          <div>
            <h2
              className="font-heading uppercase"
              style={{
                fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                fontWeight: 'var(--weight-bold, 700)',
                letterSpacing: 'var(--tracking-wide, 0.05em)',
                lineHeight: 'var(--leading-tight, 1.1)',
                color: 'var(--color-text-primary, #000000)',
                marginBottom: 'var(--space-4, 16px)',
              }}
            >
              Order Now
            </h2>
            <p
              className="font-body"
              style={{
                fontSize: 'var(--text-lg, 1.25rem)',
                lineHeight: 'var(--leading-relaxed, 1.75)',
                color: 'var(--color-text-primary, #000000)',
                opacity: 0.8,
              }}
            >
              Choose how you'd like to order your favorite pizzas.
            </p>
          </div>

          {/* Content Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: 'var(--space-8, 32px)',
            }}
          >
            {/* Bulk Order Section */}
            <div
              style={{
                padding: 'var(--space-8, 32px)',
                background: 'var(--color-primary-red, #E52413)',
                borderRadius: 'var(--radius-xl, 48px)',
                color: 'var(--color-white, #FFFFFF)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-6, 24px)',
                boxShadow: 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))',
              }}
            >
              <div>
                <h3
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-white, #FFFFFF)',
                    marginBottom: 'var(--space-4, 16px)',
                  }}
                >
                  Bulk Orders
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-white, #FFFFFF)',
                    opacity: 0.95,
                  }}
                >
                  Planning a party or event? Contact us directly for bulk orders and special arrangements.
                </p>
              </div>

              {/* Contact Info */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-6, 24px)',
                  marginTop: 'var(--space-4, 16px)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 'var(--space-4, 16px)',
                  }}
                >
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: 'var(--radius-organic-2, 60% 40% 45% 55% / 45% 55% 40% 60%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p
                      className="font-body"
                      style={{
                        fontSize: 'var(--text-sm, 0.875rem)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        marginBottom: 'var(--space-2, 8px)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}
                    >
                      Contact Person
                    </p>
                    <p
                      className="font-body"
                      style={{
                        fontSize: 'var(--text-lg, 1.25rem)',
                        color: 'var(--color-white, #FFFFFF)',
                        fontWeight: 'bold',
                        marginBottom: 'var(--space-2, 8px)',
                      }}
                    >
                      Subhash
                    </p>
                    <a
                      href="tel:+919916888992"
                      className="font-body"
                      style={{
                        fontSize: 'var(--text-base, 1rem)',
                        color: 'var(--color-white, #FFFFFF)',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        transition: 'opacity 0.3s ease',
                        display: 'block',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      +91 99168 88992
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Platforms Section */}
            <div
              style={{
                padding: 'var(--space-8, 32px)',
                background: 'var(--color-white, #FFFFFF)',
                border: '3px solid var(--color-primary-red, #E52413)',
                borderRadius: 'var(--radius-xl, 48px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-6, 24px)',
                boxShadow: 'var(--shadow-md, 0 4px 16px rgba(229, 36, 19, 0.12))',
              }}
            >
              <div>
                <h3
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-4, 16px)',
                  }}
                >
                  Order Online
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-base, 1rem)',
                    lineHeight: 'var(--leading-relaxed, 1.75)',
                    color: 'var(--color-text-primary, #000000)',
                    opacity: 0.8,
                  }}
                >
                  Get your favorite pizzas delivered right to your doorstep through our partner platforms.
                </p>
              </div>

              {/* Platform Links */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-4, 16px)',
                  marginTop: 'var(--space-4, 16px)',
                }}
              >
                <a
                  href="https://www.swiggy.com/city/bangalore/boom-pizza-woodfired-pizzeria-indiranagar-rest1250138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-4, 16px)',
                    textDecoration: 'none',
                    color: 'var(--color-text-primary, #000000)',
                    fontSize: 'var(--text-lg, 1.25rem)',
                    fontWeight: 'bold',
                    transition: 'color var(--duration-fast, 150ms) var(--ease-default)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
                  }}
                >
                  <img
                    src={swiggyLogo}
                    alt="Swiggy"
                    loading="lazy"
                    decoding="async"
                    style={{
                      height: '40px',
                      width: 'auto',
                      borderRadius: 'var(--radius-md, 20px)',
                      aspectRatio: 'auto',
                    }}
                  />
                  <span>Swiggy</span>
                </a>

                <a
                  href="https://www.zomato.com/bangalore/boom-pizza-wood-fired-pizza-indiranagar-bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-4, 16px)',
                    textDecoration: 'none',
                    color: 'var(--color-text-primary, #000000)',
                    fontSize: 'var(--text-lg, 1.25rem)',
                    fontWeight: 'bold',
                    transition: 'color var(--duration-fast, 150ms) var(--ease-default)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
                  }}
                >
                  <img
                    src={zomatoLogo}
                    alt="Zomato"
                    loading="lazy"
                    decoding="async"
                    style={{
                      height: '40px',
                      width: 'auto',
                      borderRadius: 'var(--radius-md, 20px)',
                      aspectRatio: 'auto',
                    }}
                  />
                  <span>Zomato</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        /* Red scrollbar for order modal */
        .order-modal-content {
          scrollbar-width: thin;
          scrollbar-color: var(--color-primary-red, #E52413) rgba(229, 36, 19, 0.1);
        }

        .order-modal-content::-webkit-scrollbar {
          width: 6px;
        }

        .order-modal-content::-webkit-scrollbar-track {
          background: rgba(229, 36, 19, 0.1);
          border-radius: 10px;
          margin: var(--space-6, 24px) 0;
        }

        .order-modal-content::-webkit-scrollbar-thumb {
          background: var(--color-primary-red, #E52413);
          border-radius: 10px;
          margin: var(--space-4, 16px) 0;
        }

        .order-modal-content::-webkit-scrollbar-thumb:hover {
          background: rgba(229, 36, 19, 0.8);
        }
      `}</style>
    </>
  )
}

export default OrderModal

