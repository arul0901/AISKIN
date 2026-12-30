import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import {
  ArrowUpRight,
  Compass,
  Droplets,
  Feather,
  FlaskConical,
  HeartPulse,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { ALL_TREATMENTS } from '../../data/treatments'
import type { ServiceCategoryId, TreatmentItem } from '../../types/treatment'
import { LaserBodyAreaSelector } from './LaserBodyAreaSelector'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

type ExplorerTabId =
  | 'all'
  | 'skin'
  | 'hair'
  | 'laser'
  | 'facial-aesthetics'
  | 'body-aesthetics'
  | 'medi-facials'
  | 'chemical-peels'

interface ExplorerTab {
  id: ExplorerTabId
  label: string
  description: string
  matcher: (t: TreatmentItem) => boolean
}

const EXPLORER_TABS: ExplorerTab[] = [
  {
    id: 'all',
    label: 'All Treatments',
    description: 'Complete directory of AISkin skin, hair, laser, and aesthetic modalities.',
    matcher: () => true,
  },
  {
    id: 'skin',
    label: 'Skin',
    description: 'Skin boosters, regenerative dermal care, and benign lesion treatments.',
    matcher: (t) =>
      [
        'skin-booster',
        'skinvive',
        'microneedling-face',
        'prp-face',
        'prf',
        'bio-filler',
        'exosomes',
        'mesotherapy',
        'microdermabrasion',
        'pdrn',
        'skin-tag-removal',
        'mole-removal',
        'wart-removal',
        'glutathione-iv',
        'skin-lightening-injection',
        'nad-plus-injection',
        'skin-brightening-injection',
      ].includes(t.id),
  },
  {
    id: 'hair',
    label: 'Hair',
    description: 'Medical scalp assessments and follicular wellness protocols.',
    matcher: (t) => t.categoryId === 'hair-scalp',
  },
  {
    id: 'laser',
    label: 'Laser',
    description: 'Advanced skin lasers and customizable laser hair reduction.',
    matcher: (t) =>
      t.categoryId === 'advanced-laser' || t.categoryId === 'laser-hair-removal',
  },
  {
    id: 'facial-aesthetics',
    label: 'Facial Aesthetics',
    description: 'Physician-led injectables and non-surgical facial harmony care.',
    matcher: (t) =>
      ['botox', 'fillers', 'thread-lift', 'hifu', 'nctf', 'gfc-face', 'pdrn'].includes(
        t.id
      ),
  },
  {
    id: 'body-aesthetics',
    label: 'Body Aesthetics',
    description: 'Non-surgical contouring and medically supervised weight management.',
    matcher: (t) => t.categoryId === 'body-contouring',
  },
  {
    id: 'medi-facials',
    label: 'Medi Facials',
    description: 'Barrier-first clinical facials and gentle LED recovery rituals.',
    matcher: (t) =>
      t.categoryId === 'facials-skin-rejuvenation' &&
      t.id !== 'microneedling-face' &&
      t.id !== 'microdermabrasion',
  },
  {
    id: 'chemical-peels',
    label: 'Chemical Peels',
    description: 'Controlled resurfacing peels calibrated to your skin phototype.',
    matcher: (t) => t.categoryId === 'chemical-peels',
  },
]

const QUERY_TO_TAB: Partial<Record<ServiceCategoryId, ExplorerTabId>> = {
  'facials-skin-rejuvenation': 'medi-facials',
  'hair-scalp': 'hair',
  'anti-aging-injectables': 'facial-aesthetics',
  'chemical-peels': 'chemical-peels',
  'advanced-laser': 'laser',
  'laser-hair-removal': 'laser',
  'body-contouring': 'body-aesthetics',
  'iv-wellness': 'skin',
  'skin-lesion': 'skin',
}

const CATEGORY_ICONS: Record<ServiceCategoryId, LucideIcon> = {
  'facials-skin-rejuvenation': Droplets,
  'hair-scalp': Feather,
  'anti-aging-injectables': Sparkles,
  'chemical-peels': FlaskConical,
  'advanced-laser': Sun,
  'laser-hair-removal': Zap,
  'body-contouring': Compass,
  'iv-wellness': HeartPulse,
  'skin-lesion': Sparkles,
}

interface CategoryExplorerSectionProps {
  onSelectTreatment: (treatment: TreatmentItem) => void
}

export function CategoryExplorerSection({
  onSelectTreatment,
}: CategoryExplorerSectionProps) {
  const [searchParams] = useSearchParams()
  const urlCategory = searchParams.get('category') as ServiceCategoryId | null

  const [activeTab, setActiveTab] = useState<ExplorerTabId>(() =>
    urlCategory && QUERY_TO_TAB[urlCategory] ? QUERY_TO_TAB[urlCategory]! : 'all'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileShowAll, setMobileShowAll] = useState(false)

  const gridRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    if (urlCategory && QUERY_TO_TAB[urlCategory]) {
      setActiveTab(QUERY_TO_TAB[urlCategory]!)
    }
  }, [urlCategory])

  const currentTab =
    EXPLORER_TABS.find((t) => t.id === activeTab) ?? EXPLORER_TABS[0]

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ALL_TREATMENTS.filter((t) => {
      if (!currentTab.matcher(t)) return false
      if (!q) return true
      return (
        t.name.toLowerCase().includes(q) ||
        t.shortSummary.toLowerCase().includes(q)
      )
    })
  }, [currentTab, searchQuery])

  // Subtle staggered card reveal on category or search change
  useEffect(() => {
    if (prefersReduced || !gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.explorer-card')
    if (!cards.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [activeTab, searchQuery, mobileShowAll, prefersReduced])

  const handleTabClick = (tabId: ExplorerTabId) => {
    setActiveTab(tabId)
    setMobileShowAll(false)
    const btn = tabRefs.current[tabId]
    if (btn && window.innerWidth < 1024) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  const mobileVisibleCount = mobileShowAll ? filteredTreatments.length : 6

  return (
    <section
      id="treatment-explorer"
      className="bg-[#FCF5F2] py-18 md:py-24 border-t border-[#702D35]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
              Treatment Directory
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123] leading-[1.05]">
              Explore Our <br />
              <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                Specialised Treatments
              </span>
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#702D35]/60" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setMobileShowAll(false)
              }}
              placeholder="Search treatments..."
              aria-label="Search treatments"
              className="w-full min-h-[48px] rounded-full border border-[#702D35]/20 bg-white pl-11 pr-10 text-base sm:text-sm text-[#292123] placeholder:text-[#292123]/45 focus:border-[#702D35] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#702D35]/60 hover:text-[#702D35] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Swipeable Category Tabs */}
        <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-5 -mx-4 px-4">
          {EXPLORER_TABS.map((tab) => {
            const isActive = tab.id === activeTab
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el
                }}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#702D35] text-[#FCF5F2]'
                    : 'border border-[#702D35]/20 bg-white text-[#292123]/80'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Vertical Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-2 border-t border-b border-[#702D35]/12 py-2">
            {EXPLORER_TABS.map((tab) => {
              const isActive = tab.id === activeTab
              const count = ALL_TREATMENTS.filter(tab.matcher).length
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`group relative w-full flex items-center justify-between px-4 py-3.5 text-left rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#702D35] text-[#FCF5F2]'
                      : 'text-[#292123]/80 hover:bg-white'
                  }`}
                >
                  <span className="font-[family-name:var(--font-display)] text-lg">
                    {tab.label}
                  </span>
                  <span
                    className={`text-[11px] tracking-[0.14em] ${
                      isActive ? 'text-[#F7C1C1]' : 'text-[#702D35]/55'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </aside>

          {/* Right Treatment Cards Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#702D35]/12">
              <p className="text-xs sm:text-sm text-[#292123]/75">
                {currentTab.description}
              </p>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#702D35]">
                {filteredTreatments.length} Services
              </span>
            </div>

            {/* Interactive Body-Area Selector when viewing Laser */}
            {activeTab === 'laser' && <LaserBodyAreaSelector />}

            {filteredTreatments.length === 0 ? (
              <div className="rounded-2xl border border-[#702D35]/15 bg-white py-14 px-6 text-center space-y-3">
                <p className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                  No treatments matched “{searchQuery}”
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveTab('all')
                  }}
                  className="rounded-full bg-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FCF5F2] cursor-pointer"
                >
                  Show All Treatments
                </button>
              </div>
            ) : (
              <>
                <div
                  ref={gridRef}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5"
                >
                  {filteredTreatments.map((treatment, idx) => {
                    const Icon = CATEGORY_ICONS[treatment.categoryId] ?? Sparkles
                    const hiddenOnMobile = idx >= mobileVisibleCount

                    return (
                      <article
                        key={treatment.id}
                        className={`explorer-card group rounded-2xl border border-[#702D35]/12 bg-white p-6 flex flex-col justify-between gap-5 transition-all duration-300 lg:hover:-translate-y-1 lg:hover:border-[#702D35]/45 lg:hover:bg-[#FCF5F2]/85 ${
                          hiddenOnMobile ? 'hidden lg:flex' : 'flex'
                        }`}
                      >
                        <div className="space-y-4">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCF5F2] text-[#702D35] transition-transform duration-300 lg:group-hover:scale-105 lg:group-hover:bg-[#702D35] lg:group-hover:text-[#FCF5F2]">
                            <Icon strokeWidth={1.45} className="h-4 w-4" aria-hidden="true" />
                          </span>

                          <div>
                            <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123] group-hover:text-[#702D35] transition-colors">
                              {treatment.name}
                            </h3>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/72 line-clamp-2">
                              {treatment.shortSummary}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#702D35]/10">
                          <button
                            type="button"
                            onClick={() => onSelectTreatment(treatment)}
                            className="inline-flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-[#702D35] cursor-pointer py-1"
                          >
                            <span>Explore Treatment</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 lg:group-hover:translate-x-0.5 lg:group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Mobile Show More Button */}
                {filteredTreatments.length > 6 && !mobileShowAll && (
                  <div className="lg:hidden pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setMobileShowAll(true)}
                      className="inline-flex items-center justify-center rounded-full border border-[#702D35]/30 bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] hover:bg-[#702D35] hover:text-[#FCF5F2] transition-colors cursor-pointer"
                    >
                      Show More ({filteredTreatments.length - 6} more)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
