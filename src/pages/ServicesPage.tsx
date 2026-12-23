import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { SEOHead } from '../components/ui/SEOHead'
import { MaskedHeading } from '../components/ui/MaskedHeading'
import { LaserBodyAreaSelector } from '../components/services/LaserBodyAreaSelector'
import { TreatmentDetailDrawer } from '../components/services/TreatmentDetailDrawer'
import {
  ALL_TREATMENTS,
  CLINIC_IMAGERY,
  SERVICE_CATEGORIES,
} from '../data/treatments'
import type { ServiceCategoryId, TreatmentItem } from '../types/treatment'

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') as ServiceCategoryId | null

  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>(
    initialCategory && SERVICE_CATEGORIES.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'all'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [drawerTreatment, setDrawerTreatment] = useState<TreatmentItem | null>(null)

  useEffect(() => {
    const param = searchParams.get('category') as ServiceCategoryId | null
    if (param && SERVICE_CATEGORIES.some((c) => c.id === param)) {
      setSelectedCategory(param)
    }
  }, [searchParams])

  const handleCategorySelect = (catId: ServiceCategoryId | 'all') => {
    setSelectedCategory(catId)
    if (catId === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: catId }, { replace: true })
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const visibleCategories = useMemo(() => {
    return SERVICE_CATEGORIES.filter((cat) => {
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) return false
      if (!normalizedQuery) return true
      const hasMatchingTreatment = ALL_TREATMENTS.some(
        (t) =>
          t.categoryId === cat.id &&
          (t.name.toLowerCase().includes(normalizedQuery) ||
            t.shortSummary.toLowerCase().includes(normalizedQuery))
      )
      return (
        cat.title.toLowerCase().includes(normalizedQuery) || hasMatchingTreatment
      )
    })
  }, [selectedCategory, normalizedQuery])

  return (
    <>
      <SEOHead
        title="Treatments & Services | AISkin – Aesthetics & Anti-Aging"
        description="Explore AISkin’s searchable directory of facials, hair restoration, anti-aging injectables, chemical peels, laser treatments, body contouring, and IV wellness care."
        canonicalPath="/services"
      />

      {/* Premium Services Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#702D35] via-[#592129] to-[#451A23] text-[#FCF5F2] pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1] mb-4">
                Treatment Directory
              </p>
              <MaskedHeading
                as="h1"
                immediate
                lines={['Personalized Aesthetic', '& Anti-Aging Care']}
                className="text-4xl sm:text-6xl lg:text-7xl leading-[1.03] text-[#FCF5F2]"
              />
              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
                Explore our nine clinical categories. Treatments requiring medical
                assessment are evaluated in person prior to care, and all clinical
                copy is subject to practitioner review.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="arch-frame relative aspect-[4/3] w-full max-w-md overflow-hidden border border-[#F7C1C1]/30">
                <img
                  src={CLINIC_IMAGERY.facialGlow}
                  alt="Clinical skincare treatment at AISkin"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#451A23]/55 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Search & Category Filter Bar */}
      <div className="sticky top-[64px] md:top-[72px] z-30 bg-[#FCF5F2]/95 backdrop-blur-md border-b border-[#702D35]/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-4 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#702D35]/60" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments (e.g., Hydra Facial, Botox, HIFU)..."
                aria-label="Search treatments"
                className="w-full rounded-full border border-[#702D35]/25 bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm text-[#292123] placeholder:text-[#292123]/45 focus:border-[#702D35] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#702D35]/60 hover:text-[#702D35]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="text-xs text-[#292123]/60">
              {ALL_TREATMENTS.length} specialized treatments across 9 categories
            </span>
          </div>

          {/* Category Navigation Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs tracking-wide transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#702D35] text-[#FCF5F2]'
                  : 'border border-[#702D35]/20 bg-white text-[#292123]/80 hover:border-[#702D35]'
              }`}
            >
              All Categories
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs tracking-wide transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#702D35] text-[#FCF5F2]'
                    : 'border border-[#702D35]/20 bg-white text-[#292123]/80 hover:border-[#702D35]'
                }`}
              >
                {cat.code}. {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Categorized Treatment Sections */}
      <section className="bg-[#FCF5F2] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-20">
          {visibleCategories.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-[family-name:var(--font-display)] text-3xl text-[#292123]">
                No treatments matched “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCategorySelect('all')
                }}
                className="rounded-full bg-[#702D35] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FCF5F2] cursor-pointer"
              >
                Reset Directory
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category) => {
                const categoryTreatments = ALL_TREATMENTS.filter((t) => {
                  if (t.categoryId !== category.id) return false
                  if (!normalizedQuery) return true
                  return (
                    t.name.toLowerCase().includes(normalizedQuery) ||
                    t.shortSummary.toLowerCase().includes(normalizedQuery) ||
                    category.title.toLowerCase().includes(normalizedQuery)
                  )
                })

                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    id={category.id}
                    className="scroll-mt-40"
                  >
                    {/* Category Editorial Header */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#702D35]/15 mb-8">
                      <div className="lg:col-span-8">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
                          Category {category.code} · {category.tagline}
                        </span>
                        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl text-[#292123]">
                          {category.title}
                        </h2>
                      </div>
                      <p className="lg:col-span-4 text-xs sm:text-sm leading-relaxed text-[#292123]/75">
                        {category.description}
                      </p>
                    </div>

                    {/* Interactive Body-Area Selector for Category F */}
                    {category.id === 'laser-hair-removal' && (
                      <LaserBodyAreaSelector />
                    )}

                    {/* Expandable Treatment Rows */}
                    <div className="divide-y divide-[#702D35]/12 border-b border-[#702D35]/12">
                      {categoryTreatments.map((treatment) => {
                        const isExpanded = expandedId === treatment.id
                        return (
                          <div key={treatment.id} className="py-5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                                    {treatment.name}
                                  </h3>
                                  {treatment.requiresMedicalAssessment && (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-[#702D35]/25 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#702D35]">
                                      <ShieldCheck className="h-3 w-3" />
                                      Medical Assessment
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs sm:text-sm text-[#292123]/70 max-w-2xl">
                                  {treatment.shortSummary}
                                </p>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedId(isExpanded ? null : treatment.id)
                                  }
                                  aria-expanded={isExpanded}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#702D35]/25 px-4 py-2 text-xs text-[#702D35] hover:bg-[#702D35]/5 transition-colors cursor-pointer"
                                >
                                  <span>{isExpanded ? 'Hide Details' : 'Clinical Info'}</span>
                                  <ChevronDown
                                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setDrawerTreatment(treatment)}
                                  className="hidden sm:inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#702D35] hover:underline cursor-pointer"
                                >
                                  Full Sheet
                                </button>

                                <Link
                                  to={`/contact?treatment=${encodeURIComponent(
                                    treatment.name
                                  )}`}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#702D35] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
                                >
                                  <span>Consult</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            </div>

                            {/* Inline Expandable Clinical Details */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.28 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-5 rounded-xl bg-white p-5 border border-[#702D35]/12 text-xs leading-relaxed text-[#292123]/80">
                                    <div>
                                      <p className="font-semibold uppercase tracking-[0.14em] text-[#702D35] mb-1.5">
                                        Overview
                                      </p>
                                      <p>{treatment.overview}</p>
                                    </div>
                                    <div>
                                      <p className="font-semibold uppercase tracking-[0.14em] text-[#702D35] mb-1.5">
                                        Suitability
                                      </p>
                                      <p>{treatment.suitability}</p>
                                    </div>
                                    <div>
                                      <p className="font-semibold uppercase tracking-[0.14em] text-[#702D35] mb-1.5">
                                        Potential Risks
                                      </p>
                                      <p>{treatment.potentialRisks}</p>
                                    </div>
                                    <div>
                                      <p className="font-semibold uppercase tracking-[0.14em] text-[#702D35] mb-1.5">
                                        Aftercare
                                      </p>
                                      <p>{treatment.aftercare}</p>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          )}
        </div>
      </section>

      <TreatmentDetailDrawer
        treatment={drawerTreatment}
        onClose={() => setDrawerTreatment(null)}
      />
    </>
  )
}
