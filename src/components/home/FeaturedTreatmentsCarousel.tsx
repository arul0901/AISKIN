import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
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
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const { prefersReduced } = useReducedMotionPref()

  const scrollByCard = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth ?? 360
    const delta = direction === 'left' ? -(cardWidth + 24) : cardWidth + 24
    scrollRef.current.scrollBy({ left: delta, behavior: 'smooth' })
  }

  const scrollToSlide = (idx: number) => {
    if (!scrollRef.current) return
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth ?? 360
    scrollRef.current.scrollTo({ left: idx * (cardWidth + 24), behavior: 'smooth' })
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = el.firstElementChild?.clientWidth ?? 360
    const idx = Math.round(el.scrollLeft / (cardWidth + 24))
    setActiveSlide(Math.max(0, Math.min(FEATURED_TREATMENTS.length - 1, idx)))
  }

  return (
    <section className="relative bg-gradient-to-b from-[#702D35] via-[#592128] to-[#451A23] text-[#FCF5F2] py-14 md:py-28 overflow-hidden">
      {/* Subtle Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[26rem] w-[26rem] rounded-full bg-[#F7C1C1]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-[#D4AF7A]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12 md:mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1] mb-3">
              Curated Modalities
            </p>
            <MaskedHeading
              lines={['Featured Treatments']}
              className="text-4xl sm:text-5xl lg:text-6xl text-[#FCF5F2]"
            />
          </div>

          <div className="flex items-center gap-4">
            <span className="font-[family-name:var(--font-editorial)] italic text-base tracking-[0.12em] text-[#F7C1C1]">
              0{activeSlide + 1}{' '}
              <span className="text-[#FCF5F2]/40 not-italic text-xs">
                / 0{FEATURED_TREATMENTS.length}
              </span>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard('left')}
                aria-label="Previous featured treatment"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF7A]/55 bg-[#451A23]/40 text-[#F7C1C1] backdrop-blur-xs transition-all duration-300 hover:bg-[#F7C1C1] hover:border-[#F7C1C1] hover:text-[#292123] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('right')}
                aria-label="Next featured treatment"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF7A]/55 bg-[#451A23]/40 text-[#F7C1C1] backdrop-blur-xs transition-all duration-300 hover:bg-[#F7C1C1] hover:border-[#F7C1C1] hover:text-[#292123] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Luxury Card Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6 pt-2 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
        >
          {FEATURED_TREATMENTS.map((treatment, idx) => {
            const title = DISPLAY_TITLES[treatment.id] ?? treatment.name
            const categoryLabel = CATEGORY_LABELS[treatment.id] ?? 'Clinical Care'

            return (
              <motion.article
                key={treatment.id}
                
                
                
                whileHover={prefersReduced ? undefined : { y: -8 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative snap-center sm:snap-start shrink-0 w-[84vw] max-w-[315px] sm:w-[350px] lg:w-[365px] flex flex-col rounded-2xl border border-[#D4AF7A]/40 bg-gradient-to-b from-[#542027]/95 to-[#3D161E]/95 ring-1 ring-inset ring-[#F7C1C1]/12 overflow-hidden shadow-xl transition-all duration-500 hover:border-[#F7C1C1]/75 hover:shadow-2xl"
              >
                {/* Top Champagne-Gold Accent Line */}
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF7A]/70 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Subtle Diagonal Sheen Sweep on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-[#F7C1C1]/8 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full z-20"
                />

                {/* Card Image Container */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[16/10] sm:aspect-[4/3.9] w-full overflow-hidden rounded-xl border border-[#F7C1C1]/15 bg-[#2A0E14]">
                    <img
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#3D161E]/85 via-[#3D161E]/15 to-transparent"
                    />

                    {/* Top-Left Index & Category Glass Bar */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#F7C1C1]/30 bg-[#3D161E]/75 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#F7C1C1] backdrop-blur-md">
                        <span className="font-[family-name:var(--font-editorial)] italic text-xs text-[#FCF5F2]">
                          0{idx + 1}
                        </span>
                        <span className="h-2.5 w-[1px] bg-[#F7C1C1]/35" />
                        <span>{categoryLabel}</span>
                      </span>
                    </div>

                    {/* Bottom Image Metadata */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      {treatment.requiresMedicalAssessment ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3D161E]/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#FCF5F2]/85 backdrop-blur-xs">
                          <ShieldCheck className="h-3 w-3 text-[#F7C1C1]" />
                          <span>Medical Assessment</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3D161E]/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#FCF5F2]/85 backdrop-blur-xs">
                          <span>Personalized Facial</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-6 sm:pt-5 space-y-3 sm:space-y-5">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.7rem] text-[#FCF5F2] transition-colors duration-300 group-hover:text-[#F7C1C1]">
                      {title}
                    </h3>

                    {/* Expanding Gold Hairline */}
                    <div className="my-2 sm:my-3 h-[1px] w-8 bg-[#D4AF7A]/70 transition-all duration-500 group-hover:w-14 group-hover:bg-[#F7C1C1]" />

                    <p className="text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/75 line-clamp-2">
                      {treatment.shortSummary}
                    </p>
                  </div>

                  {/* Polished Action Footer */}
                  <div className="pt-3 sm:pt-4 border-t border-[#F7C1C1]/15 flex items-center justify-between gap-3">
                    <Link
                      to={`/contact?treatment=${encodeURIComponent(title)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FCF5F2] pl-4 pr-2.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#702D35] transition-all duration-300 hover:bg-[#F7C1C1] hover:text-[#292123]"
                    >
                      <span>Consult</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#702D35] text-[#FCF5F2] transition-transform duration-300 group-hover:rotate-12">
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </Link>

                    <Link
                      to={`/services?category=${treatment.categoryId}`}
                      className="rose-underline text-xs uppercase tracking-[0.15em] text-[#F7C1C1]/85 hover:text-[#FCF5F2] py-2"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Interactive Progress Dots + Clinical Note */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {FEATURED_TREATMENTS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Go to ${DISPLAY_TITLES[t.id] ?? t.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeSlide
                    ? 'w-9 bg-[#F7C1C1]'
                    : 'w-2.5 bg-[#F7C1C1]/25 hover:bg-[#F7C1C1]/50'
                }`}
              />
            ))}
          </div>

          <p className="text-xs text-[#FCF5F2]/60">
            Individual suitability and expected outcomes are discussed in person
            following a clinical evaluation.
          </p>
        </div>
      </div>
    </section>
  )
}


