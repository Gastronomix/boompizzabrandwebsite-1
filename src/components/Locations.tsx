import React, { useState } from 'react'
import { stores } from '../data/stores'
import AnimatedSection from './AnimatedSection'
import swiggyLogo from '../../assets/swiggy.webp'
import zomatoLogo from '../../assets/square_zomato_logo_new.webp'

type OutletImagesByName = Record<string, string[]>

const outletImageUrls = import.meta.glob('../../assets/Outlet Images/**/*.webp', {
  eager: true,
  as: 'url',
}) as Record<string, string>

const imagesByOutletName: OutletImagesByName = (() => {
  const byName: OutletImagesByName = {}

  for (const [, url] of Object.entries(outletImageUrls)) {
    // URL is already the served path; infer outlet folder from it.
    // Example URL: /assets/Outlet Images/Kalyan Nagar/20250825_205033.webp
    const marker = '/assets/Outlet Images/'
    const idx = url.indexOf(marker)
    if (idx === -1) continue

    const rest = url.slice(idx + marker.length) // "<Outlet Name>/<file>.webp"
    const outletName = rest.split('/')[0]
    if (!outletName) continue

    if (!byName[outletName]) byName[outletName] = []
    byName[outletName].push(url)
  }

  // Deterministic ordering
  for (const key of Object.keys(byName)) {
    byName[key].sort((a, b) => a.localeCompare(b))
  }

  return byName
})()

const GoogleMapsIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
      fill="currentColor"
    />
  </svg>
)

const MenuIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"
      fill="currentColor"
    />
  </svg>
)

const getGoogleMapsUrl = (lat: number, lng: number, address?: string): string => {
  if (address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
  }
  return `https://www.google.com/maps?q=${lat},${lng}`
}

const Locations: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<{ [key: string]: number }>({})

  const handleImageClick = (storeId: string, currentIndex: number, totalImages: number) => {
    setSelectedImageIndex(prev => ({
      ...prev,
      [storeId]: (currentIndex + 1) % totalImages
    }))
  }

  const goPrevImage = (storeId: string, currentIndex: number, totalImages: number) => {
    setSelectedImageIndex(prev => ({
      ...prev,
      [storeId]: (currentIndex - 1 + totalImages) % totalImages
    }))
  }

  const goNextImage = (storeId: string, currentIndex: number, totalImages: number) => {
    setSelectedImageIndex(prev => ({
      ...prev,
      [storeId]: (currentIndex + 1) % totalImages
    }))
  }

  return (
    <section 
      className="relative bg-white min-h-screen"
      style={{
        paddingTop: 'clamp(6rem, 12vw, 10rem)',
        paddingBottom: 'clamp(4rem, 8vw, 8rem)',
      }}
    >
      <div className="container-custom">
        {/* Page Header */}
        <AnimatedSection animation="fade-up" delay={0} duration={500}>
          <div className="text-center mb-12 md:mb-16">
            <h1 
              className="font-heading uppercase tracking-wide leading-tight"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                color: 'var(--color-primary-red)',
                fontWeight: 'bold',
                marginBottom: 'var(--space-4, 16px)',
              }}
            >
              Our Locations
            </h1>
            <p 
              className="font-body"
              style={{
                fontSize: 'var(--text-lg, 1.25rem)',
                color: 'var(--color-text-primary)',
                maxWidth: '700px',
                margin: '0 auto',
                lineHeight: '1.6',
              }}
            >
              Find your nearest Boom Pizza outlet and experience authentic wood-fired Neapolitan pizza
            </p>
          </div>
        </AnimatedSection>

        {/* Locations List */}
        <div className="space-y-7 md:space-y-10">
          {stores.map((store, index) => {
            const storeImages = imagesByOutletName[store.name] ?? store.images ?? []
            const hasImages = storeImages.length > 0
            const safeIndex =
              storeImages.length <= 1 ? 0 : (selectedImageIndex[store.id] ?? 0) % storeImages.length

            return (
              <AnimatedSection 
                key={store.id}
                animation="fade-up" 
                delay={index * 100} 
                duration={500}
              >
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center"
                  style={{
                    padding: 'clamp(1.2rem, 2.4vw, 2rem)',
                    background: 'var(--color-white)',
                    borderRadius: 'var(--radius-2xl, 32px)',
                    boxShadow: '0 4px 24px rgba(229, 36, 19, 0.08)',
                    border: '2px solid rgba(229, 36, 19, 0.1)',
                    transition: 'all var(--duration-normal) var(--ease-default)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(229, 36, 19, 0.16)'
                    e.currentTarget.style.borderColor = 'rgba(229, 36, 19, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 24px rgba(229, 36, 19, 0.08)'
                    e.currentTarget.style.borderColor = 'rgba(229, 36, 19, 0.1)'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="space-y-4 md:space-y-5">
                    {/* Store Name + Delivery Logos */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 
                        className="font-heading uppercase tracking-wide"
                        style={{
                          fontSize: 'clamp(1.55rem, 3.4vw, 2.15rem)',
                          color: 'var(--color-primary-red)',
                          fontWeight: 'bold',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {store.name}
                      </h2>
                      <div className="flex items-center gap-2">
                        <img
                          src={swiggyLogo}
                          alt="Swiggy"
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            border: '2px solid rgba(229, 36, 19, 0.15)',
                            background: 'var(--color-white)',
                            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
                          }}
                        />
                        <img
                          src={zomatoLogo}
                          alt="Zomato"
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            border: '2px solid rgba(229, 36, 19, 0.15)',
                            background: 'var(--color-white)',
                            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-2">
                      <p 
                        className="font-body uppercase"
                        style={{
                          fontSize: 'var(--text-sm, 0.875rem)',
                          color: 'rgba(0, 0, 0, 0.6)',
                          fontWeight: 'bold',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Address
                      </p>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-base, 1rem)',
                          color: 'var(--color-text-primary)',
                          lineHeight: '1.6',
                        }}
                      >
                        {store.address}
                      </p>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <p 
                        className="font-body uppercase"
                        style={{
                          fontSize: 'var(--text-sm, 0.875rem)',
                          color: 'rgba(0, 0, 0, 0.6)',
                          fontWeight: 'bold',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Phone
                      </p>
                      <a
                        href={`tel:${store.phone}`}
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-lg, 1.125rem)',
                          color: 'var(--color-primary-red)',
                          fontWeight: 'bold',
                          textDecoration: 'none',
                          transition: 'color var(--duration-fast) var(--ease-default)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = 'var(--color-black)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'var(--color-primary-red)'
                        }}
                      >
                        {store.phone}
                      </a>
                    </div>

                    {/* Hours */}
                    {store.hours && (
                      <div className="space-y-2">
                        <p 
                          className="font-body uppercase"
                          style={{
                            fontSize: 'var(--text-sm, 0.875rem)',
                            color: 'rgba(0, 0, 0, 0.6)',
                            fontWeight: 'bold',
                            letterSpacing: '0.5px',
                          }}
                        >
                          Hours
                        </p>
                        <p 
                          className="font-body"
                          style={{
                            fontSize: 'var(--text-base, 1rem)',
                            color: 'var(--color-text-primary)',
                            fontWeight: '600',
                          }}
                        >
                          {store.hours}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-row flex-wrap gap-3 pt-4">
                      {/* View Menu Button */}
                      <a
                        href={store.menuUrl || '#menu'}
                        className="btn-organic btn-primary"
                        style={{
                          fontSize: 'var(--text-sm, 0.95rem)',
                          paddingTop: 'clamp(0.68rem, 0.95vw, 0.82rem)',
                          paddingBottom: 'clamp(0.68rem, 0.95vw, 0.82rem)',
                          paddingLeft: 'clamp(0.95rem, 1.8vw, 1.35rem)',
                          paddingRight: 'clamp(0.95rem, 1.8vw, 1.35rem)',
                          fontWeight: '700',
                          letterSpacing: '0.02em',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          width: 'fit-content',
                          textDecoration: 'none',
                        }}
                      >
                        <MenuIcon size={18} />
                        <span>View Menu</span>
                      </a>

                      {/* View on Map Button */}
                      <a
                        href={getGoogleMapsUrl(store.lat, store.lng, store.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-organic btn-secondary"
                        style={{
                          fontSize: 'var(--text-sm, 0.95rem)',
                          paddingTop: 'clamp(0.68rem, 0.95vw, 0.82rem)',
                          paddingBottom: 'clamp(0.68rem, 0.95vw, 0.82rem)',
                          paddingLeft: 'clamp(0.95rem, 1.8vw, 1.35rem)',
                          paddingRight: 'clamp(0.95rem, 1.8vw, 1.35rem)',
                          fontWeight: '700',
                          letterSpacing: '0.02em',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          width: 'fit-content',
                          textDecoration: 'none',
                        }}
                      >
                        <GoogleMapsIcon size={18} />
                        <span>View on Map</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Side - Images */}
                  <div className="relative">
                    {hasImages ? (
                      <div 
                        className={`relative overflow-hidden ${storeImages.length > 1 ? 'cursor-pointer' : ''}`}
                        style={{
                          borderRadius: 'var(--radius-2xl, 32px)',
                          boxShadow: '0 8px 32px rgba(229, 36, 19, 0.12)',
                          aspectRatio: '4 / 3',
                          background: 'var(--color-hover-bg)',
                        }}
                        onClick={
                          storeImages.length > 1
                            ? () => handleImageClick(store.id, safeIndex, storeImages.length)
                            : undefined
                        }
                      >
                        <img
                          src={storeImages[safeIndex]}
                          alt={`${store.name} - Image ${safeIndex + 1}`}
                          className="w-full h-full object-cover transition-all duration-500"
                          style={{
                            transform: 'translateZ(0)',
                          }}
                          loading="lazy"
                        />

                        {/* Arrow controls */}
                        {storeImages.length > 1 && (
                          <>
                            <button
                              type="button"
                              aria-label="Previous image"
                              className="absolute left-3 top-1/2 -translate-y-1/2"
                              style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '999px',
                                border: '2px solid rgba(255, 255, 255, 0.55)',
                                background: 'rgba(0, 0, 0, 0.35)',
                                color: 'var(--color-white)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(8px)',
                                transition: 'transform var(--duration-fast, 150ms) var(--ease-default)',
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                goPrevImage(store.id, safeIndex, storeImages.length)
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.05)' }}
                              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)' }}
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              aria-label="Next image"
                              className="absolute right-3 top-1/2 -translate-y-1/2"
                              style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '999px',
                                border: '2px solid rgba(255, 255, 255, 0.55)',
                                background: 'rgba(0, 0, 0, 0.35)',
                                color: 'var(--color-white)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(8px)',
                                transition: 'transform var(--duration-fast, 150ms) var(--ease-default)',
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                goNextImage(store.id, safeIndex, storeImages.length)
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.05)' }}
                              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)' }}
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                          </>
                        )}
                        
                        {/* Image Counter */}
                        {storeImages.length > 1 && (
                          <div
                            className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full"
                            style={{
                              background: 'rgba(0, 0, 0, 0.7)',
                              color: 'var(--color-white)',
                              fontSize: 'var(--text-sm, 0.875rem)',
                              fontFamily: 'var(--font-body)',
                              fontWeight: 'bold',
                              backdropFilter: 'blur(8px)',
                            }}
                          >
                            {safeIndex + 1} / {storeImages.length}
                          </div>
                        )}

                        {/* (Removed) hover hint overlay */}
                      </div>
                    ) : (
                      <div 
                        className="flex items-center justify-center"
                        style={{
                          borderRadius: 'var(--radius-2xl, 32px)',
                          background: 'var(--color-hover-bg)',
                          aspectRatio: '4 / 3',
                          border: '2px dashed rgba(229, 36, 19, 0.3)',
                        }}
                      >
                        <p 
                          className="font-body"
                          style={{
                            fontSize: 'var(--text-base, 1rem)',
                            color: 'rgba(0, 0, 0, 0.4)',
                            fontWeight: '600',
                          }}
                        >
                          No images available
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Locations
