import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { CLINIC_TESTIMONIALS, GOOGLE_REVIEWS_URL } from '../../data/clinicInfo'
import type { TestimonialItem } from '../../types/clinic'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

interface DisplayTestimonial extends TestimonialItem {
  initials: string
  avatarUrl?: string
  rating?: number
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const BASE_TESTIMONIALS: DisplayTestimonial[] = [
  ...CLINIC_TESTIMONIALS.map((item) => ({
    ...item,
    initials: getInitials(item.patientInitials),
  })),
  ...(CLINIC_TESTIMONIALS.length < 3
    ? [
        {
          id: 'clinic-story-slot-3',
          patientInitials: 'Follow-Up & Hospitality',
          treatmentContext: 'Published Upon Patient Consent',
          quote:
            'Verified reflections on our personalized assessments, comfortable suites, and attentive follow-up care will appear here as patients choose to share their stories.',
          verifiedStatus: 'placeholder' as const,
          initials: 'FH',
        },
      ]
    : []),
]

/**
 * Custom asymmetric rounded-corner card with a slanted bottom edge,
 * rendered as an SVG path so corners stay smooth and shadows never clip.
 */
function AsymmetricCardShape({
  fill,
  slant = 'right-down',
  className = '',
}: {
  fill: string
  slant?: 'left-down' | 'right-down'
  className?: string
}) {
  const d =
    slant === 'right-down'
      ? 'M 28 0 L 332 0 Q 360 0 360 28 L 360 292 Q 360 320 332 324 L 28 358 Q 0 360 0 332 L 0 28 Q 0 0 28 0 Z'
      : 'M 28 0 L 332 0 Q 360 0 360 28 L 360 332 Q 360 360 332 358 L 28 324 Q 0 320 0 292 L 0 28 Q 0 0 28 0 Z'

  return (
    <svg
      viewBox="0 0 360 360"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path d={d} fill={fill} />
    </svg>
  )
}

const REVIEW_PREVIEW_LIMIT = 155

function TestimonialCard({
  item,
  position,
  onSelect,
  prefersReduced,
  isExpanded = false,
  onToggleExpand,
}: {
  item: DisplayTestimonial
  position: 'left' | 'center' | 'right'
  onSelect?: () => void
  prefersReduced: boolean
  isExpanded?: boolean
  onToggleExpand?: () => void
}) {
  const isCenter = position === 'center'
  const slant = position === 'right' ? 'right-down' : 'left-down'
  const isLong = item.quote.length > REVIEW_PREVIEW_LIMIT
  const showFull = isCenter && isExpanded
  const displayQuote =
    isLong && !showFull
      ? `${item.quote.slice(0, REVIEW_PREVIEW_LIMIT).trimEnd()}…`
      : item.quote

  const offsetTransform =
    position === 'left'
      ? '-translate-x-2.5 -translate-y-2.5 group-hover:-translate-x-3.5 group-hover:-translate-y-3.5'
      : position === 'right'
        ? 'translate-x-2.5 translate-y-2.5 group-hover:translate-x-3.5 group-hover:translate-y-3.5'
        : 'translate-x-2.5 -translate-y-2.5 group-hover:translate-x-3.5 group-hover:-translate-y-3.5'

  const accentFill = isCenter ? '#702D35' : '#C88D94'

  return (
    <motion.article
      layout={!prefersReduced}
      onClick={onSelect}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 16 }}
      animate={{
        opacity: isCenter ? 1 : 0.88,
        scale: isCenter ? 1 : 0.88,
        y: isCenter ? -10 : 22,
      }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReduced ? undefined : { y: isCenter ? -16 : 16 }}
      className={`group relative w-full ${
        isCenter ? 'z-20 cursor-default' : 'z-10 cursor-pointer'
      }`}
    >
      {/* Offset Burgundy / Soft Rose Backing Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-transform duration-500 ease-out ${offsetTransform}`}
      >
        <AsymmetricCardShape
          fill={accentFill}
          slant={slant}
          className="h-full w-full"
        />
      </div>

      {/* Main Ivory Card with Soft Diffused Shadow */}
      <div
        className="relative z-10 px-5 pt-11 pb-8 sm:px-6 sm:pt-12 sm:pb-9 text-center"
        style={{
          filter: isCenter
            ? 'drop-shadow(0 22px 38px rgba(69, 26, 35, 0.14))'
            : 'drop-shadow(0 12px 24px rgba(69, 26, 35, 0.08))',
        }}
      >
        <AsymmetricCardShape
          fill="#FFFFFF"
          slant={slant}
          className="pointer-events-none absolute inset-0 h-full w-full -z-10"
        />

        {/* Overlapping Circular Profile / Initials Avatar */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 -top-7 flex items-center justify-center rounded-full border-4 border-white shadow-sm overflow-hidden ${
            isCenter
              ? 'h-14 w-14 bg-[#702D35] text-[#FCF5F2]'
              : 'h-12 w-12 bg-[#451A23] text-[#F7C1C1]'
          }`}
        >
          {item.avatarUrl ? (
            <img
              src={item.avatarUrl}
              alt={item.patientInitials}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="font-[family-name:var(--font-editorial)] italic text-xl tracking-wider">
              {item.initials}
            </span>
          )}
        </div>

        {/* Patient / Slot Title & Context */}
        <div className="space-y-1">
          <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#292123]">
            {item.patientInitials}
          </h3>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#702D35]/75">
            {item.treatmentContext}
          </p>
        </div>

        {/* Star Rating or Minimal Burgundy Quotation Icon */}
        {item.rating ? (
          <div
            className="my-2.5 flex items-center justify-center gap-1"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-[#D49B35] text-[#D49B35]"
                aria-hidden="true"
              />
            ))}
          </div>
        ) : (
          <div className="my-2.5 flex justify-center">
            <Quote
              className="h-5 w-5 text-[#702D35]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        )}

        {/* Testimonial Copy */}
        <p
          className={`font-[family-name:var(--font-editorial)] italic text-xs sm:text-[13px] leading-relaxed text-[#292123]/80 ${
            showFull ? '' : 'min-h-[78px]'
          }`}
        >
          “{displayQuote}”
        </p>

        {isLong && isCenter && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggleExpand?.()
            }}
            aria-expanded={showFull}
            className="mt-2.5 inline-flex items-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#702D35] hover:text-[#451A23] underline underline-offset-4 cursor-pointer transition-colors"
          >
            {showFull ? 'See less' : 'See more'}
          </button>
        )}
      </div>
    </motion.article>
  )
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null)
  const touchStartXRef = useRef<number | null>(null)
  const { prefersReduced } = useReducedMotionPref()

  const total = BASE_TESTIMONIALS.length
  const activeReview = BASE_TESTIMONIALS[activeIndex]
  const isActiveExpanded = expandedReviewId === activeReview.id

  useEffect(() => {
    if (prefersReduced || isPaused || expandedReviewId !== null) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 5500)
    return () => clearInterval(timer)
  }, [prefersReduced, isPaused, expandedReviewId, total])

  const prev = () => {
    setExpandedReviewId(null)
    setActiveIndex((i) => (i - 1 + total) % total)
  }
  const next = () => {
    setExpandedReviewId(null)
    setActiveIndex((i) => (i + 1) % total)
  }
  const toggleExpandActive = () => {
    setExpandedReviewId((curr) => (curr === activeReview.id ? null : activeReview.id))
  }

  const leftIndex = (activeIndex - 1 + total) % total
  const rightIndex = (activeIndex + 1) % total

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 40) return
    if (deltaX < 0) next()
    else prev()
  }

  return (
    <section
      aria-label="Words from Our Patients"
      className="bg-white py-12 md:py-16 border-t border-[#702D35]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center mb-10 md:mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-3">
            Patient Perspectives
          </p>
          <MaskedHeading
            lines={['Words from Our Patients']}
            className="text-4xl sm:text-5xl lg:text-6xl text-[#292123]"
          />
        </div>

        {/* Desktop 3-Card Dimensional Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hidden lg:grid lg:grid-cols-12 lg:gap-6 items-center max-w-5xl mx-auto pt-4 pb-4"
        >
          <div className="lg:col-span-4">
            <TestimonialCard
              key={`left-${BASE_TESTIMONIALS[leftIndex].id}`}
              item={BASE_TESTIMONIALS[leftIndex]}
              position="left"
              onSelect={prev}
              prefersReduced={prefersReduced}
            />
          </div>

          <div className="lg:col-span-4">
            <TestimonialCard
              key={`center-${activeReview.id}`}
              item={activeReview}
              position="center"
              prefersReduced={prefersReduced}
              isExpanded={isActiveExpanded}
              onToggleExpand={toggleExpandActive}
            />
          </div>

          <div className="lg:col-span-4">
            <TestimonialCard
              key={`right-${BASE_TESTIMONIALS[rightIndex].id}`}
              item={BASE_TESTIMONIALS[rightIndex]}
              position="right"
              onSelect={next}
              prefersReduced={prefersReduced}
            />
          </div>
        </div>

        {/* Mobile Single-Card Swipeable Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="lg:hidden relative pt-8 pb-4"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={BASE_TESTIMONIALS[activeIndex].id}
              initial={prefersReduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-[300px]"
            >
              <TestimonialCard
                item={activeReview}
                position="center"
                prefersReduced={prefersReduced}
                isExpanded={isActiveExpanded}
                onToggleExpand={toggleExpandActive}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Pagination & Arrow Controls */}
        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white text-[#702D35] transition-colors hover:bg-[#702D35] hover:text-[#FCF5F2] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {BASE_TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpandedReviewId(null)
                    setActiveIndex(idx)
                  }}
                  aria-label={`View story ${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#702D35]'
                      : 'w-3 border border-[#702D35]/40 bg-transparent hover:bg-[#702D35]/25'
                  }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white text-[#702D35] transition-colors hover:bg-[#702D35] hover:text-[#FCF5F2] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Google Business Profile Link */}
        <div className="mt-6 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#702D35] hover:text-[#451A23] transition-colors border-b border-[#702D35]/30 pb-1"
          >
            <span>Read Verified Reviews on Google</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
