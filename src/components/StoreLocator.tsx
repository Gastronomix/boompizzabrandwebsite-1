import React, { useState, useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { DivIcon, latLngBounds } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { stores, Store } from '../data/stores'
import AnimatedSection from './AnimatedSection'

// Google Maps Icon Component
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

// Function to generate Google Maps URL
const getGoogleMapsUrl = (lat: number, lng: number, address?: string): string => {
  if (address) {
    // Use address for better accuracy
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
  }
  // Fallback to coordinates
  return `https://www.google.com/maps?q=${lat},${lng}`
}

// Custom red marker creator with organic shape - using design system colors
const createRedMarker = (number: number, isSelected: boolean = false): DivIcon => {
  const size = isSelected ? 50 : 42
  const numberText = String(number) // Ensure number is converted to string
  
  return new DivIcon({
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: var(--color-primary-red, #E52413);
        border: 4px solid var(--color-white, #FFFFFF);
        border-radius: var(--radius-organic-1, 40% 60% 55% 45% / 55% 45% 60% 40%);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: var(--color-white, #FFFFFF);
        font-size: ${size * 0.45}px;
        font-family: var(--font-body, 'Lunchbox', sans-serif);
        transform: translate3d(0, 0, 0) scale(${isSelected ? 1.2 : 1}) rotate(${isSelected ? '5deg' : '0deg'});
        transition: transform var(--duration-normal, 0.3s) var(--ease-bounce, cubic-bezier(0.34, 1.56, 0.64, 1));
        will-change: transform;
        backface-visibility: hidden;
        cursor: pointer;
        z-index: ${isSelected ? 1000 : 100};
        position: relative;
        line-height: 1;
        text-align: center;
      ">
        ${numberText}
      </div>
    `,
    className: 'custom-red-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  })
}

// Component to fit bounds to show all stores
const FitBounds: React.FC<{ stores: Store[], selectedStore: Store | null }> = ({ stores, selectedStore }) => {
  const map = useMap()
  
  useEffect(() => {
    if (stores.length === 0) return
    
    if (selectedStore) {
      // Zoom to selected store
      map.setView([selectedStore.lat, selectedStore.lng], 14, { animate: true, duration: 0.5 })
    } else {
      // Fit all stores in view
      const bounds = latLngBounds(
        stores.map(store => [store.lat, store.lng] as [number, number])
      )
      map.fitBounds(bounds, {
        padding: [50, 50],
        animate: true,
        duration: 0.5
      })
    }
  }, [map, stores, selectedStore])
  
  return null
}

// Component to handle map view updates when store is selected
const MapViewUpdater: React.FC<{ center: [number, number], zoom: number }> = ({ center, zoom }) => {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 0.5 })
  }, [center, zoom, map])
  
  return null
}

// Component to handle scroll wheel zoom only when hovering over map
const ScrollWheelZoomHandler: React.FC = () => {
  const map = useMap()
  const mapContainer = map.getContainer()
  
  useEffect(() => {
    const handleMouseEnter = () => {
      map.scrollWheelZoom.enable()
    }
    
    const handleMouseLeave = () => {
      map.scrollWheelZoom.disable()
    }
    
    // Disable scroll wheel zoom by default
    map.scrollWheelZoom.disable()
    
    // Enable only when hovering over the map
    mapContainer.addEventListener('mouseenter', handleMouseEnter)
    mapContainer.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      mapContainer.removeEventListener('mouseenter', handleMouseEnter)
      mapContainer.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [map, mapContainer])
  
  return null
}

// Component to handle map clicks (not on markers) to reset view
const MapClickHandler: React.FC<{ 
  onMapClick: () => void 
}> = ({ onMapClick }) => {
  const map = useMap()
  
  useEffect(() => {
    const handleMapClick = (e: any) => {
      // Check if the click target is the map itself (not a marker or popup)
      const target = e.originalEvent?.target
      if (target) {
        // Check if click is on map tile or map pane, not on marker/popup
        const isMarkerClick = target.closest('.leaflet-marker-icon') || 
                              target.closest('.leaflet-popup') ||
                              target.closest('.leaflet-popup-content-wrapper')
        
        if (!isMarkerClick) {
          onMapClick()
        }
      }
    }
    
    map.on('click', handleMapClick)
    return () => {
      map.off('click', handleMapClick)
    }
  }, [map, onMapClick])
  
  return null
}

const StoreLocator: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  
  // Calculate center point of all stores (Bangalore area)
  const calculateCenter = React.useCallback((): [number, number] => {
    if (stores.length === 0) return [12.9716, 77.5946] // Default Bangalore center
    
    const avgLat = stores.reduce((sum, store) => sum + store.lat, 0) / stores.length
    const avgLng = stores.reduce((sum, store) => sum + store.lng, 0) / stores.length
    return [avgLat, avgLng]
  }, [])

  // Store initial center and zoom for reset functionality
  const initialCenter = React.useMemo(() => calculateCenter(), [calculateCenter])
  const initialZoom = 11

  const [mapCenter, setMapCenter] = useState<[number, number]>(initialCenter)
  // Initial zoom set to show all main locations clearly
  const [mapZoom, setMapZoom] = useState(initialZoom)

  // Handle map click (not on marker) - reset view and deselect store
  const handleMapClick = React.useCallback(() => {
    if (selectedStore) {
      setSelectedStore(null)
    }
  }, [selectedStore])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle location selection
  const handleSelectLocation = (store: Store) => {
    setSelectedStore(store)
    setIsDropdownOpen(false)
  }

  // Get display name for button (remove "Boom Pizza - " prefix)
  const getLocationDisplayName = (name: string) => {
    return name.replace('Boom Pizza - ', '')
  }

  return (
    <section 
      id="stores"
      className="relative bg-white"
      style={{
        paddingTop: 'var(--section-padding-y, 80px)',
        paddingBottom: 'var(--section-padding-y, 80px)',
        minHeight: '80vh'
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 'var(--container-max, 1400px)', padding: '0 var(--container-padding, 24px)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Quote, Text, and Dropdown */}
          <div 
            className="flex flex-col order-2 lg:order-1 store-locator-content"
            style={{ gap: 'var(--space-8, 32px)' }}
          >
            {/* Main Heading */}
            <AnimatedSection animation="fade-up" delay={0} duration={500} style={{ maxWidth: '500px' }} className="store-locator-heading">
              <h2 
                className="font-body uppercase"
                style={{
                  fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                  color: 'var(--color-primary-red, #E52413)',
                  fontWeight: 'bold',
                  letterSpacing: 'var(--tracking-normal, 0)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  marginBottom: 'var(--space-3, 12px)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                }}
              >
                Bringing the wood-fired heat.
              </h2>
              <h2 
                className="font-heading uppercase"
                style={{
                  fontSize: 'var(--text-h3, clamp(1.5rem, 4vw, 2.5rem))',
                  color: 'var(--color-text-primary, #000000)',
                  fontWeight: 'bold',
                  letterSpacing: 'var(--tracking-wide, 0.05em)',
                  lineHeight: 'var(--leading-tight, 1.1)',
                  marginBottom: 'var(--space-6, 24px)',
                }}
              >
                Closer than you think.
              </h2>
              
              {/* Subtitle */}
              <p 
                className="font-body"
                style={{
                  fontSize: 'var(--text-lg, 1.25rem)',
                  color: 'var(--color-text-primary, #000000)',
                  lineHeight: 'var(--leading-normal, 1.5)',
                  fontFamily: 'var(--font-body, "Lunchbox", sans-serif)',
                }}
              >
                Find your nearest outlet and secure that perfectly blistered crust.
              </p>
            </AnimatedSection>

            {/* Select Location Dropdown */}
            <div 
              ref={dropdownRef}
              className="relative store-locator-dropdown"
              style={{ width: 'fit-content', minWidth: '280px' }}
            >
              {/* Dropdown Button */}
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center justify-between w-full cursor-pointer"
                style={{
                  background: selectedStore 
                    ? 'var(--color-primary-red, #E52413)' 
                    : 'var(--color-white, #FFFFFF)',
                  color: selectedStore 
                    ? 'var(--color-white, #FFFFFF)' 
                    : 'var(--color-primary-red, #E52413)',
                  border: '3px solid var(--color-primary-red, #E52413)',
                  borderRadius: 'var(--radius-organic-1, 40% 60% 55% 45% / 55% 45% 60% 40%)',
                  padding: 'var(--space-4, 16px) var(--space-6, 24px)',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-base, 1rem)',
                  fontWeight: 'bold',
                  transition: 'all var(--duration-normal, 0.3s) var(--ease-bounce)',
                  minWidth: '280px',
                }}
              >
                <span>
                  {selectedStore 
                    ? getLocationDisplayName(selectedStore.name) 
                    : 'Select Location'}
                </span>
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3"
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  style={{
                    transform: isDropdownOpen ? 'translate3d(0, 0, 0) rotate(180deg)' : 'translate3d(0, 0, 0) rotate(0deg)',
                    transition: 'transform var(--duration-normal, 0.3s) var(--ease-bounce)',
                    willChange: 'transform',
                    marginLeft: 'var(--space-4, 16px)',
                  }}
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: 0,
                    right: 0,
                    background: 'var(--color-white, #FFFFFF)',
                    border: '2px solid var(--color-primary-red, #E52413)',
                    borderRadius: 'var(--radius-lg, 32px)',
                    boxShadow: 'var(--shadow-lg, 0 8px 32px rgba(229, 36, 19, 0.16))',
                    overflow: 'hidden',
                    zIndex: 'var(--z-dropdown, 100)',
                    animation: 'dropdownFadeIn 0.2s ease-out',
                  }}
                >
                  {stores.map((store, index) => (
                    <button
                      key={store.id}
                      onClick={() => handleSelectLocation(store)}
                      className="w-full text-left cursor-pointer"
                      style={{
                        padding: 'var(--space-4, 16px) var(--space-6, 24px)',
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-base, 1rem)',
                        color: selectedStore?.id === store.id 
                          ? 'var(--color-white, #FFFFFF)' 
                          : 'var(--color-text-primary, #000000)',
                        background: selectedStore?.id === store.id 
                          ? 'var(--color-primary-red, #E52413)' 
                          : 'transparent',
                        border: 'none',
                        borderBottom: index < stores.length - 1 
                          ? '1px solid rgba(229, 36, 19, 0.15)' 
                          : 'none',
                        transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3, 12px)',
                      }}
                      onMouseEnter={(e) => {
                        if (selectedStore?.id !== store.id) {
                          e.currentTarget.style.background = 'var(--color-hover-bg, rgba(229, 36, 19, 0.1))'
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedStore?.id !== store.id) {
                          e.currentTarget.style.background = 'transparent'
                        }
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          background: selectedStore?.id === store.id 
                            ? 'var(--color-white, #FFFFFF)' 
                            : 'var(--color-primary-red, #E52413)',
                          color: selectedStore?.id === store.id 
                            ? 'var(--color-primary-red, #E52413)' 
                            : 'var(--color-white, #FFFFFF)',
                          borderRadius: 'var(--radius-organic-1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          fontSize: 'var(--text-sm, 0.875rem)',
                          flexShrink: 0,
                        }}
                      >
                        {index + 1}
                      </span>
                      <span>{getLocationDisplayName(store.name)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected Location Info */}
            {selectedStore && (
              <div
                style={{
                  padding: 'var(--space-6, 24px)',
                  background: 'var(--color-hover-bg, rgba(229, 36, 19, 0.1))',
                  borderRadius: 'var(--radius-md, 20px)',
                  borderLeft: '4px solid var(--color-primary-red, #E52413)',
                  animation: 'fadeIn 0.3s ease-out',
                  marginTop: 'var(--space-4, 16px)',
                }}
              >
                <h3 
                  className="font-heading uppercase"
                  style={{
                    fontSize: 'var(--text-lg, 1.25rem)',
                    color: 'var(--color-primary-red, #E52413)',
                    fontWeight: 'bold',
                    marginBottom: 'var(--space-4, 16px)',
                    letterSpacing: 'var(--tracking-wide, 0.05em)',
                  }}
                >
                  {selectedStore.name}
                </h3>
                
                {selectedStore.address && (
                  <div style={{ marginBottom: 'var(--space-4, 16px)' }}>
                    <p 
                      className="font-body"
                      style={{
                        fontSize: 'var(--text-sm, 0.875rem)',
                        color: 'rgba(0, 0, 0, 0.7)',
                        fontWeight: 'bold',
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
                        color: 'var(--color-text-primary, #000000)',
                        lineHeight: 'var(--leading-normal, 1.5)',
                      }}
                    >
                      {selectedStore.address}
                    </p>
                  </div>
                )}

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 'var(--space-4, 16px)',
                  marginBottom: 'var(--space-4, 16px)',
                }}>
                  {selectedStore.phone && (
                    <div>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-sm, 0.875rem)',
                          color: 'rgba(0, 0, 0, 0.7)',
                          fontWeight: 'bold',
                          marginBottom: 'var(--space-1, 4px)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Phone
                      </p>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-base, 1rem)',
                          color: 'var(--color-text-primary, #000000)',
                        }}
                      >
                        {selectedStore.phone}
                      </p>
                    </div>
                  )}

                  {selectedStore.hours && (
                    <div>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-sm, 0.875rem)',
                          color: 'rgba(0, 0, 0, 0.7)',
                          fontWeight: 'bold',
                          marginBottom: 'var(--space-1, 4px)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Hours
                      </p>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-base, 1rem)',
                          color: 'var(--color-text-primary, #000000)',
                        }}
                      >
                        {selectedStore.hours}
                      </p>
                    </div>
                  )}

                  {selectedStore.averagePricePerPerson && (
                    <div>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-sm, 0.875rem)',
                          color: 'rgba(0, 0, 0, 0.7)',
                          fontWeight: 'bold',
                          marginBottom: 'var(--space-1, 4px)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Average Price
                      </p>
                      <p 
                        className="font-body"
                        style={{
                          fontSize: 'var(--text-base, 1rem)',
                          color: 'var(--color-primary-red, #E52413)',
                          fontWeight: 'bold',
                        }}
                      >
                        {selectedStore.averagePricePerPerson} per person
                      </p>
                    </div>
                  )}
                </div>

                {/* Google Maps Link - Always show when location is selected, below Average Price */}
                <div style={{ marginTop: 'var(--space-4, 16px)' }}>
                  <a
                    href={getGoogleMapsUrl(selectedStore.lat, selectedStore.lng, selectedStore.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-2, 8px)',
                      color: 'var(--color-primary-red, #E52413)',
                      textDecoration: 'none',
                      fontSize: 'var(--text-base, 1rem)',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 'bold',
                      padding: 'var(--space-2, 8px) var(--space-4, 16px)',
                      borderRadius: 'var(--radius-organic-1, 40% 60% 55% 45% / 55% 45% 60% 40%)',
                      border: '2px solid var(--color-primary-red, #E52413)',
                      background: 'transparent',
                      transition: 'all var(--duration-normal, 300ms) var(--ease-bounce)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.color = 'var(--color-white, #FFFFFF)'
                      e.currentTarget.style.transform = 'scale(1.05)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = 'var(--color-primary-red, #E52413)'
                      e.currentTarget.style.transform = 'scale(1)'
                    }}
                  >
                    <GoogleMapsIcon size={20} />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - Map */}
          <AnimatedSection 
            animation="fade-left" 
            delay={200} 
            duration={600}
            className="relative order-2 lg:order-2 store-locator-map" 
            style={{ 
              height: '550px', 
              borderRadius: 'var(--radius-lg, 32px)', 
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
              zIndex: 1,
              position: 'relative',
            }}
          >
            <MapContainer
              center={mapCenter}
              zoom={mapZoom}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={false}
              wheelPxPerZoomLevel={300}
              attributionControl={false}
              zoomSnap={0.5}
            >
              <FitBounds stores={stores} selectedStore={selectedStore} />
              <ScrollWheelZoomHandler />
              <MapClickHandler onMapClick={handleMapClick} />
              
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              
              {stores.map((store, index) => (
                <Marker
                  key={store.id}
                  position={[store.lat, store.lng]}
                  icon={createRedMarker(index + 1, selectedStore?.id === store.id)}
                  eventHandlers={{
                    click: () => setSelectedStore(selectedStore?.id === store.id ? null : store),
                  }}
                >
                  <Popup>
                    <div style={{ padding: '8px', minWidth: '180px' }}>
                      <h3 
                        style={{ 
                          fontWeight: 'bold', 
                          marginBottom: '8px',
                          color: 'var(--color-primary-red, #E52413)',
                          fontSize: 'var(--text-lg, 1.1rem)',
                          fontFamily: 'var(--font-heading)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {getLocationDisplayName(store.name)}
                      </h3>
                      <p style={{ 
                        marginBottom: '4px', 
                        color: 'var(--color-text-primary, #000000)',
                        fontFamily: 'var(--font-body)',
                      }}>
                        {store.city}
                      </p>
                      {store.hours && (
                        <p style={{ 
                          marginBottom: '8px', 
                          color: 'rgba(0, 0, 0, 0.6)', 
                          fontSize: 'var(--text-sm, 0.875rem)',
                          fontFamily: 'var(--font-body)',
                        }}>
                          {store.hours}
                        </p>
                      )}
                      <a
                        href={getGoogleMapsUrl(store.lat, store.lng, store.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--color-primary-red, #E52413)',
                          textDecoration: 'none',
                          fontSize: 'var(--text-sm, 0.875rem)',
                          fontFamily: 'var(--font-body)',
                          fontWeight: 'bold',
                          padding: '4px 8px',
                          borderRadius: 'var(--radius-sm, 8px)',
                          transition: 'all var(--duration-fast, 150ms) var(--ease-default)',
                          marginTop: '4px',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'var(--color-hover-bg, rgba(229, 36, 19, 0.1))'
                          e.currentTarget.style.transform = 'scale(1.05)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent'
                          e.currentTarget.style.transform = 'scale(1)'
                        }}
                      >
                        <GoogleMapsIcon size={16} />
                        <span>View on Google Maps</span>
                      </a>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </AnimatedSection>
        </div>
      </div>

      {/* Custom styles for Leaflet map and animations */}
      <style>{`
        @keyframes dropdownFadeIn {
          from {
            opacity: 0;
            transform: translate3d(0, -10px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Map container styling - ensure it stays below navbar */
        .leaflet-container {
          background: #FFFFFF;
          font-family: var(--font-body);
          position: relative;
          z-index: 1;
        }
        
        /* Ensure all Leaflet panes stay below navbar (z-sticky = 200) */
        .leaflet-pane {
          z-index: 1 !important;
        }
        
        .leaflet-map-pane {
          z-index: 1 !important;
        }
        
        .leaflet-tile-pane {
          z-index: 1 !important;
        }
        
        .leaflet-overlay-pane {
          z-index: 2 !important;
        }
        
        .leaflet-marker-pane {
          z-index: 3 !important;
        }
        
        .leaflet-tooltip-pane {
          z-index: 4 !important;
        }
        
        .leaflet-popup-pane {
          z-index: 5 !important;
        }
        
        .leaflet-control {
          z-index: 10 !important;
        }
        
        /* Minimalistic tile styling - reduce visual noise */
        .leaflet-tile-container img {
          filter: grayscale(20%) contrast(0.95) brightness(1.05);
        }
        
        /* Remove default controls styling for minimal look */
        .leaflet-control-zoom {
          border: 2px solid var(--color-primary-red, #E52413) !important;
          border-radius: var(--radius-md, 20px) !important;
          box-shadow: var(--shadow-md, 0 4px 16px rgba(229, 36, 19, 0.12)) !important;
          background: var(--color-white, #FFFFFF) !important;
          overflow: hidden !important;
        }
        
        .leaflet-control-zoom a {
          background: var(--color-white, #FFFFFF) !important;
          color: var(--color-primary-red, #E52413) !important;
          border: none !important;
          font-weight: bold !important;
          font-size: 20px !important;
          line-height: 1 !important;
          width: 36px !important;
          height: 36px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          transition: all var(--duration-fast, 150ms) var(--ease-default, cubic-bezier(0.4, 0, 0.2, 1)) !important;
          text-decoration: none !important;
          padding: 0 !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          overflow: visible !important;
        }
        
        .leaflet-control-zoom a:hover {
          background: var(--color-primary-red, #E52413) !important;
          color: var(--color-white, #FFFFFF) !important;
        }
        
        .leaflet-control-zoom a:focus {
          outline: 2px solid var(--color-primary-red, #E52413) !important;
          outline-offset: 2px !important;
        }
        
        .leaflet-control-zoom-in {
          border-bottom: 2px solid var(--color-primary-red, #E52413) !important;
          border-radius: var(--radius-md, 20px) var(--radius-md, 20px) 0 0 !important;
        }
        
        .leaflet-control-zoom-out {
          border-radius: 0 0 var(--radius-md, 20px) var(--radius-md, 20px) !important;
        }
        
        /* Ensure + and - symbols are properly displayed */
        .leaflet-control-zoom-in,
        .leaflet-control-zoom-out {
          font-family: Arial, sans-serif !important;
          text-align: center !important;
          vertical-align: middle !important;
          position: relative !important;
          overflow: visible !important;
          text-indent: 0 !important;
          font-size: 24px !important;
          line-height: 36px !important;
          font-weight: bold !important;
          letter-spacing: 0 !important;
        }
        
        /* Remove any pseudo-elements that might interfere */
        .leaflet-control-zoom-in::before,
        .leaflet-control-zoom-in::after,
        .leaflet-control-zoom-out::before,
        .leaflet-control-zoom-out::after {
          display: none !important;
        }
        
        /* Ensure the text content is visible */
        .leaflet-control-zoom-in,
        .leaflet-control-zoom-out {
          text-shadow: none !important;
          -webkit-font-smoothing: antialiased !important;
          -moz-osx-font-smoothing: grayscale !important;
        }
        
        /* Popup styling with brand colors */
        .leaflet-popup-content-wrapper {
          border-radius: var(--radius-lg) !important;
          box-shadow: var(--shadow-lg) !important;
          background: var(--color-white) !important;
          border: 2px solid var(--color-primary-red) !important;
          padding: 0 !important;
        }
        
        .leaflet-popup-content {
          margin: 0 !important;
          padding: 16px !important;
          font-family: var(--font-body) !important;
          color: var(--color-text-primary) !important;
        }
        
        .leaflet-popup-tip {
          background: var(--color-white) !important;
          border: 2px solid var(--color-primary-red) !important;
          border-top: none !important;
          border-right: none !important;
        }
        
        .leaflet-popup-close-button {
          color: var(--color-primary-red) !important;
          font-size: 24px !important;
          font-weight: bold !important;
          padding: 8px 12px !important;
          transition: all var(--duration-fast) var(--ease-default) !important;
        }
        
        .leaflet-popup-close-button:hover {
          color: var(--color-white) !important;
          background: var(--color-primary-red) !important;
          border-radius: var(--radius-sm) !important;
        }
        
        /* Custom marker styling */
        .custom-red-marker {
          background: transparent !important;
          border: none !important;
        }
        
        /* Remove default marker shadow */
        .leaflet-marker-shadow {
          display: none !important;
        }
        
        /* Minimize map features - hide unnecessary elements */
        .leaflet-control-container {
          font-family: var(--font-body) !important;
        }
        
        /* Style for selected marker highlight */
        .leaflet-marker-icon {
          transition: transform var(--duration-normal) var(--ease-bounce) !important;
          will-change: transform;
          backface-visibility: hidden;
        }
        
        /* Reduce visual clutter on map tiles */
        .leaflet-tile-pane {
          opacity: 0.95;
        }
        
        /* Mobile: reduce map height by 30% and ensure proper order */
        @media (max-width: 1024px) {
          .store-locator-map {
            height: 385px !important;
            order: 2 !important;
          }
          
          /* Center content on mobile */
          .store-locator-content {
            align-items: center !important;
            text-align: center !important;
          }
          
          .store-locator-heading {
            margin-left: auto !important;
            margin-right: auto !important;
            text-align: center !important;
          }
          
          .store-locator-heading h2,
          .store-locator-heading p {
            text-align: center !important;
          }
          
          .store-locator-dropdown {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
      `}</style>
    </section>
  )
}

export default StoreLocator
