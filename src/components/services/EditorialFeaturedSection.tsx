import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

interface EditorialFeature {
  id: string
  title: string
  description: string
  treatments: string[]
  to: string
  bgClass: string
  textClass: string
  mutedClass: string
  spanClass: string
  patternType: 'contours' | 'waves' | 'grid' | 'rings'
}

const EDITORIAL_FEATURES: EditorialFeature[] = [
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    description:
      'Barrier-respecting clinical facials, dermal hydration, and controlled resurfacing tailored to skin clarity.',
    treatments: ['Hydra Facial', 'Skin Booster', 'Skinvive', 'Japanese Vitamin Glow Facial'],
    to: '/services?category=facials-skin-rejuvenation',
    bgClass: 'bg-[#702D35]',
    textClass: 'text-[#FCF5F2]',
    mutedClass: 'text-[#F7C1C1]',
    spanClass: 'lg:col-span-7',
    patternType: 'contours',
  },
  {
    id: 'hair-restoration',
    title: 'Hair Restoration',
    description:
      'Medical trichology evaluations paired with follicular growth-factor and light-based scalp support.',
    treatments: ['GFC – Hair', 'PRP – Hair', 'Peptide Hair Therapy', 'Hair Growth IV'],
    to: '/services?category=hair-scalp',
    bgClass: 'bg-[#FCF5F2] border border-[#702D35]/15',
    textClass: 'text-[#292123]',
    mutedClass: 'text-[#702D35]',
    spanClass: 'lg:col-span-5',
    patternType: 'waves',
  },
  {
    id: 'advanced-laser',
    title: 'Advanced Laser Care',
    description:
      'Targeted wavelength technologies calibrated for skin tone, texture refinement, and hair reduction.',
    treatments: ['Carbon Laser', 'Nd:YAG Laser', 'Fractional CO2 Laser', 'Laser Hair Removal'],
    to: '/services?category=advanced-laser',
    bgClass: 'bg-[#F7C1C1]/45 border border-[#702D35]/12',
    textClass: 'text-[#292123]',
    mutedClass: 'text-[#702D35]',
    spanClass: 'lg:col-span-5',
    patternType: 'grid',
  },
  {
    id: 'facial-aesthetics',
    title: 'Facial Aesthetics',
    description:
      'Anatomy-guided injectables and non-surgical lifting designed for subtle, natural facial balance.',
    treatments: ['Botox', 'Fillers', 'HIFU', 'NCTF & PDRN'],
    to: '/services?category=anti-aging-injectables',
    bgClass: 'bg-[#451A23]',
    textClass: 'text-[#FCF5F2]',
    mutedClass: 'text-[#F7C1C1]',
    spanClass: 'lg:col-span-7',
    patternType: 'rings',
  },
]

function LineArtPattern({ type }: { type: EditorialFeature['patternType'] }) {
  if (type === 'contours') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-8 -bottom-8 h-56 w-56 opacity-10"
      >
        <circle cx="120" cy="120" r="85" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="60" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="35" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }
  if (type === 'waves') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-4 -bottom-4 h-48 w-48 opacity-10"
      >
        <path d="M10 140 Q 60 90, 120 140 T 200 120" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M10 165 Q 60 115, 120 165 T 200 145" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    )
  }
  if (type === 'grid') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-44 opacity-10"
      >
        <path d="M 30 0 L 30 180 M 80 0 L 80 180 M 130 0 L 130 180 M 0 45 L 180 45 M 0 95 L 180 95 M 0 145 L 180 145" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 opacity-10"
    >
      <ellipse cx="110" cy="90" rx="80" ry="50" fill="none" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="110" cy="90" rx="50" ry="80" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function EditorialFeaturedSection() {
  const [openMobileId, setOpenMobileId] = useState<string | null>(EDITORIAL_FEATURES[0].id)

  return (
    <section className="bg-white py-18 md:py-24 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
            Featured Pillars
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123]">
            Signature Aesthetic Disciplines
          </h2>
        </div>

        {/* Desktop 2x2 Asymmetric Composition (No Image Thumbnails) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6">
          {EDITORIAL_FEATURES.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className={`group relative overflow-hidden rounded-3xl p-9 min-h-[300px] flex flex-col justify-between transition-colors duration-300 ${item.spanClass} ${item.bgClass} ${item.textClass}`}
            >
              <LineArtPattern type={item.patternType} />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <h3 className="font-[family-name:var(--font-display)] text-3xl xl:text-4xl transition-transform duration-500 group-hover:translate-x-1">
                  {item.title}
                </h3>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="relative z-10 space-y-4">
                <p className="text-sm leading-relaxed opacity-85 max-w-md">
                  {item.description}
                </p>

                {/* Hover reveal of associated treatments without shifting grid dimensions */}
                <div className="flex flex-wrap gap-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {item.treatments.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-current/25 px-3 py-1 text-[11px] tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Expandable Accordion Cards */}
        <div className="lg:hidden space-y-3.5">
          {EDITORIAL_FEATURES.map((item) => {
            const isOpen = openMobileId === item.id
            return (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-2xl p-6 ${item.bgClass} ${item.textClass}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenMobileId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl">
                    {item.title}
                  </h3>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 space-y-4">
                        <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.treatments.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-current/25 px-3 py-1 text-[10px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={item.to}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] ${item.mutedClass}`}
                        >
                          <span>Explore Category</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
