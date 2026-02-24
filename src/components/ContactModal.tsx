import React, { useEffect, useState } from 'react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [isMobile, setIsMobile] = useState(false)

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
          maxWidth: '1000px',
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
        {/* Close Button - Left top of "Get in Touch" section */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 'var(--space-4, 16px)',
            left: 'var(--space-4, 16px)',
            width: '40px',
            height: '40px',
            background: 'transparent',
            border: '2px solid var(--color-white, #FFFFFF)',
            borderRadius: 'var(--radius-organic-1, 40% 60% 55% 45% / 55% 45% 60% 40%)',
            color: 'var(--color-white, #FFFFFF)',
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
            e.currentTarget.style.background = 'var(--color-white, #FFFFFF)'
            e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
            e.currentTarget.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--color-white, #FFFFFF)'
            e.currentTarget.style.transform = 'scale(1)'
          }}
          aria-label="Close modal"
        >
          ×
        </button>

        {/* Modal Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: 0,
            height: '100%',
            overflow: 'hidden',
          }}
          className="modal-content"
        >
          {/* Left Side - Contact Details */}
          <div
            style={{
              padding: 'var(--space-10, 40px)',
              background: 'var(--color-primary-red, #E52413)',
              color: 'var(--color-white, #FFFFFF)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 'var(--space-8, 32px)',
            }}
          >
            <div>
              <h2
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h2, clamp(2rem, 5vw, 3.5rem))',
                  fontWeight: 'var(--weight-bold, 700)',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  color: 'var(--color-white, #FFFFFF)',
                  marginBottom: 'var(--space-6, 24px)',
                }}
              >
                Get in Touch
              </h2>
              <p
                className="font-body"
                style={{
                  fontSize: 'var(--text-lg, 1.25rem)',
                  lineHeight: 'var(--leading-relaxed, 1.75)',
                  color: 'var(--color-white, #FFFFFF)',
                  opacity: 0.95,
                }}
              >
                Have a question or want to place a bulk order? We'd love to hear from you!
              </p>
            </div>

            {/* Contact Information */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-6, 24px)',
              }}
            >
              {/* Phone */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-4, 16px)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-organic-2, 60% 40% 45% 55% / 45% 55% 40% 60%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="24"
                    height="24"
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
                <div>
                  <p
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-sm, 0.875rem)',
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: 'var(--space-1, 4px)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+918296181110"
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-lg, 1.25rem)',
                      color: 'var(--color-white, #FFFFFF)',
                      textDecoration: 'none',
                      fontWeight: 'bold',
                      transition: 'opacity 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    +91 82961 81110
                  </a>
                </div>
              </div>

              {/* Email */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-4, 16px)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-organic-3, 50% 50% 60% 40% / 40% 60% 50% 50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-sm, 0.875rem)',
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: 'var(--space-1, 4px)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:info@gastronomix.life"
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-lg, 1.25rem)',
                      color: 'var(--color-white, #FFFFFF)',
                      textDecoration: 'none',
                      fontWeight: 'bold',
                      wordBreak: 'break-word',
                      transition: 'opacity 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    info@gastronomix.life
                  </a>
                </div>
              </div>

              {/* Address */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-4, 16px)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: 'var(--radius-organic-4, 45% 55% 50% 50% / 55% 45% 55% 45%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-sm, 0.875rem)',
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: 'var(--space-1, 4px)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Address
                  </p>
                  <p
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-base, 1rem)',
                      color: 'var(--color-white, #FFFFFF)',
                      lineHeight: 'var(--leading-relaxed, 1.75)',
                    }}
                  >
                    Bangalore, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div
            className="contact-form-container"
            style={{
              padding: 'var(--space-10, 40px)',
              paddingRight: 'var(--space-8, 32px)',
              background: 'var(--color-white, #FFFFFF)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-6, 24px)',
              overflow: 'auto',
            }}
          >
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
                Send us a Message
              </h2>
              <p
                className="font-body"
                style={{
                  fontSize: 'var(--text-base, 1rem)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  color: 'var(--color-text-primary, #000000)',
                  opacity: 0.8,
                }}
              >
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <form
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-6, 24px)',
              }}
              onSubmit={(e) => {
                e.preventDefault()
                // Form submission will be implemented later
              }}
            >
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="font-body"
                  style={{
                    display: 'block',
                    fontSize: 'var(--text-sm, 0.875rem)',
                    fontWeight: 'bold',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-2, 8px)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Email <span style={{ color: 'var(--color-primary-red, #E52413)' }}>*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  style={{
                    width: '100%',
                    padding: 'var(--space-4, 16px)',
                    border: '2px solid var(--color-primary-red, #E52413)',
                    borderRadius: 'var(--radius-md, 20px)',
                    fontSize: 'var(--text-base, 1rem)',
                    fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                    color: 'var(--color-text-primary, #000000)',
                    background: 'var(--color-white, #FFFFFF)',
                    transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = 'none'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              {/* Mobile Number Field (Optional) */}
              <div>
                <label
                  htmlFor="mobile"
                  className="font-body"
                  style={{
                    display: 'block',
                    fontSize: 'var(--text-sm, 0.875rem)',
                    fontWeight: 'bold',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-2, 8px)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Mobile Number <span style={{ color: 'rgba(0, 0, 0, 0.5)', fontSize: 'var(--text-xs, 0.75rem)' }}>(Optional)</span>
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  style={{
                    width: '100%',
                    padding: 'var(--space-4, 16px)',
                    border: '2px solid var(--color-primary-red, #E52413)',
                    borderRadius: 'var(--radius-md, 20px)',
                    fontSize: 'var(--text-base, 1rem)',
                    fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                    color: 'var(--color-text-primary, #000000)',
                    background: 'var(--color-white, #FFFFFF)',
                    transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = 'none'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="font-body"
                  style={{
                    display: 'block',
                    fontSize: 'var(--text-sm, 0.875rem)',
                    fontWeight: 'bold',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-2, 8px)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Message <span style={{ color: 'var(--color-primary-red, #E52413)' }}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="textarea-no-scrollbar"
                  style={{
                    width: '100%',
                    padding: 'var(--space-4, 16px)',
                    border: '2px solid var(--color-primary-red, #E52413)',
                    borderRadius: 'var(--radius-md, 20px)',
                    fontSize: 'var(--text-base, 1rem)',
                    fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                    color: 'var(--color-text-primary, #000000)',
                    background: 'var(--color-white, #FFFFFF)',
                    resize: 'vertical',
                    transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                    boxSizing: 'border-box',
                    minHeight: '150px',
                    overflow: 'auto',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = 'none'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="font-body"
                style={{
                  padding: 'var(--space-4, 16px) var(--space-8, 32px)',
                  background: 'var(--color-primary-red, #E52413)',
                  color: 'var(--color-white, #FFFFFF)',
                  border: 'none',
                  borderRadius: 'var(--radius-organic-4, 45% 55% 50% 50% / 55% 45% 55% 45%)',
                  fontSize: 'var(--text-lg, 1.25rem)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all var(--duration-normal, 300ms) var(--ease-bounce)',
                  alignSelf: 'flex-start',
                  marginTop: 'var(--space-4, 16px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                Send Message
              </button>
            </form>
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

        /* Hide scrollbars for modal content */
        .modal-content {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .modal-content::-webkit-scrollbar {
          display: none;
        }

        /* Red scrollbar for contact form - smaller */
        .contact-form-container {
          scrollbar-width: thin;
          scrollbar-color: var(--color-primary-red, #E52413) rgba(229, 36, 19, 0.1);
          padding-right: var(--space-2, 8px);
        }

        .contact-form-container::-webkit-scrollbar {
          width: 6px;
        }

        .contact-form-container::-webkit-scrollbar-track {
          background: rgba(229, 36, 19, 0.1);
          border-radius: 10px;
          margin: var(--space-6, 24px) 0;
        }

        .contact-form-container::-webkit-scrollbar-thumb {
          background: var(--color-primary-red, #E52413);
          border-radius: 10px;
          margin: var(--space-4, 16px) 0;
        }

        .contact-form-container::-webkit-scrollbar-thumb:hover {
          background: rgba(229, 36, 19, 0.8);
        }

        /* Hide scrollbar for textarea */
        .textarea-no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .textarea-no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 768px) {
          .modal-content {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}

export default ContactModal

