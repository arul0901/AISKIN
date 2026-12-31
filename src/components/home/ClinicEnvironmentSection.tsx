import { HeartHandshake, Home, ShieldCheck, Sparkles, UserCheck } from 'lucide-react'

const ENVIRONMENT_PILLARS = [
  {
    code: '01',
    icon: Sparkles,
    title: 'Calm & Welcoming Atmosphere',
    description: 'A relaxing environment designed to make every visit comfortable.',
  },
  {
    code: '02',
    icon: ShieldCheck,
    title: 'Clean & Hygienic Spaces',
    description: 'Attention to cleanliness and hygiene throughout the clinic.',
  },
  {
    code: '03',
    icon: Home,
    title: 'Comfortable Treatment Rooms',
    description:
      'Thoughtfully arranged spaces for a more comfortable treatment experience.',
  },
  {
    code: '04',
    icon: UserCheck,
    title: 'Privacy & Personal Attention',
    description:
      'A welcoming setting that respects patient privacy and individual needs.',
  },
  {
    code: '05',
    icon: HeartHandshake,
    title: 'Warm & Attentive Hospitality',
    description: 'Friendly assistance and thoughtful support throughout your visit.',
  },
] as const

export function ClinicEnvironmentSection() {
  return (
    <section className="bg-[#FCF5F2] py-16 md:py-24 border-t border-[#702D35]/10 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Intro + Sanctuary Image */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  Clinic Sanctuary
                </p>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.95rem,3.6vw,3.1rem)] leading-[1.08] text-[#292123]">
                A Welcoming &amp; Comfortable Environment for{' '}
                <span className="font-[family-name:var(--font-editorial)] italic text-[#702D35]">
                  Your Skin Care Journey
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#292123]/78 font-light">
                Experience a calm, clean and welcoming environment at AISKIN, thoughtfully
                designed around your comfort, privacy and personalised skin care needs.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#702D35]/15 bg-[#451A23] aspect-[16/10] shadow-md">
              <img
                src="/clinic/reception-lounge.jpg"
                alt="AISKIN calm and welcoming clinic lounge"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/75 via-transparent to-transparent"
              />
              <p className="absolute bottom-3.5 left-4 right-4 text-xs uppercase tracking-[0.18em] text-[#F7C1C1]">
                Old Washermanpet, Chennai
              </p>
            </div>
          </div>

          {/* Right: 01-05 Environment Pillars */}
          <div className="lg:col-span-7 space-y-3.5">
            {ENVIRONMENT_PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.code}
                  className="group flex items-start gap-4 sm:gap-5 rounded-2xl border border-[#702D35]/15 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-[#702D35]/40 hover:bg-[#FAF0ED]/40"
                >
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-[#FCF5F2] text-[#702D35] transition-colors group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/75">
                        {item.code}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}