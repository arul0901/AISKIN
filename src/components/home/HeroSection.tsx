import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from '../ui/MagneticButton'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

interface ConcernMarker {
  id: string
  label: string
  /** Normalized [0..1] horizontal coordinate relative to source image intrinsic width */
  nx: number
  /** Normalized [0..1] vertical coordinate relative to source image intrinsic height */
  ny: number
  lineDir: 'left' | 'right'
}

interface PositionedMarker extends ConcernMarker {
  px: number
  py: number
}

// Intrinsic landmark coordinates calibrated to /clinic/hero-editorial-portrait.jpg (410x545)
const CONCERN_SETS: [ConcernMarker[], ConcernMarker[]] = [
  [
    {
      id: 'fine-lines',
      label: 'Fine Lines',
      nx: 0.56,
      ny: 0.225,
      lineDir: 'right',
    },
    {
      id: 'dark-circles',
      label: 'Dark Circles',
      nx: 0.33,
      ny: 0.475,
      lineDir: 'left',
    },
    {
      id: 'pigmentation',
      label: 'Pigmentation',
      nx: 0.77,
      ny: 0.525,
      lineDir: 'right',
    },
  ],
  [
    {
      id: 'enlarged-pores',
      label: 'Enlarged Pores',
      nx: 0.385,
      ny: 0.535,
      lineDir: 'left',
    },
    {
      id: 'acne-scars',
      label: 'Acne Scars',
      nx: 0.715,
      ny: 0.625,
      lineDir: 'right',
    },
    {
      id: 'uneven-tone',
      label: 'Uneven Skin Tone',
      nx: 0.285,
      ny: 0.695,
      lineDir: 'left',
    },
  ],
]

const OBJECT_POS_X = 0.5
const OBJECT_POS_Y = 0.18

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const copyRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const portraitWrapRef = useRef<HTMLDivElement>(null)
  const portraitImgRef = useRef<HTMLImageElement>(null)
  const annotationsRef = useRef<HTMLDivElement>(null)

  const [activeSetIndex, setActiveSetIndex] = useState<0 | 1>(0)
  const [positionedMarkers, setPositionedMarkers] = useState<PositionedMarker[]>([])
  const { prefersReduced } = useReducedMotionPref()

  const activeSet = CONCERN_SETS[activeSetIndex]

  // Project normalized intrinsic image coordinates onto the rendered object-cover box
  const recalculateMarkers = useCallback(() => {
    const wrap = portraitWrapRef.current
    const img = portraitImgRef.current
    if (!wrap || !img || !img.naturalWidth || !img.naturalHeight) return

    const containerW = wrap.clientWidth
    const containerH = wrap.clientHeight
    if (!containerW || !containerH) return

    const scale = Math.max(
      containerW / img.naturalWidth,
      containerH / img.naturalHeight
    )
    const renderedW = img.naturalWidth * scale
    const renderedH = img.naturalHeight * scale
    const offsetX = (containerW - renderedW) * OBJECT_POS_X
    const offsetY = (containerH - renderedH) * OBJECT_POS_Y

    setPositionedMarkers(
      activeSet.map((m) => ({
        ...m,
        px: offsetX + m.nx * renderedW,
        py: offsetY + m.ny * renderedH,
      }))
    )
  }, [activeSet])

  useEffect(() => {
    recalculateMarkers()
    const wrap = portraitWrapRef.current
    if (!wrap) return

    const observer = new ResizeObserver(() => {
      recalculateMarkers()
    })
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [recalculateMarkers])

  // Hero entrance animation
  useEffect(() => {
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (portraitWrapRef.current) {
        tl.fromTo(
          portraitWrapRef.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 1.15 },
          0.05
        )
      }

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.hero-line-inner')
        tl.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            clearProps: 'transform',
          },
          0.18
        )
      }

      const metaItems = [copyRef.current, ctaRef.current].filter(Boolean)
      if (metaItems.length > 0) {
        tl.fromTo(
          metaItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            clearProps: 'transform',
          },
          0.48
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  // Sequential GSAP annotation cycle:
  // Anchor appears -> Corner brackets reveal -> Connecting line extends -> Label fades in -> Hold -> Fade out
  useEffect(() => {
    if (prefersReduced || !annotationsRef.current || positionedMarkers.length === 0) {
      return
    }

    const ctx = gsap.context(() => {
      const markers = annotationsRef.current?.querySelectorAll('.annotation-marker')
      if (!markers || markers.length === 0) return

      const cycleTl = gsap.timeline({
        delay: activeSetIndex === 0 ? 0.75 : 0.15,
        onComplete: () => {
          setActiveSetIndex((prev) => (prev === 0 ? 1 : 0))
        },
      })

      markers.forEach((marker, idx) => {
        const anchor = marker.querySelector('.marker-anchor')
        const corners = marker.querySelector('.marker-corners')
        const connector = marker.querySelector('.marker-line')
        const label = marker.querySelector('.marker-label')
        const startAt = idx * 0.45

        if (anchor) {
          cycleTl.fromTo(
            anchor,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' },
            startAt
          )
        }
        if (corners) {
          cycleTl.fromTo(
            corners,
            { strokeDashoffset: 80, opacity: 0 },
            { strokeDashoffset: 0, opacity: 1, duration: 0.52, ease: 'power2.out' },
            startAt + 0.12
          )
        }
        if (connector) {
          cycleTl.fromTo(
            connector,
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.38, ease: 'power2.out' },
            startAt + 0.34
          )
        }
        if (label) {
          cycleTl.fromTo(
            label,
            { opacity: 0, y: 3 },
            { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' },
            startAt + 0.48
          )
        }
      })

      cycleTl.to(
        markers,
        {
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.in',
        },
        4.2
      )
    }, annotationsRef)

    return () => ctx.revert()
  }, [activeSetIndex, positionedMarkers.length, prefersReduced])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden text-[#FCF5F2] flex items-end lg:items-center pt-24 pb-10 sm:pb-12 lg:pt-28 lg:pb-12"
      style={{
        background: [
          'radial-gradient(ellipse 56% 72% at 72% 46%, rgba(247, 193, 193, 0.24) 0%, rgba(182, 122, 130, 0.14) 44%, transparent 74%)',
          'linear-gradient(108deg, #451A23 0%, #582028 30%, #702D35 55%, #9B646C 82%, #B57E86 100%)',
        ].join(', '),
      }}
    >
      {/* Enlarged Facial Portrait (~55% desktop right, full-bleed upper focal on mobile) */}
      <div
        ref={portraitWrapRef}
        className="pointer-events-none absolute top-0 right-0 w-full h-[64svh] sm:h-[68svh] lg:h-full lg:w-[58vw] overflow-hidden"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 84% at 52% 46%, black 46%, rgba(0,0,0,0.72) 68%, transparent 94%)',
          maskImage:
            'radial-gradient(ellipse 78% 84% at 52% 46%, black 46%, rgba(0,0,0,0.72) 68%, transparent 94%)',
        }}
      >
        <img
          ref={portraitImgRef}
          src={CLINIC_IMAGERY.heroPortrait}
          alt="Close-up editorial portrait of an adult Indian woman with natural skin texture"
          loading="eager"
          fetchPriority="high"
          onLoad={recalculateMarkers}
          className="h-full w-full object-cover"
          style={{ objectPosition: `${OBJECT_POS_X * 100}% ${OBJECT_POS_Y * 100}%` }}
        />

        {/* Progressive edge-feathering into the dual-tone canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#582028]/75 via-transparent to-transparent hidden lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#451A23] via-[#451A23]/55 to-transparent lg:h-1/4 lg:from-[#582028]/80 lg:via-transparent"
        />

        {/* Anatomically Calibrated Facial Concern Annotations */}
        <div
          ref={annotationsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {positionedMarkers.map((marker) => (
            <div
              key={`${activeSetIndex}-${marker.id}`}
              className="annotation-marker absolute"
              style={{
                left: `${marker.px}px`,
                top: `${marker.py}px`,
              }}
            >
              {/* Thin Blush Corner Brackets + Central Anchor */}
              <div className="relative h-6 w-6 sm:h-7 sm:w-7 -translate-x-1/2 -translate-y-1/2">
                <svg
                  viewBox="0 0 32 32"
                  className="h-full w-full overflow-visible"
                >
                  <path
                    d="M 2 9 L 2 2 L 9 2 M 23 2 L 30 2 L 30 9 M 30 23 L 30 30 L 23 30 M 9 30 L 2 30 L 2 23"
                    fill="none"
                    stroke="#F7C1C1"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="80"
                    strokeDashoffset={prefersReduced ? 0 : 80}
                    className="marker-corners"
                  />
                </svg>

                <span className="marker-anchor absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#FCF5F2]" />
              </div>

              {/* Fine Connecting Line + Concern Label Positioned Toward Outer Edges */}
              <div
                className={`absolute top-0 flex items-center gap-1.5 sm:gap-2 ${
                  marker.lineDir === 'left'
                    ? 'right-3.5 sm:right-4 flex-row-reverse'
                    : 'left-3.5 sm:left-4 flex-row'
                } -translate-y-1/2`}
              >
                <span
                  className={`marker-line block h-[1px] w-5 sm:w-10 bg-[#F7C1C1]/85 ${
                    marker.lineDir === 'left' ? 'origin-right' : 'origin-left'
                  }`}
                />
                <span className="marker-label whitespace-nowrap text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#FCF5F2] drop-shadow-[0_1px_4px_rgba(69,26,35,0.9)]">
                  {marker.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Left Column (~45% desktop width): Headline, Concise Supporting Copy & CTA */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl lg:w-[45%]">
          <h1
            ref={headlineRef}
            className="font-[family-name:var(--font-display)] text-[clamp(2.65rem,7.5vw,5.15rem)] leading-[0.98] tracking-[-0.02em] text-[#FCF5F2]"
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">The Art of</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner block font-[family-name:var(--font-editorial)] italic font-normal text-[#F7C1C1]">
                Timeless Beauty.
              </span>
            </span>
          </h1>

          <p
            ref={copyRef}
            className="mt-5 sm:mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-[#FCF5F2]/85 font-light"
          >
            Personalized aesthetic treatments, clinical precision, and warm
            hospitality crafted around your skin’s unique rhythm.
          </p>

          <div ref={ctaRef} className="mt-8 sm:mt-9">
            <MagneticButton
              to="/contact"
              className="!bg-[#FCF5F2] !text-[#702D35] !border-[#FCF5F2] hover:!bg-[#F7C1C1] hover:!border-[#F7C1C1] hover:!text-[#451A23] min-h-[48px]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
