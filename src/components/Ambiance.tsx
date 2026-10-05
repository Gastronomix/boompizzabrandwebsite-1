/*
 * "Come for the pizza. Stay for the vibe." — a quick look inside Boom
 * outlets, between the pizzas and the store locator.
 *
 * DESKTOP: heading on the left, a three-column collage of taped photo cards
 * on the right. The middle column drifts slightly against the scroll for
 * depth. About one screen tall.
 *
 * PHONES AND TABLETS: heading, then one row of photo cards that slides
 * sideways as you scroll down the page, and can be swiped too.
 *
 * The taped cards reuse the Testimonials look (off-white card, uneven
 * corners, the same tape), and the hand-drawn graphics sit behind as faint
 * white line art, so the section reads as part of the same site.
 */
import React, { useEffect, useRef } from 'react'
import AnimatedSection from './AnimatedSection'
import SectionDivider from './SectionDivider'
import LazyVideo from './LazyVideo'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useInView } from '../hooks/useInView'
import whiteTape from '../../assets/white-tape-on-transparent-background-free-png.png'
import doughGraphic from '../../assets/graphics/Graphic3.webp'
import sliceGraphic from '../../assets/graphics/Graphic6.webp'
import toppingsGraphic from '../../assets/graphics/Graphic1.webp'
import mushroomGraphic from '../../assets/graphics/Graphic4.webp'

// Example photos, one or two from each outlet mood. To be swapped for
// photos managed in /admin once the look is settled.
import yelahankaLights from '../../assets/Outlet Images/Yelahanka/WhatsApp Image 2026-03-11 at 16.15.07 (1).webp'
import bannerghattaVideo from '../../assets/Ambiance/boom-ambiance.mp4'
import bannerghattaPoster from '../../assets/Ambiance/boom-ambiance-poster.webp'
import hsrPizzaVideo from '../../assets/Ambiance/pizza-stopmotion-4x5.mp4'
import hsrPizzaPoster from '../../assets/Ambiance/pizza-stopmotion-poster.webp'
import hsrGreens from '../../assets/Outlet Images/HSR Layout/IMG_20251220_123021.webp'
import btmMural from '../../assets/Outlet Images/BTM Layout/IMG20260227190123.webp'
import kalyanNagarVideo from '../../assets/Ambiance/kalyan-nagar-customer.mp4'
import kalyanNagarPoster from '../../assets/Ambiance/kalyan-nagar-customer-poster.webp'

interface Photo {
  src: string
  outlet: string
  alt: string
  /** Portrait photos get a taller card. */
  tall?: boolean
  /** Plays muted on a loop in place of the photo; `src` is its poster. */
  video?: string
  /** The caption is a line rather than an outlet name, so no map pin. */
  noPin?: boolean
}

// Three columns of two. Each column pairs a wide and a tall photo so the
// columns end at similar heights.
const COLUMNS: Photo[][] = [
  [
    { src: yelahankaLights, outlet: 'Yelahanka', alt: 'Outdoor seating under fairy lights at night' },
    {
      src: bannerghattaPoster,
      video: bannerghattaVideo,
      outlet: 'Bannerghatta',
      alt: 'A walk from the storefront into the outlet, ending on the glowing Boom Pizza logo wall',
      tall: true,
    },
  ],
  [
    {
      src: hsrPizzaPoster,
      video: hsrPizzaVideo,
      outlet: 'Change the scene, not the slice',
      noPin: true,
      alt: 'Stop motion of Boom pizzas on the table at different outlets',
      tall: true,
    },
    { src: btmMural, outlet: 'BTM Layout', alt: 'The Napolihalli mural beside the glowing Boom logo' },
  ],
  [
    { src: hsrGreens, outlet: 'HSR Layout', alt: 'Hanging greens and globe lights over the logo wall' },
    {
      src: kalyanNagarPoster,
      video: kalyanNagarVideo,
      outlet: 'Kalyan Nagar',
      alt: 'A customer enjoying a slice, the team at the BOOM oven and the Boom Pizza logo',
      tall: true,
    },
  ],
]

// For the phone swipe row: alternate wide and tall.
const ALL_PHOTOS = [COLUMNS[0][0], COLUMNS[1][0], COLUMNS[2][0], COLUMNS[0][1], COLUMNS[1][1], COLUMNS[2][1]]

// A little disorder, like photos stuck up by hand. Cycled per card.
const CARD_TILTS = ['-2.5deg', '1.8deg', '-1.2deg', '2.6deg', '-1.8deg', '1deg']
const TAPE_TILTS = ['-6deg', '4deg', '-3deg', '7deg']

const PhotoCard: React.FC<{ photo: Photo; index: number; reduceMotion: boolean; className?: string }> = ({
  photo,
  index,
  reduceMotion,
  className = '',
}) => (
  <figure
    className={`ambiance-card relative ${className}`}
    style={{ ['--tilt' as string]: CARD_TILTS[index % CARD_TILTS.length] }}
  >
    <img
      src={whiteTape}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className="absolute left-1/2 pointer-events-none"
      style={{
        top: '-46px',
        width: '96px',
        transform: `translateX(-50%) rotate(${TAPE_TILTS[index % TAPE_TILTS.length]})`,
        zIndex: 2,
        opacity: 0.95,
        filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.18))',
      }}
    />
    {/* Polaroid-ish: warm paper, even thin borders, a deeper bottom band
        for the caption and nearly square photo corners. */}
    <div
      style={{
        background: 'linear-gradient(180deg, #FDFBF6 0%, #F6F2E9 100%)',
        padding: '11px 11px 6px',
        borderRadius: '4px 5px 4px 6px',
        boxShadow: '0 18px 40px rgba(0, 0, 0, 0.28), 0 4px 12px rgba(0, 0, 0, 0.12)',
      }}
    >
      <div
        className="overflow-hidden"
        style={{
          aspectRatio: photo.tall ? '4 / 5' : '4 / 3',
          borderRadius: '2px',
          background: 'rgba(229, 36, 19, 0.08)',
          boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.06)',
        }}
      >
        {photo.video ? (
          // With reduced motion only the poster shows.
          <LazyVideo
            src={photo.video}
            poster={photo.src}
            aria-label={photo.alt}
            still={reduceMotion}
            className="ambiance-photo w-full h-full object-cover"
          />
        ) : (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className="ambiance-photo w-full h-full object-cover"
          />
        )}
      </div>
      <figcaption
        className="font-body flex items-center justify-center gap-2"
        style={{ padding: '14px 0 16px', fontSize: '1rem', color: 'var(--color-black, #000)', lineHeight: 1.2 }}
      >
        {!photo.noPin && (
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
            <path
              d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"
              fill="var(--color-primary-red, #E52413)"
            />
          </svg>
        )}
        {photo.outlet}
      </figcaption>
    </div>
  </figure>
)

const Ambiance: React.FC = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const collageRef = useRef<HTMLDivElement>(null)
  const driftRef = useRef<HTMLDivElement>(null)
  const swipeRef = useRef<HTMLDivElement>(null)
  const { ref: sectionRef, isInView } = useInView({ threshold: 0, rootMargin: '200px', triggerOnce: false })

  // The middle column drifts against the scroll. Transforms only, one frame
  // at a time, and only while the section is near the screen.
  useEffect(() => {
    const column = driftRef.current
    const collage = collageRef.current
    if (!column || !collage) return
    if (!isDesktop || reduceMotion || !isInView) {
      column.style.transform = ''
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const rect = collage.getBoundingClientRect()
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      column.style.transform = `translate3d(0, ${Math.max(-1, Math.min(1, offset)) * -60}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isDesktop, reduceMotion, isInView])

  // Phones: scrolling down the page also moves the photo row sideways. The
  // row travels from its first card to its last while it rises from near
  // the bottom of the screen to near the top. Swiping still works: whatever
  // the visitor adds by hand is kept as an offset on top of the scroll
  // position, so the next page scroll carries on from where they left it.
  useEffect(() => {
    const row = swipeRef.current
    if (!row || isDesktop || reduceMotion || !isInView) return
    let frame = 0
    let manualOffset = 0
    let lastSet = -1

    const update = () => {
      frame = 0
      const max = row.scrollWidth - row.clientWidth
      if (max <= 0) return
      const vh = window.innerHeight
      const top = row.getBoundingClientRect().top
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - top) / (vh * 0.8)))
      const target = Math.max(0, Math.min(max, progress * max + manualOffset))
      lastSet = target
      row.scrollLeft = target
    }
    const onPageScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    // A row scroll we did not cause is the visitor swiping.
    const onRowScroll = () => {
      if (Math.abs(row.scrollLeft - lastSet) < 2) return
      manualOffset += row.scrollLeft - lastSet
      lastSet = row.scrollLeft
    }

    update()
    window.addEventListener('scroll', onPageScroll, { passive: true })
    window.addEventListener('resize', onPageScroll)
    row.addEventListener('scroll', onRowScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onPageScroll)
      window.removeEventListener('resize', onPageScroll)
      row.removeEventListener('scroll', onRowScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isDesktop, reduceMotion, isInView])

  return (
    <section
      id="vibe"
      ref={sectionRef}
      className="relative"
      style={{
        background: 'var(--color-primary-red, #E52413)',
        paddingTop: 'calc(var(--section-padding-y, 80px) + clamp(16px, 3vw, 40px))',
        // Room for the wave into the white section below.
        paddingBottom: 'calc(var(--section-padding-y, 80px) + 90px)',
        overflowX: 'clip',
      }}
    >
      {/* Faint hand-drawn line art behind everything */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {[
          { src: doughGraphic, style: { top: '4%', left: '-3%', width: 'clamp(160px, 18vw, 280px)', rotate: '-12deg' } },
          { src: sliceGraphic, style: { top: '38%', right: '-2%', width: 'clamp(120px, 13vw, 210px)', rotate: '14deg' } },
          { src: toppingsGraphic, style: { bottom: '14%', left: '2%', width: 'clamp(140px, 15vw, 240px)', rotate: '8deg' } },
          { src: mushroomGraphic, style: { top: '66%', left: '42%', width: 'clamp(100px, 10vw, 170px)', rotate: '-6deg' } },
        ].map(({ src, style }) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute"
            style={{ ...style, opacity: 0.13, filter: 'brightness(0) invert(1)' }}
          />
        ))}
      </div>

      <div className="relative mx-auto" style={{ maxWidth: 'var(--container-max, 1400px)', padding: '0 var(--container-padding, 24px)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-6 lg:gap-16 items-center">
          <AnimatedSection animation="fade-up" duration={500}>
            <h2
              className="font-heading uppercase"
              style={{
                // Each sentence is ~8.6em wide in this font, so this keeps both
                // on one line each, down to the ~330px column at 1024px and
                // to 320px-wide phones.
                fontSize: 'clamp(1.9rem, 3.6vw, 3.25rem)',
                lineHeight: 0.98,
                letterSpacing: 'var(--tracking-wide, 0.05em)',
                margin: '0 0 18px',
                color: 'var(--color-white, #fff)',
              }}
            >
              <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Come for the pizza.</span>
              <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Stay for the vibe.</span>
            </h2>

            <p
              className="font-body"
              style={{
                fontSize: 'var(--text-lg, 1.25rem)',
                lineHeight: 1.5,
                color: 'rgba(255, 255, 255, 0.92)',
                maxWidth: '30rem',
              }}
            >
              A cozy, welcoming experience awaits you, no matter where you find us. Savour the fluffy crust and
              consistent flavours while the conversations take over. Every Boom outlet is built for hanging out, not
              just picking up your order.
            </p>
          </AnimatedSection>

          {isDesktop ? (
            <div ref={collageRef} className="grid grid-cols-3 gap-8 xl:gap-10 items-start" style={{ paddingTop: 40 }}>
              {COLUMNS.map((column, c) => (
                <div
                  key={c}
                  ref={c === 1 ? driftRef : undefined}
                  className="space-y-16"
                  // The middle column starts lower, for a staggered collage.
                  style={c === 1 ? { marginTop: 70, willChange: reduceMotion ? undefined : 'transform' } : undefined}
                >
                  {column.map((photo, n) => (
                    <PhotoCard key={photo.src} photo={photo} index={c * 2 + n} reduceMotion={reduceMotion} />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            // Swipe row, also moved by page scroll (see above). The negative
            // margin lets cards run to the screen edge so it is obvious
            // there are more.
            <div
              ref={swipeRef}
              // Snapping would fight the scroll-driven movement, so it is
              // only on when that movement is off (reduced motion).
              className={`ambiance-swipe flex overflow-x-auto ${reduceMotion ? 'snap-x snap-mandatory' : ''}`}
              style={{
                gap: 22,
                margin: '0 calc(-1 * var(--container-padding, 24px))',
                padding: '44px var(--container-padding, 24px) 28px',
                scrollPaddingLeft: 'var(--container-padding, 24px)',
              }}
            >
              {ALL_PHOTOS.map((photo, n) => (
                <PhotoCard
                  key={photo.src}
                  photo={photo}
                  index={n}
                  reduceMotion={reduceMotion}
                  className="snap-start shrink-0 w-[68vw] max-w-[300px] sm:w-[40vw]"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <SectionDivider color="white" position="bottom" />

      <style>{`
        .ambiance-card {
          transform: rotate(var(--tilt));
          transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .ambiance-card .ambiance-photo {
          transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        @media (hover: hover) {
          .ambiance-card:hover {
            transform: rotate(0deg) scale(1.03);
            z-index: 3;
          }
          .ambiance-card:hover .ambiance-photo {
            transform: scale(1.06);
          }
        }
        .ambiance-swipe {
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .ambiance-swipe::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default Ambiance
