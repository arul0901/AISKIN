import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ShieldCheck, X } from 'lucide-react'
import { ALL_TREATMENTS } from '../../data/treatments'
import type { TreatmentItem } from '../../types/treatment'

interface ConcernOption {
  id: string
  title: string
  summary: string
  treatmentIds: string[]
}

const CONCERN_OPTIONS: ConcernOption[] = [
  {
    id: 'acne-scars',
    title: 'Acne & Acne Scars',
    summary:
      'Clarifying resurfacing peels, laser toning, and regenerative dermal protocols evaluated to support smoother surface texture.',
    treatmentIds: ['black-peel', 'microneedling-face', 'fractional-co2-laser', 'prp-face'],
  },
  {
    id: 'pigmentation',
    title: 'Pigmentation',
    summary:
      'Clinician-selected brightening peels, pigment-targeted wavelengths, and antioxidant infusions matched to your skin phototype.',
    treatmentIds: ['yellow-peel', 'nd-yag-laser', 'glutathione-iv', 'azelaic-peel'],
  },
  {
    id: 'uneven-tone',
    title: 'Uneven Skin Tone',
    summary:
      'Gentle exfoliation, vitamin-enriched facials, and laser toning discussed during an in-person skin evaluation.',
    treatmentIds: ['japanese-vitamin-glow-facial', 'carbon-laser', 'mandelic-peel', 'nctf'],
  },
  {
    id: 'fine-lines',
    title: 'Fine Lines',
    summary:
      'Physician-guided neuromodulators, skin boosters, and non-surgical lifting options tailored to natural expression.',
    treatmentIds: ['botox', 'skin-booster', 'skinvive', 'hifu'],
  },
  {
    id: 'hair-thinning',
    title: 'Hair Thinning',
    summary:
      'Structured scalp evaluations paired with autologous growth factor, peptide, and light-based follicular support.',
    treatmentIds: ['gfc-hair', 'prp-hair', 'peptide-hair-therapy', 'low-level-light-therapy'],
  },
  {
    id: 'unwanted-hair',
    title: 'Unwanted Hair',
    summary:
      'Zone-specific laser hair reduction calibrated for comfort and skin-tone safety across facial and body areas.',
    treatmentIds: ['lhr-face', 'lhr-hands', 'lhr-legs', 'lhr-full-body'],
  },
  {
    id: 'skin-texture',
    title: 'Skin Texture',
    summary:
      'Controlled resurfacing and dermal hydration modalities aimed at barrier resilience and refined surface feel.',
    treatmentIds: ['hydra-facial', 'microdermabrasion', 'microneedling-face', 'pdrn'],
  },
  {
    id: 'dullness',
    title: 'Dullness',
    summary:
      'Oxygenating facials, hydrating infusions, and gentle enzymatic peels designed to refresh tired-looking skin.',
    treatmentIds: ['oxygeneo-facial', 'ice-and-fire-facial', 'pumpkin-peel', 'led-therapy'],
  },
]

interface ConcernDiscoverySectionProps {
  onSelectTreatment: (treatment: TreatmentItem) => void
  onConsultConcern: (concernTitle: string) => void
}

export function ConcernDiscoverySection({
  onSelectTreatment,
  onConsultConcern,
}: ConcernDiscoverySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(CONCERN_OPTIONS[0].id)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  const activeConcern =
    CONCERN_OPTIONS.find((c) => c.id === selectedId) ?? CONCERN_OPTIONS[0]

  const matchedTreatments = activeConcern.treatmentIds
    .map((id) => ALL_TREATMENTS.find((t) => t.id === id))
    .filter((t): t is TreatmentItem => Boolean(t))

  const handleSelectConcern = (id: string) => {
    setSelectedId(id)
    if (window.innerWidth < 1024) {
      setMobileSheetOpen(true)
    }
  }

  return (
    <section className="bg-white py-18 md:py-24 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
            Concern-Based Discovery
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123] leading-[1.06]">
            Start With Your Concern. <br />
            <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
              Explore Your Options.
            </span>
          </h2>
        </div>

        {/* Desktop 2x4 Grid + Adjacent Expandable Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 2x4 on Desktop, 2-Column on Mobile */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 sm:gap-4">
            {CONCERN_OPTIONS.map((concern, idx) => {
              const isSelected = concern.id === activeConcern.id
              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => handleSelectConcern(concern.id)}
                  className={`group rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[#702D35] bg-[#702D35] text-[#FCF5F2]'
                      : 'border-[#702D35]/15 bg-[#FCF5F2]/70 text-[#292123] hover:border-[#702D35]/45 hover:bg-[#FCF5F2]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-[family-name:var(--font-editorial)] italic text-sm ${
                        isSelected ? 'text-[#F7C1C1]' : 'text-[#702D35]/60'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isSelected
                          ? 'text-[#F7C1C1] translate-x-0.5'
                          : 'text-[#702D35]/45 group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                  <span className="block font-[family-name:var(--font-display)] text-base sm:text-xl leading-snug">
                    {concern.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Desktop Adjacent Expandable Detail Panel */}
          <div className="hidden lg:block lg:col-span-5 sticky top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeConcern.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-[#702D35]/15 bg-[#FCF5F2] p-8 space-y-6"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                    Potential Modalities to Discuss
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl text-[#292123]">
                    {activeConcern.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#292123]/78">
                    {activeConcern.summary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#702D35]/12">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#702D35]">
                    Relevant Treatments
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {matchedTreatments.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelectTreatment(t)}
                        className="flex items-center justify-between rounded-xl border border-[#702D35]/15 bg-white px-4 py-3 text-left transition-colors hover:border-[#702D35] cursor-pointer"
                      >
                        <span className="font-[family-name:var(--font-display)] text-lg text-[#292123]">
                          {t.name}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#702D35]" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-white/80 border border-[#702D35]/12 p-4 flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#702D35] shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed text-[#292123]/75">
                    An in-person clinical consultation is recommended to determine
                    individual suitability for your skin type and goals.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onConsultConcern(activeConcern.title)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#702D35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors cursor-pointer"
                >
                  <span>Discuss {activeConcern.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSheetOpen(false)}
            className="fixed inset-0 z-50 bg-[#292123]/60 backdrop-blur-xs flex items-end lg:hidden"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl bg-[#FCF5F2] p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-[#292123] max-h-[84vh] overflow-y-auto space-y-5"
            >
              <div className="mx-auto h-1 w-12 rounded-full bg-[#702D35]/20" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                    Explore Options
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                    {activeConcern.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close concern options"
                  className="rounded-full border border-[#702D35]/20 p-2 text-[#702D35]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[#292123]/78">
                {activeConcern.summary}
              </p>

              <div className="space-y-2">
                {matchedTreatments.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setMobileSheetOpen(false)
                      onSelectTreatment(t)
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-[#702D35]/15 bg-white px-4 py-3 text-left"
                  >
                    <span className="font-[family-name:var(--font-display)] text-base text-[#292123]">
                      {t.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#702D35]" />
                  </button>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-[#292123]/65">
                A clinical consultation determines individual treatment suitability.
              </p>

              <button
                type="button"
                onClick={() => {
                  setMobileSheetOpen(false)
                  onConsultConcern(activeConcern.title)
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#702D35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FCF5F2]"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
