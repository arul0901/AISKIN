import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Compass,
  Eye,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react'
import { SEOHead } from '../components/ui/SEOHead'
import { MagneticButton } from '../components/ui/MagneticButton'

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Dr. T. Aishwarya | AISkin – Aesthetics & Anti-Aging"
        description="Meet Dr. T. Aishwarya at AISkin in Old Washermanpet, Chennai. Over 7 years of clinical aesthetic experience, Fellowship in Medical Cosmetology (FMC), and personalised skin, hair, and aesthetic care."
        canonicalPath="/about"
      />

      {/* Full-Bleed Architectural About Hero */}
      <section className="relative min-h-[78svh] sm:min-h-[82svh] lg:min-h-[86svh] flex items-end lg:items-center overflow-hidden bg-[#2A1217] text-[#FCF5F2] pt-28 pb-12 sm:py-24">
        <img
          src="/clinic/reception-lounge.jpg"
          alt="AISkin clinic reception and sanctuary"
          loading="eager"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center sm:object-[center_45%]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(28,11,15,0.92) 0%, rgba(42,18,23,0.78) 44%, rgba(42,18,23,0.34) 78%, rgba(28,11,15,0.48) 100%), linear-gradient(180deg, rgba(28,11,15,0.58) 0%, rgba(28,11,15,0.14) 45%, rgba(28,11,15,0.88) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-5 lg:inset-7 border border-[#F7C1C1]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="h-px w-6 sm:w-8 bg-[#F7C1C1]/70" />
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F7C1C1]">
                Meet Dr. T. Aishwarya
              </p>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.8vw,4.1rem)] leading-[1.05] tracking-[-0.015em] text-[#FCF5F2]">
              Seven Years of Experience in{' '}
              <span className="italic text-[#F7C1C1]">
                Skin Care &amp; Aesthetic Medicine.
              </span>
            </h2>

            <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF5F2]/85 font-light">
              With a Fellowship in Medical Cosmetology (FMC) and additional training in
              aesthetic medicine, Dr. T. Aishwarya brings clinical aesthetic experience
              and a personalised approach to skin, hair and aesthetic care at AISKIN.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
              <a
                href="#about-dr-aishwarya"
                className="inline-flex items-center gap-2.5 bg-[#F7C1C1] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#292123] transition-colors hover:bg-[#FCF5F2]"
              >
                <span>Explore Her Expertise</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-b border-[#FCF5F2]/60 pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FCF5F2] transition-colors hover:border-[#F7C1C1] hover:text-[#F7C1C1]"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Dr. T. Aishwarya (Primary H1 Section) */}
      <section
        id="about-dr-aishwarya"
        className="bg-[#FCF5F2] py-16 sm:py-24 md:py-28 border-b border-[#702D35]/12 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  About Dr. T. Aishwarya
                </p>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.1vw,3.5rem)] leading-[1.06] tracking-[-0.015em] text-[#292123]">
                Dr. T. Aishwarya –{' '}
                <span className="italic text-[#702D35]">
                  Skin Care &amp; Aesthetic Practitioner.
                </span>
              </h1>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#292123]/82">
                <p>
                  With over 7 years of clinical aesthetic experience, Dr. T. Aishwarya
                  holds a{' '}
                  <span className="font-semibold text-[#702D35]">
                    Fellowship in Medical Cosmetology (FMC)
                  </span>{' '}
                  from the Institute of Laser &amp; Aesthetic Medicine, in collaboration
                  with University Medicine Greifswald, Germany. She has also completed
                  workshop and practical training in{' '}
                  <span className="font-semibold text-[#702D35]">
                    Masters in Infusion and Drips in Aesthetic Medicine
                  </span>.
                </p>
                <p>
                  At AISKIN, she focuses on personalised skin care, aesthetic treatments
                  and understanding individual patient needs.
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#702D35]/15 border-y border-[#702D35]/15">
                <div className="py-4 flex items-baseline gap-4 sm:gap-5">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65 shrink-0">
                    01
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#292123]/85">
                    <span className="font-semibold text-[#702D35]">
                      Fellowship in Medical Cosmetology (FMC)
                    </span>{' '}
                    – Institute of Laser &amp; Aesthetic Medicine, in collaboration with
                    University Medicine Greifswald, Germany (2021).
                  </p>
                </div>

                <div className="py-4 flex items-baseline gap-4 sm:gap-5">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65 shrink-0">
                    02
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#292123]/85">
                    <span className="font-semibold text-[#702D35]">
                      Masters in Infusion and Drips in Aesthetic Medicine
                    </span>{' '}
                    – Workshop and Practical Completion Certificate, Naturesearch and MAC
                    International Academy (April 2026).
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <MagneticButton
                  to="/contact"
                  variant="primary"
                  className="w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-[0.18em]"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#702D35] border-b border-[#702D35]/40 pb-1 hover:border-[#702D35] transition-colors"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-3 sm:-top-4 sm:-right-4 h-2/3 w-2/3 rounded-2xl border-t border-r border-[#702D35]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 h-2/3 w-2/3 rounded-2xl border-b border-l border-[#D4AF7A]/55"
                />
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#F3E5E2] shadow-lg">
                  <img
                    src="/clinic/doctor.jpeg"
                    alt="Dr. T. Aishwarya – Skin Care & Aesthetic Practitioner at AISKIN"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Approach Section */}
      <section className="bg-white pt-14 sm:pt-16 md:pt-20 pb-10 sm:pb-12 md:pb-14 border-b border-[#702D35]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-7 bg-[#702D35]/60" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                Vision, Mission &amp; Values
              </p>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08] text-[#292123]">
              What Guides Our Approach to{' '}
              <span className="italic text-[#702D35]">Skin &amp; Aesthetic Care.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-2xl bg-[#451A23] text-[#FCF5F2] p-7 sm:p-10 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                    01 · Our Vision
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/25 bg-[#702D35]/60 text-[#F7C1C1]">
                    <Eye className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl leading-snug text-[#FCF5F2]">
                  Setting a Thoughtful Standard in Skin &amp; Aesthetic Care.
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
                  To become a trusted destination for personalised skin and aesthetic
                  treatments, where individual skin needs, clinical experience and patient
                  comfort shape every care journey.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#F7C1C1]/15 text-[11px] uppercase tracking-[0.2em] text-[#F7C1C1]/85">
                Individual Skin Needs &amp; Patient Comfort
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#702D35]/15 bg-[#FCF5F2] p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    02 · Our Mission
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-white text-[#702D35]">
                    <Compass className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl leading-snug text-[#292123]">
                  Making Personalised Skin Care More Accessible.
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#292123]/80">
                  To provide thoughtful skin, hair and aesthetic treatment options through
                  individual assessment, suitable treatment planning, transparent guidance
                  and attentive patient care.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#702D35]/12 text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
                Assessment, Planning &amp; Transparent Guidance
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#702D35]/15 bg-[#FAF0ED]/55 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                What Guides Our Approach to Skin &amp; Aesthetic Care
              </span>
              <span className="hidden sm:inline text-xs text-[#5C494E]">
                Four principles guiding every consultation
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                    <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65">
                    01
                  </span>
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Personalised Care
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Treatment approaches tailored to individual skin concerns and needs.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65">
                    02
                  </span>
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Clinical Integrity
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Responsible treatment choices backed by professional standards and
                  honest guidance.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                    <Eye className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65">
                    03
                  </span>
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Transparency &amp; Trust
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Clear communication about treatments, expectations and costs.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                    <HeartHandshake className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/65">
                    04
                  </span>
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Patient Wellbeing
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Prioritising patient comfort, safety and informed decisions at every
                  stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 & Section 02 Clinical Pillars */}
      <section className="bg-white pt-10 sm:pt-12 md:pt-14 pb-10 sm:pb-12 md:pb-14 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16 md:space-y-24">
          {/* Section 01 – Skin Care Expertise */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
                  01 · Skin Care Experience
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Personalised Skin Care{' '}
                <span className="italic text-[#702D35]">Guided by Experience</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Dr. T. Aishwarya brings over 7 years of experience in aesthetic care,
                offering personalised approaches to common skin concerns, skin rejuvenation
                and non-surgical aesthetic treatments at AISkin in Old Washermanpet,
                Chennai.
              </p>

              <div className="rounded-r-2xl border border-[#702D35]/15 border-l-4 border-l-[#702D35] bg-[#FCF5F2] p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123]">
                    Understanding Your Skin Before Treatment
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Every skin concern is different. We focus on individual assessment and
                    suitable treatment recommendations based on skin type, concerns and
                    personal goals.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#702D35]/12">
                  {[
                    'Individual Skin Assessment',
                    'Personalised Treatment Planning',
                    'Clear Clinical Guidance',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#292123]/85"
                    >
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#702D35] text-[#FCF5F2]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-3 sm:-top-4 sm:-right-4 h-2/3 w-2/3 rounded-2xl border-t border-r border-[#D4AF7A]/60"
                />
                <div className="relative overflow-hidden rounded-2xl bg-[#F3E5E2] shadow-lg aspect-[4/3]">
                  <img
                    src="/clinic/consultation-suite.jpg"
                    alt="Personalised Skin Care Consultation at AISkin"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-[#2A1217]/10 to-transparent"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-[#451A23]/85 backdrop-blur-md border border-[#F7C1C1]/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    7+ Years of Experience
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-end justify-between gap-3 text-[#FCF5F2]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                        Old Washermanpet, Chennai
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl">
                        Personalised Skin Care Consultation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 02 – Responsible Aesthetic Care */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -left-3 sm:-top-4 sm:-left-4 h-2/3 w-2/3 rounded-2xl border-t border-l border-[#D4AF7A]/60"
                />
                <div className="relative overflow-hidden rounded-2xl bg-[#F3E5E2] shadow-lg aspect-[4/3]">
                  <img
                    src="/clinic/sanctuary-quote.jpg"
                    alt="A Comfortable Space for Skin and Hair Consultations at AISkin"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-[#2A1217]/10 to-transparent"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-[#451A23]/85 backdrop-blur-md border border-[#F7C1C1]/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    Patient-Centred Aesthetic Care
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-end justify-between gap-3 text-[#FCF5F2]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                        Patient Safety &amp; Comfort
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl">
                        A Comfortable Space for Skin and Hair Consultations
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
                  02 · Patient Safety &amp; Clinical Care
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Aesthetic Treatments with{' '}
                <span className="italic text-[#702D35]">Care and Responsibility</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                From skin rejuvenation and laser procedures to hair restoration treatments,
                AISkin follows a patient-focused approach built around consultation,
                treatment suitability and informed decision-making.
              </p>

              <div className="rounded-r-2xl border border-[#702D35]/15 border-l-4 border-l-[#702D35] bg-[#FCF5F2] p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#702D35] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123]">
                      Your Comfort and Safety Come First
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                      We explain treatment options, discuss realistic expectations and
                      prioritise hygiene-conscious procedures throughout the patient
                      journey.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#702D35]/12">
                  {[
                    'Treatment Suitability Assessment',
                    'Informed Consent',
                    'Hygiene-Focused Care',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#292123]/85"
                    >
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#702D35] text-[#FCF5F2]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Standards Section */}
      <section className="bg-[#FCF5F2] py-16 sm:py-20 md:py-24 border-t border-[#702D35]/10 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 md:mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  Clinical Standards
                </p>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Thoughtful Skin Care,{' '}
                <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                  Personalised Treatment for Every Individual
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#5C494E] font-light max-w-md">
              At AISkin, Old Washermanpet, Chennai, every skin, hair and aesthetic
              consultation begins with understanding your concerns and identifying
              suitable treatment options.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 h-[88%] w-[88%] rounded-3xl bg-[#F7C1C1]/40"
              />

              <div className="relative z-10 overflow-hidden rounded-3xl border border-[#702D35]/15 bg-[#451A23] aspect-[4/4.2] shadow-[0_24px_50px_-20px_rgba(69,26,35,0.28)]">
                <img
                  src="/clinic/consultation-suite.jpg"
                  alt="AISkin private consultation suite in Old Washermanpet"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-[#2A1217]/15 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                      Private Consultation Suite
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-lg text-[#FCF5F2]">
                      Old Washermanpet, Chennai
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative sm:absolute sm:-bottom-5 sm:right-5 z-20 mt-4 sm:mt-0 inline-flex items-center gap-3 rounded-2xl border border-[#702D35]/15 bg-white px-5 py-3.5 shadow-[0_14px_30px_-10px_rgba(69,26,35,0.16)]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#702D35] text-[#FCF5F2]">
                  <Stethoscope className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-base leading-none text-[#292123]">
                    1 : 1 Clinical Evaluation
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#702D35]/80">
                    Unhurried &amp; Discreet
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:pb-6">
              <article className="group relative overflow-hidden rounded-3xl bg-[#451A23] p-6 sm:p-7 text-[#FCF5F2] shadow-[0_18px_40px_-18px_rgba(69,26,35,0.38)] transition-all duration-300 hover:-translate-y-1">
                <Stethoscope
                  aria-hidden="true"
                  strokeWidth={0.75}
                  className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-[#F7C1C1]/[0.07] transition-transform duration-700 group-hover:scale-110"
                />
                <div className="relative z-10 flex items-center justify-between mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/35 bg-[#702D35]/60 text-[#F7C1C1]">
                    <Stethoscope className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7C1C1]/80">
                    01
                  </span>
                </div>
                <h3 className="relative z-10 font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#FCF5F2] leading-snug">
                  Personalised Skin Assessment
                </h3>
                <p className="relative z-10 mt-2.5 text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/80 font-light">
                  Every treatment recommendation starts with understanding your skin type,
                  hair concerns, medical history and individual goals.
                </p>
              </article>

              <article className="group relative rounded-3xl border border-[#702D35]/15 bg-white p-6 sm:p-7 text-[#292123] shadow-sm transition-all duration-300 sm:translate-y-4 hover:-translate-y-1 sm:hover:translate-y-3 hover:border-[#702D35]/40">
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-[#FCF5F2] text-[#702D35] transition-colors group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
                    <Compass className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#702D35]/75">
                    02
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123] leading-snug">
                  Suitable Treatment Planning
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                  We discuss appropriate treatment options, expected outcomes and possible
                  risks to support informed decisions.
                </p>
              </article>

              <article className="group relative rounded-3xl border border-[#702D35]/15 bg-white p-6 sm:p-7 text-[#292123] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/40">
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-[#FCF5F2] text-[#702D35] transition-colors group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#702D35]/75">
                    03
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123] leading-snug">
                  Hygiene &amp; Patient Comfort
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                  We prioritise hygienic treatment practices, patient comfort and careful
                  attention throughout your visit.
                </p>
              </article>

              <article className="group relative rounded-3xl border border-[#702D35]/15 bg-[#F7C1C1]/40 p-6 sm:p-7 text-[#292123] transition-all duration-300 sm:translate-y-4 hover:-translate-y-1 sm:hover:translate-y-3 hover:border-[#702D35]/40 hover:bg-[#F7C1C1]/55 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white text-[#702D35] transition-colors group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
                      <HeartHandshake className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#702D35]/80">
                      04
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#702D35] leading-snug">
                    Continued Care &amp; Follow-Up
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#292123]/80">
                    We encourage follow-up consultations to review progress, address
                    concerns and guide the next steps in your care.
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#702D35] hover:text-[#451A23] border-b border-[#702D35]/35 pb-0.5 w-fit"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Aftercare & Follow-Up Section */}
      <section className="bg-white py-16 sm:py-20 md:py-24 border-t border-[#702D35]/10 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 md:mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  Aftercare &amp; Follow-Up
                </p>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] text-[#292123]">
                Personalised Aftercare &amp;{' '}
                <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                  Continued Skin and Hair Support
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#5C494E] font-light max-w-md">
              At AISkin, Old Washermanpet, Chennai, care continues beyond your treatment.
              We provide guidance and follow-up support to help you understand the next
              steps in your skin and hair care journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                code: '01',
                icon: ClipboardCheck,
                title: 'Follow Your Aftercare Plan',
                description:
                  'Understand and follow the aftercare instructions provided for your specific treatment.',
              },
              {
                code: '02',
                icon: Sun,
                title: 'Give Your Skin Time to Recover',
                description:
                  'Follow recommended care routines and allow adequate recovery time based on your procedure.',
              },
              {
                code: '03',
                icon: CalendarCheck,
                title: 'Stay Consistent with Follow-Ups',
                description:
                  'Attend recommended review appointments to discuss your progress and any concerns.',
              },
              {
                code: '04',
                icon: MessageCircle,
                title: 'Stay Connected with Our Team',
                description:
                  'Reach out to the clinic if you have questions or notice any unexpected changes after treatment.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.code}
                  className="group rounded-3xl border border-[#702D35]/12 bg-[#FCF5F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/35 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-white text-[#702D35] transition-colors group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#702D35]/75">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-[#292123] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5C494E] font-light">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#702D35]/15 bg-[#451A23] px-6 py-5 text-[#FCF5F2]">
            <p className="text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/85 font-light max-w-2xl">
              Need guidance after your treatment? Our team is here to help.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 shrink-0 rounded-full bg-[#FCF5F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#451A23] transition-colors hover:bg-[#F7C1C1] w-fit"
            >
              <span>Contact AISkin</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Appointment CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#451A23] via-[#702D35] to-[#541F29] text-[#FCF5F2] py-20 sm:py-28 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(247, 193, 193, 0.3) 0%, rgba(69, 26, 35, 0) 65%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#F7C1C1]/15 rounded-2xl"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 sm:px-8 space-y-6">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-[#F7C1C1]/60" />
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F7C1C1]">
              Take the Next Step Towards Better Skin Care
            </p>
            <span className="h-px w-6 bg-[#F7C1C1]/60" />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.06] text-[#FCF5F2]">
            Book Your Appointment <span className="italic text-[#F7C1C1]">at AISKIN.</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
            Connect with Dr. Aiswarya to discuss your skin, hair and aesthetic care needs
            and explore suitable treatment options.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              to="/contact"
              variant="secondary"
              className="px-8 py-4 text-xs uppercase tracking-[0.18em]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <a
              href="tel:+919940442496"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7C1C1]/40 px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-[#FCF5F2] transition-colors hover:bg-[#F7C1C1] hover:text-[#292123]"
            >
              <span>Call +91 99404 42496</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
