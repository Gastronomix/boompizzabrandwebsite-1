import React, { useEffect, useState } from 'react'

interface FranchiseModalProps {
  isOpen: boolean
  onClose: () => void
}

const FranchiseModal: React.FC<FranchiseModalProps> = ({ isOpen, onClose }) => {
  const CALLBACK_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxJydjg-xbg5xfMQiesM6RmFRf2xy4CVLHQg1ovjeYfGwomS-oNar6nCsardEksDOcLBA/exec'
  const [showCallbackForm, setShowCallbackForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: '',
  })

  const isValidPhoneNumber = (value: string): boolean => {
    const cleaned = value.replace(/\D/g, '')
    return cleaned.length === 10 || (cleaned.length === 12 && cleaned.startsWith('91'))
  }

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowCallbackForm(false)
      setIsSubmitting(false)
      setSubmitError('')
      setFormData({ name: '', phone: '', city: '', message: '' })
    }
  }, [isOpen])
  // Close on Escape key and prevent body scroll
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          zIndex: 'var(--z-overlay, 300)',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.3s ease-out',
        }}
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '88%',
          maxWidth: '520px',
          background: 'var(--color-white, #FFFFFF)',
          borderRadius: 'var(--radius-2xl, 48px)',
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
          style={{
            padding: 'var(--space-8, 32px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-6, 24px)',
          }}
        >
          {/* Options or Callback Form */}
          {!showCallbackForm ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4, 16px)',
              }}
            >
            {/* Request Callback Option */}
            <div
              onClick={() => {
                setShowCallbackForm(true)
              }}
              className="font-body"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4, 16px)',
                padding: 'var(--space-6, 24px)',
                background: 'var(--color-white, #FFFFFF)',
                border: '3px solid var(--color-primary-red, #E52413)',
                borderRadius: 'var(--radius-lg, 24px)',
                color: 'var(--color-text-primary, #000000)',
                fontSize: 'var(--text-lg, 1.25rem)',
                fontWeight: 'var(--weight-bold, 700)',
                cursor: 'pointer',
                transition: 'all var(--duration-normal, 300ms) var(--ease-bounce)',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-primary-red, #E52413)'
                e.currentTarget.style.color = 'var(--color-white, #FFFFFF)'
                e.currentTarget.style.transform = 'scale(1.02)'
                e.currentTarget.style.boxShadow = 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-white, #FFFFFF)'
                e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  minWidth: '56px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--color-primary-red, #E52413)',
                  borderRadius: 'var(--radius-md, 20px)',
                  color: 'var(--color-white, #FFFFFF)',
                  transition: 'all var(--duration-normal, 300ms) var(--ease-default)',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ transition: 'transform var(--duration-normal, 300ms) var(--ease-default)' }}
                >
                  <path
                    d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 'var(--text-lg, 1.25rem)',
                    fontWeight: 'var(--weight-bold, 700)',
                    marginBottom: 'var(--space-1, 4px)',
                  }}
                >
                  Request a Callback
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-sm, 0.875rem)',
                    opacity: 0.7,
                    fontWeight: 'var(--weight-regular, 400)',
                  }}
                >
                  We'll call you back at your convenience
                </div>
              </div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  flexShrink: 0,
                  transition: 'transform var(--duration-normal, 300ms) var(--ease-default)',
                }}
              >
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* WhatsApp Option */}
            <div
              onClick={() => {
                const message = encodeURIComponent("Hello! I'm interested in learning more about franchise opportunities with Boom Pizza.")
                window.open(`https://api.whatsapp.com/send/?phone=919591405489&text=${message}&type=phone_number&app_absent=0`, '_blank')
                onClose()
              }}
              className="font-body"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4, 16px)',
                padding: 'var(--space-6, 24px)',
                background: 'var(--color-white, #FFFFFF)',
                border: '3px solid var(--color-primary-red, #E52413)',
                borderRadius: 'var(--radius-lg, 24px)',
                color: 'var(--color-text-primary, #000000)',
                fontSize: 'var(--text-lg, 1.25rem)',
                fontWeight: 'var(--weight-bold, 700)',
                cursor: 'pointer',
                transition: 'all var(--duration-normal, 300ms) var(--ease-bounce)',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-primary-red, #E52413)'
                e.currentTarget.style.color = 'var(--color-white, #FFFFFF)'
                e.currentTarget.style.transform = 'scale(1.02)'
                e.currentTarget.style.boxShadow = 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-white, #FFFFFF)'
                e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  minWidth: '56px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#25D366',
                  borderRadius: 'var(--radius-md, 20px)',
                  color: 'var(--color-white, #FFFFFF)',
                  transition: 'all var(--duration-normal, 300ms) var(--ease-default)',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 'var(--text-lg, 1.25rem)',
                    fontWeight: 'var(--weight-bold, 700)',
                    marginBottom: 'var(--space-1, 4px)',
                  }}
                >
                  Text on WhatsApp
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-sm, 0.875rem)',
                    opacity: 0.7,
                    fontWeight: 'var(--weight-regular, 400)',
                  }}
                >
                  Chat with us directly on WhatsApp
                </div>
              </div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  flexShrink: 0,
                  transition: 'transform var(--duration-normal, 300ms) var(--ease-default)',
                }}
              >
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4, 16px)',
              }}
            >
              {/* Back Button */}
              <button
                onClick={() => setShowCallbackForm(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2, 8px)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-primary, #000000)',
                  fontSize: 'var(--text-base, 1rem)',
                  cursor: 'pointer',
                  padding: 'var(--space-2, 8px)',
                  width: 'fit-content',
                  transition: 'color var(--duration-fast, 150ms) var(--ease-default)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-text-primary, #000000)'
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19 12H5M5 12L12 19M5 12L12 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Back</span>
              </button>

              {/* Form Title */}
              <div style={{ textAlign: 'center', marginBottom: 'var(--space-4, 16px)' }}>
                <h3
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-h4, clamp(1.25rem, 3vw, 1.75rem))',
                    fontWeight: 'var(--weight-bold, 700)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                    lineHeight: 'var(--leading-tight, 1.1)',
                    color: 'var(--color-text-primary, #000000)',
                    marginBottom: 'var(--space-2, 8px)',
                  }}
                >
                  Request a Callback
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: 'var(--text-sm, 0.875rem)',
                    lineHeight: 'var(--leading-normal, 1.5)',
                    color: 'var(--color-text-primary, #000000)',
                    opacity: 0.7,
                  }}
                >
                  Fill in your details and we'll get back to you soon
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setSubmitError('')

                  if (!isValidPhoneNumber(formData.phone)) {
                    setSubmitError('Please enter a valid phone number.')
                    return
                  }

                  setIsSubmitting(true)

                  try {
                    const payload = new URLSearchParams({
                      name: formData.name,
                      phone: formData.phone,
                      city: formData.city,
                      message: formData.message,
                    })

                    const response = await fetch(CALLBACK_WEB_APP_URL, {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
                      },
                      body: payload.toString(),
                    })

                    if (!response.ok) {
                      throw new Error(`Request failed with status ${response.status}`)
                    }

                    alert('Thank you! We will call you back soon.')
                    setShowCallbackForm(false)
                    setFormData({ name: '', phone: '', city: '', message: '' })
                    onClose()
                  } catch {
                    setSubmitError('Could not submit right now. Please try again in a moment.')
                  } finally {
                    setIsSubmitting(false)
                  }
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-4, 16px)',
                }}
              >
                {/* Name Field */}
                <div>
                  <label
                    className="font-body"
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-sm, 0.875rem)',
                      fontWeight: 'var(--weight-bold, 700)',
                      color: 'var(--color-text-primary, #000000)',
                      marginBottom: 'var(--space-2, 8px)',
                    }}
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="font-body"
                    style={{
                      width: '100%',
                      padding: 'var(--space-4, 16px)',
                      fontSize: 'var(--text-base, 1rem)',
                      border: '2px solid var(--color-primary-red, #E52413)',
                      borderRadius: 'var(--radius-lg, 32px)',
                      color: 'var(--color-text-primary, #000000)',
                      background: 'var(--color-white, #FFFFFF)',
                      transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.1)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                    placeholder="Enter your name"
                  />
                </div>

                {/* Number Field */}
                <div>
                  <label
                    className="font-body"
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-sm, 0.875rem)',
                      fontWeight: 'var(--weight-bold, 700)',
                      color: 'var(--color-text-primary, #000000)',
                      marginBottom: 'var(--space-2, 8px)',
                    }}
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    pattern="^(\+91[\-\s]?)?[0]?(91)?[6-9]\d{9}$"
                    className="font-body"
                    style={{
                      width: '100%',
                      padding: 'var(--space-4, 16px)',
                      fontSize: 'var(--text-base, 1rem)',
                      border: '2px solid var(--color-primary-red, #E52413)',
                      borderRadius: 'var(--radius-lg, 32px)',
                      color: 'var(--color-text-primary, #000000)',
                      background: 'var(--color-white, #FFFFFF)',
                      transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.1)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                    placeholder="Enter 10-digit phone number"
                  />
                </div>

                {/* City Field */}
                <div>
                  <label
                    className="font-body"
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-sm, 0.875rem)',
                      fontWeight: 'var(--weight-bold, 700)',
                      color: 'var(--color-text-primary, #000000)',
                      marginBottom: 'var(--space-2, 8px)',
                    }}
                  >
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="font-body"
                    style={{
                      width: '100%',
                      padding: 'var(--space-4, 16px)',
                      fontSize: 'var(--text-base, 1rem)',
                      border: '2px solid var(--color-primary-red, #E52413)',
                      borderRadius: 'var(--radius-lg, 32px)',
                      color: 'var(--color-text-primary, #000000)',
                      background: 'var(--color-white, #FFFFFF)',
                      transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.1)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                    placeholder="Enter your city"
                  />
                </div>

                {/* Message Field (Optional) */}
                <div>
                  <label
                    className="font-body"
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-sm, 0.875rem)',
                      fontWeight: 'var(--weight-bold, 700)',
                      color: 'var(--color-text-primary, #000000)',
                      marginBottom: 'var(--space-2, 8px)',
                    }}
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="font-body"
                    style={{
                      width: '100%',
                      padding: 'var(--space-4, 16px)',
                      fontSize: 'var(--text-base, 1rem)',
                      border: '2px solid var(--color-primary-red, #E52413)',
                      borderRadius: 'var(--radius-lg, 32px)',
                      color: 'var(--color-text-primary, #000000)',
                      background: 'var(--color-white, #FFFFFF)',
                      transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                      outline: 'none',
                      resize: 'vertical',
                      minHeight: '100px',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229, 36, 19, 0.1)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                    placeholder="Any additional details"
                  />
                </div>

                {submitError && (
                  <p
                    className="font-body"
                    style={{
                      fontSize: 'var(--text-sm, 0.875rem)',
                      color: 'var(--color-primary-red, #E52413)',
                      margin: 0,
                    }}
                  >
                    {submitError}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="font-body"
                  style={{
                    padding: 'var(--space-5, 20px)',
                    background: isSubmitting ? 'rgba(229, 36, 19, 0.7)' : 'var(--color-primary-red, #E52413)',
                    border: 'none',
                    borderRadius: 'var(--radius-lg, 32px)',
                    color: 'var(--color-white, #FFFFFF)',
                    fontSize: 'var(--text-lg, 1.25rem)',
                    fontWeight: 'var(--weight-bold, 700)',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all var(--duration-normal, 300ms) var(--ease-bounce)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--space-3, 12px)',
                    marginTop: 'var(--space-2, 8px)',
                  }}
                  onMouseEnter={(e) => {
                    if (isSubmitting) return
                    e.currentTarget.style.transform = 'scale(1.02)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))'
                  }}
                  onMouseLeave={(e) => {
                    if (isSubmitting) return
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Request'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default FranchiseModal

