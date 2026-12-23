import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Compass,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const PILLARS = [
  {
    id: 'experience',
    icon: Award,
    title: 'Seven Years of Experience',
    description:
      'Seven years of dedicated aesthetic practice informing every skin, hair, and anti-aging recommendation.',
  },
  {
    id: 'planning',
    icon: Compass,
    title: 'Personalized Planning',
    description:
      'No template regimens—protocols are shaped around your skin biology, lifestyle, and comfort.',
  },
  {
    id: 'result-oriented',
    icon: Sparkles,
    title: 'Result-Oriented Care',
    description:
      'Measured, realistic clinical guidance focused on natural-looking refinement rather than over-treatment.',
  },
  {
    id: 'accessible-pricing',
    icon: Gem,
    title: 'Accessible Luxury',
    description:
      'Hospitality-led clinical standards and transparent fee discussions designed to remain approachable.',
  },
  {
    id: 'hospitality',
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    description:
      'A calm, private sanctuary where every question is heard without pressure or rush.',
  },
  {
    id: 'safety',
    icon: ShieldCheck,
    title: 'Safety & Transparency',
    description:
      'In-person medical assessment, clear discussion of potential risks, and attentive follow-up care.',
  },
] as const

export function WhyChooseSection() {
  const { prefersReduced } = useReducedMotionPref()

  return (
    <section className="bg-white py-20 md:py-26 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Statement + Real Sanctuary Photo */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-3">
                The AISkin Standard
              </p>
              <MaskedHeading
                lines={['Care Built', 'on Trust.']}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#292123]"
              />
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#292123]/72 max-w-md">
                Choosing an aesthetic clinic is an act of trust. Every detail of our
                practice pairs medical ethics with calm, personal hospitality.
              </p>
            </div>

            <div className="p-2 border border-[#D4AF7A]/55 bg-[#FCF5F2]">
              <div className="overflow-hidden aspect-[16/10] bg-[#451A23]">
                <img
                  src="/clinic/sanctuary-quote.jpg"
                  alt="AISkin consultation and treatment wing"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div>
              <Link
                to="/contact"
                className="rose-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
              >
                <span>Schedule an Assessment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Architectural Hairline 2x3 Ledger (No Card Grid Clutter) */}
          <div className="lg:col-span-7 border-t border-l border-r border-[#702D35]/15">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group p-6 sm:p-7 border-b border-[#702D35]/15 sm:odd:border-r bg-white transition-colors duration-300 hover:bg-[#FCF5F2]/80"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Icon
                        strokeWidth={1.35}
                        className="h-5 w-5 text-[#702D35] transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="font-[family-name:var(--font-editorial)] italic text-sm text-[#702D35]/45 group-hover:text-[#702D35] transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123] group-hover:text-[#702D35] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/72">
                      {pillar.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
