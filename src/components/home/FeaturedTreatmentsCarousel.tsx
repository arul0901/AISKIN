import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { FEATURED_TREATMENTS } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const DISPLAY_TITLES: Record<string, string> = {
  'hydra-facial': 'Hydra Facial',
  'skin-booster': 'Skin Boosters',
  'lhr-full-body': 'Laser Hair Removal',
  'gfc-hair': 'Hair Restoration',
  hifu: 'HIFU',
  botox: 'Anti-Aging Treatments',
}

const CATEGORY_LABELS: Record<string, string> = {
  'hydra-facial': 'Skin Rejuvenation',
  'skin-booster': 'Dermal Hydration',
  'lhr-full-body': 'Laser Aesthetics',
  'gfc-hair': 'Hair & Scalp',
  hifu: 'Non-Surgical Lift',
  botox: 'Facial Harmony',
}

export function FeaturedTreatmentsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState<number | null>(null)

  const imageStageRef = useRef<HTMLDivElement>(null)
  const incomingLayerRef = useRef<HTMLDivElement>(null)
  const incomingImgRef = useRef<HTMLImageElement>(null)
  const overlayTextRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Array<HTMLDivElement | null>>([])
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])
  const touchStartXRef = useRef<number | null>(null)

  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  const total = FEATURED_TREATMENTS.length
  const activeTreatment = FEATURED_TREATMENTS[activeIndex]
  const activeTitle = DISPLAY_TITLES[activeTreatment.id] ?? activeTreatment.name
  const activeCategory =
    CATEGORY_LABELS[activeTreatment.id] ?? 'Clinical Care'

  const prevTreatment =
    prevIndex !== null ? FEATURED_TREATMENTS[prevIndex] : null

  // Preload next likely treatment image
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % total
    const nextImg = new Image()
    nextImg.src = FEATURED_TREATMENTS[nextIdx].image
  }, [activeIndex, total])

  // Synchronized GSAP animations: image clip-path reveal, accordion height, stagger & progress
  useEffect(() => {
    // 1. Progress bar update
    const ratio = (activeIndex + 1) / total
    if (progressFillRef.current) {
      if (prefersReduced) {
        progressFillRef.current.style.transform = `scaleX(${ratio})`
      } else {
        gsap.to(progressFillRef.current, {
          scaleX: ratio,
          duration: 0.55,
          ease: 'power3.out',
        })
      }
    }

    // 2. Accordion smooth height & staggered text reveal
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return
      const isOpen = idx === activeIndex
      const staggerEls = panel.querySelectorAll('.acc-stagger')

      if (prefersReduced) {
        panel.style.height = isOpen ? 'auto' : '0px'
        panel.style.opacity = isOpen ? '1' : '0'
        return
      }

      if (isOpen) {
        gsap.killTweensOf(panel)
        gsap.to(panel, {
          height: 'auto',
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
        })
        if (staggerEls.length > 0) {
          gsap.fromTo(
            staggerEls,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.06,
              delay: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          )
        }
      } else {
        gsap.killTweensOf(panel)
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
        })
      }
    })

    // 3. Cinematic vertical clip-path image reveal + internal scale
    if (!prefersReduced && incomingLayerRef.current) {
      gsap.fromTo(
        incomingLayerRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.8,
          ease: 'power3.out',
        }
      )
    }

    if (!prefersReduced && incomingImgRef.current) {
      gsap.fromTo(
        incomingImgRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 0.95, ease: 'power3.out' }
      )
    }

    if (!prefersReduced && overlayTextRef.current) {
      gsap.fromTo(
        overlayTextRef.current,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )
    }
  }, [activeIndex, prefersReduced, total])

  const selectTreatment = (idx: number, scrollIntoViewOnMobile = false) => {
    if (idx === activeIndex) return
    setPrevIndex(activeIndex)
    setActiveIndex(idx)

    if (scrollIntoViewOnMobile && window.innerWidth < 1024) {
      const target = itemRefs.current[idx]
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }, 120)
      }
    }
  }

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      selectTreatment((idx + 1) % total)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      selectTreatment((idx - 1 + total) % total)
    }
  }

  // Gentle desktop pointer parallax on the left photograph
  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowHeavyMotion || !incomingImgRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(incomingImgRef.current, {
      x: -nx * 14,
      y: -ny * 14,
      duration: 0.7,
      ease: 'power2.out',
    })
  }

  const handleImageMouseLeave = () => {
    if (!allowHeavyMotion || !incomingImgRef.current) return
    gsap.to(incomingImgRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'power2.out',
    })
  }

  // Mobile horizontal swipe between treatment photographs
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 40) return
    if (deltaX < 0) {
      selectTreatment((activeIndex + 1) % total)
    } else {
      selectTreatment((activeIndex - 1 + total) % total)
    }
  }

  return (
    <section className="relative bg-gradient-to-b from-[#702D35] via-[#592128] to-[#451A23] text-[#FCF5F2] py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Progress Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1] mb-3">
              Curated Modalities
            </p>
            <MaskedHeading
              lines={['Featured Treatments']}
              className="text-4xl sm:text-5xl lg:text-6xl text-[#FCF5F2]"
            />
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <span className="font-[family-name:var(--font-editorial)] italic text-base text-[#F7C1C1]">
              0{activeIndex + 1}{' '}
              <span className="not-italic text-xs text-[#FCF5F2]/45">
                / 0{total}
              </span>
            </span>
            <div className="h-[1.5px] w-28 bg-[#F7C1C1]/20 overflow-hidden">
              <div
                ref={progressFillRef}
                className="h-full w-full origin-left bg-[#F7C1C1]"
                style={{ transform: `scaleX(${1 / total})` }}
              />
            </div>
          </div>
        </div>

        {/* Asymmetric 55% Photograph / 45% Editorial Accordion Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-8 lg:gap-12 items-stretch">
          {/* LEFT (55%): Large Treatment Photograph with Cinematic Clip-Path Transition */}
          <div
            ref={imageStageRef}
            onMouseMove={handleImageMouseMove}
            onMouseLeave={handleImageMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[540px] w-full overflow-hidden rounded-2xl bg-[#2F1016]"
          >
            {/* Outgoing Image Layer */}
            {prevTreatment && (
              <div className="absolute inset-0">
                <img
                  src={prevTreatment.image}
                  alt={prevTreatment.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {/* Incoming Active Image Layer */}
            <div
              key={activeTreatment.id}
              ref={incomingLayerRef}
              className="absolute inset-0 overflow-hidden"
            >
              <img
                ref={incomingImgRef}
                src={activeTreatment.image}
                alt={activeTreatment.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>

            {/* Minimal Readability Gradient Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1016]/85 via-[#2F1016]/15 to-transparent"
            />

            {/* Minimal Overlay: Active Treatment Name & Category */}
            <div
              ref={overlayTextRef}
              className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                  {activeCategory}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#FCF5F2]">
                  {activeTitle}
                </p>
              </div>
              <span className="lg:hidden text-[10px] uppercase tracking-[0.16em] text-[#FCF5F2]/70">
                Swipe →
              </span>
            </div>
          </div>

          {/* RIGHT (45%): Editorial Treatment Accordion */}
          <div
            role="tablist"
            aria-label="Featured Treatments Navigation"
            className="flex flex-col justify-center divide-y divide-[#F7C1C1]/18 border-t border-b border-[#F7C1C1]/18"
          >
            {FEATURED_TREATMENTS.map((treatment, idx) => {
              const isActive = idx === activeIndex
              const title = DISPLAY_TITLES[treatment.id] ?? treatment.name

              return (
                <div
                  key={treatment.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  className={`transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#F7C1C1] text-[#292123]'
                      : 'bg-transparent text-[#FCF5F2] hover:bg-[#FCF5F2]/[0.04]'
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-expanded={isActive}
                    onClick={() => selectTreatment(idx, true)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="group w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCF5F2]"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-[family-name:var(--font-editorial)] italic text-sm transition-colors ${
                          isActive ? 'text-[#702D35]' : 'text-[#F7C1C1]/70'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-[family-name:var(--font-display)] text-xl sm:text-2xl truncate">
                        {title}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#702D35] bg-[#702D35] text-[#FCF5F2]'
                          : 'border-[#F7C1C1]/35 text-[#F7C1C1] group-hover:border-[#F7C1C1] group-hover:translate-x-0.5'
                      }`}
                    >
                      {isActive ? (
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      ) : (
                        <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                      )}
                    </span>
                  </button>

                  {/* Expandable Description & Links */}
                  <div
                    ref={(el) => {
                      panelRefs.current[idx] = el
                    }}
                    className="overflow-hidden"
                    style={{
                      height: idx === 0 ? 'auto' : 0,
                      opacity: idx === 0 ? 1 : 0,
                    }}
                  >
                    <div className="px-5 sm:px-6 pb-6 pl-12 sm:pl-14 space-y-4">
                      <p className="acc-stagger text-xs sm:text-sm leading-relaxed text-[#292123]/82">
                        {treatment.shortSummary}
                      </p>

                      <div className="acc-stagger flex flex-wrap items-center gap-5 pt-1">
                        <Link
                          to={`/services?category=${treatment.categoryId}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] hover:underline"
                        >
                          <span>Explore Treatment</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>

                        <Link
                          to={`/contact?treatment=${encodeURIComponent(title)}`}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#292123]/75 hover:text-[#702D35]"
                        >
                          <span>Book Consultation →</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <p className="mt-8 text-xs text-[#FCF5F2]/60">
          Individual suitability and expected outcomes are discussed in person
          following a clinical evaluation.
        </p>
      </div>
    </section>
  )
}
