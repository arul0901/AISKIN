import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus } from 'lucide-react'

const SERVICE_FAQS = [
  {
    id: 'choose',
    question: 'How do I choose the right treatment?',
    answer:
      'You do not need to decide beforehand. During your initial consultation, our clinician evaluates your skin, hair, or aesthetic goals and walks you through appropriate options.',
  },
  {
    id: 'required',
    question: 'Is a consultation required before treatment?',
    answer:
      'Yes. Injectables, laser procedures, chemical peels, body contouring, IV wellness therapies, and skin lesion removals require an in-person clinical assessment to confirm safety and suitability.',
  },
  {
    id: 'available',
    question: 'What skin and hair treatments are available?',
    answer:
      'AISkin offers medi facials, chemical peels, skin boosters, injectables, advanced lasers, laser hair removal, hair & scalp restoration (such as GFC, PRP, and peptide care), body contouring, and IV wellness support.',
  },
  {
    id: 'discuss',
    question: 'What should I discuss during my consultation?',
    answer:
      'Share your primary skin or hair concerns, current skincare routine, any medications or allergies, and your comfort preferences so your clinician can plan safely.',
  },
  {
    id: 'schedule',
    question: 'How can I schedule an appointment?',
    answer:
      'You can submit a request using the consultation form above, call our clinic directly, or message our concierge via WhatsApp.',
  },
  {
    id: 'followup',
    question: 'Is follow-up care available?',
    answer:
      'Yes. Every treatment plan includes tailored post-procedure aftercare instructions and dedicated follow-up check-ins with our clinical team.',
  },
] as const

export function ServicesFAQSection() {
  const [openId, setOpenId] = useState<string | null>(SERVICE_FAQS[0].id)

  return (
    <section className="bg-white py-18 md:py-24 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="max-w-xl mb-10 md:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
            Treatment FAQs
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123] leading-[1.06]">
            Everything You <br />
            <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
              Need to Know.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Accordion */}
          <div className="lg:col-span-8 divide-y divide-[#702D35]/15 border-t border-b border-[#702D35]/15">
            {SERVICE_FAQS.map((faq) => {
              const isOpen = openId === faq.id
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer py-1"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123]">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#702D35]/25 text-[#702D35]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-xs sm:text-sm leading-relaxed text-[#292123]/75">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right: Consultation Assistance Card */}
          <aside className="lg:col-span-4 rounded-3xl border border-[#702D35]/15 bg-[#FCF5F2] p-7 sm:p-8 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
              Still Have Questions?
            </p>
            <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#292123]">
              Speak With Our Clinical Team
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#292123]/75">
              Every skin and hair journey is personal. Book a private consultation
              for clear, unhurried guidance tailored to you.
            </p>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#702D35] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
