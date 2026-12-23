import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { HOME_DISCOVERY_CATEGORIES } from '../../data/treatments'
import type { HomeDiscoveryCategory } from '../../types/treatment'

export function TreatmentDiscoverySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileSheetCategory, setMobileSheetCategory] =
    useState<HomeDiscoveryCategory | null>(null)

  const activeCategory = HOME_DISCOVERY_CATEGORIES[activeIndex]

  return (
    <section className="bg-[#FCF5F2] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
              Treatment Discovery
            </p>
            <MaskedHeading
              lines={['Your Journey to', 'Confidence Begins Here.']}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#292123]"
            />
          </div>

          <Link
            to="/services"
            className="rose-underline self-start md:self-end inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
          >
            <span>View Full Directory</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Desktop Split-Screen Explorer */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Interactive Editorial Category Index */}
          <div className="lg:col-span-6 divide-y divide-[#702D35]/15 border-t border-b border-[#702D35]/15">
            {HOME_DISCOVERY_CATEGORIES.map((category, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative w-full text-left py-5 px-5 transition-colors duration-300 flex items-center justify-between cursor-pointer ${
                    isSelected ? 'bg-white/80' : 'hover:bg-white/40'
                  }`}
                >
                  {/* Gliding Burgundy Active Rail */}
                  {isSelected && (
                    <motion.div
                      layoutId="discoveryActiveRail"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#702D35]"
                    />
                  )}

                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-[family-name:var(--font-editorial)] italic text-base transition-colors ${
                        isSelected
                          ? 'text-[#702D35]'
                          : 'text-[#292123]/35 group-hover:text-[#702D35]/70'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <span
                        className={`block font-[family-name:var(--font-display)] text-2xl xl:text-[1.65rem] transition-colors ${
                          isSelected
                            ? 'text-[#702D35]'
                            : 'text-[#292123]/80 group-hover:text-[#702D35]'
                        }`}
                      >
                        {category.title}
                      </span>
                      <span
                        className={`block text-[10px] uppercase tracking-[0.18em] mt-0.5 transition-colors ${
                          isSelected ? 'text-[#702D35]/75' : 'text-[#292123]/40'
                        }`}
                      >
                        {category.subtitle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'border-[#702D35] bg-[#702D35] text-[#FCF5F2]'
                        : 'border-[#702D35]/20 text-[#702D35] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right: Double-Framed Arched Editorial Showcase */}
          <div className="lg:col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* Champagne-Gold Outer Arch Frame */}
                <div className="arch-frame-soft p-2.5 border border-[#D4AF7A]/60 bg-white shadow-sm">
                  <div className="arch-frame-soft relative aspect-[4/3] w-full overflow-hidden bg-[#451A23]">
                    <motion.img
                      src={activeCategory.image}
                      alt={activeCategory.imageAlt}
                      loading="lazy"
                      initial={{ scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#451A23]/75 via-[#451A23]/10 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FCF5F2]">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                          0{activeIndex + 1} · {activeCategory.subtitle}
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl">
                          {activeCategory.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Editorial Description & Actionable Treatment Pills */}
                <div className="px-1 space-y-5">
                  <p className="text-sm leading-relaxed text-[#292123]/80">
                    {activeCategory.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activeCategory.highlights.map((item) => (
                      <Link
                        key={item}
                        to={`/contact?treatment=${encodeURIComponent(item)}`}
                        className="rounded-full border border-[#702D35]/20 bg-white px-3.5 py-1.5 text-xs text-[#702D35] transition-colors hover:bg-[#702D35] hover:text-[#FCF5F2]"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#702D35]/12 flex items-center justify-between">
                    <Link
                      to={`/services?category=${activeCategory.linkedCategoryId}`}
                      className="rose-underline inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
                    >
                      <span>Explore {activeCategory.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <Link
                      to={`/contact?treatment=${encodeURIComponent(activeCategory.title)}`}
                      className="text-[11px] uppercase tracking-[0.16em] text-[#292123]/60 hover:text-[#702D35]"
                    >
                      Book Assessment →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Swipeable Carousel */}
        <div className="lg:hidden">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-5 px-5">
            {HOME_DISCOVERY_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className="snap-center shrink-0 w-[78vw] max-w-[300px]"
              >
                <button
                  type="button"
                  onClick={() => setMobileSheetCategory(category)}
                  className="w-full text-left group"
                >
                  <div className="arch-frame-soft p-1.5 border border-[#D4AF7A]/60 bg-white">
                    <div className="arch-frame-soft relative aspect-[4/5] w-full overflow-hidden bg-[#451A23]">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#451A23]/85 via-[#451A23]/20 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-[#FCF5F2]">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                          0{idx + 1} · {category.subtitle}
                        </span>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl leading-tight">
                          {category.title}
                        </h3>
                        <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#F7C1C1]">
                          Tap for details <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Detailed Bottom Sheet */}
      <AnimatePresence>
        {mobileSheetCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSheetCategory(null)}
            className="fixed inset-0 z-50 bg-[#292123]/60 backdrop-blur-xs flex items-end lg:hidden"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl bg-[#FCF5F2] p-6 pb-8 text-[#292123] max-h-[85vh] overflow-y-auto"
            >
              <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-[#702D35]/20" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
                    {mobileSheetCategory.subtitle}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl text-[#292123]">
                    {mobileSheetCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetCategory(null)}
                  aria-label="Close details"
                  className="rounded-full border border-[#702D35]/20 p-2 text-[#702D35]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#292123]/80">
                {mobileSheetCategory.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {mobileSheetCategory.highlights.map((item) => (
                  <Link
                    key={item}
                    to={`/contact?treatment=${encodeURIComponent(item)}`}
                    onClick={() => setMobileSheetCategory(null)}
                    className="rounded-full border border-[#702D35]/20 bg-white px-3 py-1 text-xs text-[#702D35]"
                  >
                    {item}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <Link
                  to={`/services?category=${mobileSheetCategory.linkedCategoryId}`}
                  onClick={() => setMobileSheetCategory(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#702D35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FCF5F2]"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
