import React, { useEffect } from 'react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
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
          maxWidth: '560px',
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

        @media (max-width: 768px) {
          .modal-content {
            overflow-y: auto !important;
          }
        }
      `}</style>
    </>
  )
}

export default ContactModal

