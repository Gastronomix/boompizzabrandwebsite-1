import React, { useEffect, useRef, useState } from 'react'

interface LazyVideoProps
  extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'autoPlay' | 'preload' | 'muted'> {
  src: string
  /** Show only the poster: nothing is downloaded or played (reduced motion). */
  still?: boolean
  /** How close to the screen the video must be before it loads and plays. */
  rootMargin?: string
}

/**
 * A muted, looping background video that costs nothing until it is needed.
 *
 * `autoPlay` would make the browser download the whole file as soon as the
 * element exists, whatever `preload` says. That meant a section mounting
 * below the fold, or the navbar mounting every section at once, started every
 * video downloading. Here the file is only attached once the video is near
 * the screen, it plays while there and pauses when scrolled away. Until then
 * the poster shows.
 */
const LazyVideo: React.FC<LazyVideoProps> = ({ src, still = false, rootMargin = '300px', ...rest }) => {
  const ref = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [attached, setAttached] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || still) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting)
        if (entry.isIntersecting) setAttached(true)
      },
      { rootMargin }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [still, rootMargin])

  useEffect(() => {
    const video = ref.current
    if (!video || !attached) return
    if (near && !still) {
      // Browsers only allow playback without a tap for muted video; React
      // sets `muted` as a property, so make sure it is set before play().
      video.muted = true
      // Rejects if the browser blocks playback (e.g. low-power mode); the
      // poster stays up, which is fine.
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [near, attached, still])

  return (
    <video
      ref={ref}
      src={attached && !still ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      {...rest}
    />
  )
}

export default LazyVideo
