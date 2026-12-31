import { Award, Target, Gem, HeartHandshake, ShieldCheck } from 'lucide-react'
import { BRAND_VALUES } from '../../data/clinicInfo'

const VALUE_ICONS = {
  experience: Award,
  'result-oriented': Target,
  'accessible-pricing': Gem,
  hospitality: HeartHandshake,
  'safety-trust': ShieldCheck,
} as const

export function BrandValuesSection() {
  return (
    <section
      aria-label="AISkin Core Values"
      className="bg-white border-b border-[#702D35]/15 py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
            The AISKIN Advantage
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[#292123]">
            What Makes AISKIN a Preferred Choice for{' '}
            <span className="font-[family-name:var(--font-editorial)] italic text-[#702D35]">
              Skin Treatments in Old Washermanpet?
            </span>
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 no-scrollbar -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5">
          {BRAND_VALUES.map((value, idx) => {
            const Icon = VALUE_ICONS[value.id]
            const isPrimary = idx % 2 === 1

            return (
              <div
                key={value.id}
                className={`group relative shrink-0 w-[72vw] max-w-[275px] snap-start sm:w-auto sm:max-w-none flex flex-col items-start rounded-2xl border p-6 transition-all duration-300 ${
                  isPrimary
                    ? 'bg-[#702D35] border-[#D4AF7A]/85 ring-1 ring-inset ring-[#F7C1C1]/25 text-[#FCF5F2] hover:bg-[#5D242B] hover:border-[#E6C896]'
                    : 'bg-white border-[#702D35]/20 text-[#292123] hover:border-[#702D35]/45'
                }`}
              >
                {/* Top Icon Halo + Index */}
                <div className="flex w-full items-center justify-between mb-5">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isPrimary
                        ? 'border-[#D4AF7A]/60 bg-[#451A23]/40 text-[#F7C1C1] group-hover:bg-[#F7C1C1] group-hover:text-[#292123]'
                        : 'border-[#E8B6BC] bg-[#FCF5F2] text-[#702D35] group-hover:border-[#702D35] group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]'
                    }`}
                  >
                    <Icon strokeWidth={1.35} className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span
                    className={`text-[10px] font-medium tracking-[0.22em] transition-colors ${
                      isPrimary
                        ? 'text-[#F7C1C1]/75 group-hover:text-[#F7C1C1]'
                        : 'text-[#702D35]/45 group-hover:text-[#702D35]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                {/* Aligned Title Baseline */}
                <h2
                  className={`font-[family-name:var(--font-display)] text-[1.45rem] leading-[1.18] lg:min-h-[3.5rem] transition-colors ${
                    isPrimary ? 'text-[#FCF5F2]' : 'text-[#292123] group-hover:text-[#702D35]'
                  }`}
                >
                  {value.title}
                </h2>

                {/* Subtle Hairline Accent */}
                <div
                  className={`my-3 h-[1px] w-8 transition-all duration-500 group-hover:w-14 ${
                    isPrimary
                      ? 'bg-[#D4AF7A]/80 group-hover:bg-[#E6C896]'
                      : 'bg-[#E8B6BC] group-hover:bg-[#702D35]'
                  }`}
                />

                <p
                  className={`text-xs leading-relaxed ${
                    isPrimary ? 'text-[#FCF5F2]/80' : 'text-[#292123]/72'
                  }`}
                >
                  {value.subtitle}
                </p>
              </div>
            )
          })}
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-[#702D35]/60 sm:hidden">
          Swipe to explore →
        </p>
      </div>
    </section>
  )
}
