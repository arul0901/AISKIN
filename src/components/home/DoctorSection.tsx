import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MEDICAL_TEAM_PROFILES } from '../../data/clinicInfo'

export function DoctorSection() {
  const lead = MEDICAL_TEAM_PROFILES[0]

  return (
    <section className="bg-white py-14 sm:py-18 md:py-22 border-t border-[#702D35]/10 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-7 bg-[#702D35]/60" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                Clinical Leadership
              </p>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
              Meet <span className="italic text-[#702D35]">{lead.name}</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C494E] max-w-sm leading-relaxed">
            7+ years of clinical aesthetic experience guiding individualised skin, hair, and
            anti-aging care in Old Washermanpet, Chennai.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#451A23] via-[#451A23] to-[#2A1217] text-[#FCF5F2] shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F7C1C1]/10 blur-3xl"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative aspect-[3/3.4] sm:aspect-[4/4.2] lg:aspect-auto lg:min-h-[440px] bg-[#2A1217] overflow-hidden">
              <img
                src="/clinic/doctor.jpeg"
                alt={`${lead.name} — AISkin Lead Aesthetic Clinician`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/85 via-[#2A1217]/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#451A23]/45"
              />
              <div className="absolute top-4 left-4 sm:top-5 sm:left-6 rounded-full bg-[#2A1217]/85 backdrop-blur-md border border-[#F7C1C1]/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                01 · Clinical Lead
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#F7C1C1]/60" />
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                    {lead.role}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.6rem] text-[#FCF5F2] leading-tight">
                  {lead.name}
                </h3>
                <p className="inline-block rounded-lg bg-[#2A1217]/75 border border-[#F7C1C1]/20 px-3.5 py-2 text-xs text-[#F7C1C1]/90 italic">
                  {lead.credentials}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#FCF5F2]/82 font-light max-w-2xl">
                  {lead.bio}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-[#F7C1C1]/15 py-4">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">
                    7+ Yrs
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Clinical Experience</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">
                    1 : 1
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Direct Evaluation</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">
                    Ethical
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Evidence-Informed</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {lead.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-[#702D35]/60 border border-[#F7C1C1]/20 px-3.5 py-1 text-xs text-[#FCF5F2]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 shrink-0 text-xs font-medium uppercase tracking-[0.16em] text-[#F7C1C1] hover:text-[#FCF5F2] border-b border-[#F7C1C1]/45 pb-0.5 w-fit"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}