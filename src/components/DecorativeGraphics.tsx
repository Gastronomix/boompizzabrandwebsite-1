import React, { useMemo } from 'react'
import mushroomsImg from '../../assets/Mushrooms-sm-768x768.webp'
import pizzaDipImg from '../../assets/Pizza-dip-sm-768x768.webp'

interface DecorativeGraphicsProps {
  count?: number
  className?: string
}

const DecorativeGraphics: React.FC<DecorativeGraphicsProps> = ({ 
  count = 3,
  className = ''
}) => {
  // Use useMemo to fix positions on mount - prevents re-rendering with new positions
  const graphics = useMemo(() => {
    const graphicsArray = []
    const images = [mushroomsImg, pizzaDipImg]
    
    for (let i = 0; i < count; i++) {
      const imageIndex = Math.floor(Math.random() * images.length)
      const selectedImage = images[imageIndex]
      const isMushroom = imageIndex === 0
      
      // Random position (percentage based)
      const top = Math.random() * 80 + 10 // 10% to 90%
      const left = Math.random() * 80 + 10 // 10% to 90%
      
      // Random rotation
      const rotation = (Math.random() - 0.5) * 30 // -15 to +15 degrees
      
      // Random size variation
      const size = Math.random() * 60 + 40 // 40px to 100px
      
      // Random opacity for subtle effect
      const opacity = Math.random() * 0.3 + 0.3 // 0.3 to 0.6
      
      graphicsArray.push({
        src: selectedImage,
        top,
        left,
        rotation,
        size,
        opacity,
        isMushroom
      })
    }
    
    return graphicsArray
  }, [count])
  
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {graphics.map((graphic, index) => (
        <img
          key={index}
          src={graphic.src}
          alt={graphic.isMushroom ? "Decorative mushrooms" : "Decorative pizza dip"}
          className="absolute"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{
            top: `${graphic.top}%`,
            left: `${graphic.left}%`,
            width: `${graphic.size}px`,
            height: 'auto',
            transform: `translateZ(0) rotate(${graphic.rotation}deg)`,
            opacity: graphic.opacity,
            zIndex: 1,
            aspectRatio: '1 / 1',
          }}
        />
      ))}
    </div>
  )
}

export default DecorativeGraphics

