import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react'
import type { TreatmentItem } from '../../types/treatment'

interface TreatmentDetailDrawerProps {
  treatment: TreatmentItem | null
  onClose: () => void
}

export function TreatmentDetailDrawer({
  treatment,
  onClose,
}: TreatmentDetailDrawerProps) {
  return (
    <AnimatePresence>
      {treatment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#292123]/65 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-6"
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
            className="w-full md:max-w-2xl rounded-t-3xl md:rounded-2xl bg-[#FCF5F2] text-[#292123] max-h-[88vh] overflow-y-auto border border-[#702D35]/15 shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#FCF5F2]/95 backdrop-blur-md px-6 pt-6 pb-4 border-b border-[#702D35]/12">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {treatment.requiresMedicalAssessment && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#702D35] px-3 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#FCF5F2]">
                      <ShieldCheck className="h-3 w-3 text-[#F7C1C1]" />
                      Medical Assessment Required
                    </span>
                  )}
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#702D35]/70">
                    Clinical Review Pending
                  </span>
                </div>
                <h3
                  id="treatment-modal-title"
                  className="font-[family-name:var(--font-display)] text-3xl text-[#292123]"
                >
                  {treatment.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close treatment details"
                className="rounded-full border border-[#702D35]/20 p-2.5 text-[#702D35] hover:bg-[#702D35] hover:text-[#FCF5F2] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]">
                  Clinical Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#292123]/80">
                  {treatment.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#702D35]/12">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]">
                    Suitability
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#292123]/75">
                    {treatment.suitability}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]">
                    Potential Risks &amp; Considerations
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#292123]/75">
                    {treatment.potentialRisks}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#702D35]/12">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]">
                  Aftercare Guidance
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#292123]/75">
                  {treatment.aftercare}
                </p>
              </div>

              <div className="pt-4 border-t border-[#702D35]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-[11px] text-[#292123]/60">
                  Pricing and session planning are shared transparently during your
                  in-person consultation.
                </p>
                <Link
                  to={`/contact?treatment=${encodeURIComponent(treatment.name)}`}
                  onClick={onClose}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#702D35] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

