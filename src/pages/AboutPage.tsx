import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { SEOHead } from '../components/ui/SEOHead'
import { MagneticButton } from '../components/ui/MagneticButton'
import { MEDICAL_TEAM_PROFILES } from '../data/clinicInfo'

export default function AboutPage() {

  return (
    <>
      <SEOHead
        title="About Us | AISkin – Aesthetics & Anti-Aging"
        description="Step inside AISkin’s clinic sanctuary. Learn about our 7 years of clinical aesthetic experience, personalized approach, and commitment to patient safety."
        canonicalPath="/about"
      />

      {/* Full-Bleed Architectural About Hero */}
      <section className="relative min-h-[78svh] sm:min-h-[82svh] lg:min-h-[86svh] flex items-end lg:items-center overflow-hidden bg-[#2A1217] text-[#FCF5F2] pt-28 pb-12 sm:py-24">
        {/* Full-Bleed Clinic Background */}
        <img
          src="/clinic/reception-lounge.jpg"
          alt="AISkin clinic reception and sanctuary"
          loading="eager"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center sm:object-[center_45%]"
        />

        {/* Directional Cinematic Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(28,11,15,0.92) 0%, rgba(42,18,23,0.78) 44%, rgba(42,18,23,0.34) 78%, rgba(28,11,15,0.48) 100%), linear-gradient(180deg, rgba(28,11,15,0.58) 0%, rgba(28,11,15,0.14) 45%, rgba(28,11,15,0.88) 100%)',
          }}
        />

        {/* Subtle Architectural Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-5 lg:inset-7 border border-[#F7C1C1]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="h-px w-6 sm:w-8 bg-[#F7C1C1]/70" />
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F7C1C1]">
                About AISkin
              </p>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[1.04] tracking-[-0.015em] text-[#FCF5F2]">
              <span className="block">Seven Years of</span>
              <span className="block italic text-[#F7C1C1] mt-1">Thoughtful Aesthetics.</span>
            </h1>

            <p className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#FCF5F2]/85 font-light">
              AISkin combines clinical expertise, personalised care, and 7 years of aesthetic
              experience to deliver natural-looking results in a warm, welcoming sanctuary.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-[#F7C1C1] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#292123] transition-colors hover:bg-[#FCF5F2]"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href="tel:+919940442496"
                className="inline-flex items-center gap-2 border-b border-[#FCF5F2]/60 pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FCF5F2] transition-colors hover:border-[#F7C1C1] hover:text-[#F7C1C1]"
              >
                <span>Connect Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Editorial Philosophy Section (Image Right on Desktop, Balanced on Mobile) */}
      <section className="bg-[#FCF5F2] py-16 sm:py-24 md:py-28 border-b border-[#702D35]/12 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Editorial Copy + 3-Row Ledger + Action */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  The AISkin Philosophy
                </p>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.3vw,3.75rem)] leading-[1.04] tracking-[-0.015em] text-[#292123]">
                <span className="block">Beauty is personal.</span>
                <span className="block italic text-[#702D35] mt-1">Care should be too.</span>
              </h2>

              <blockquote className="mt-6 border-l-2 border-[#702D35]/55 pl-4 sm:pl-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Every face, skin barrier, and hair journey carries its own history. Rather
                than prescribing standardised packages, we begin by listening—aligning
                evidence-informed aesthetic modalities with your comfort, timeline, and
                natural features.
              </blockquote>

              {/* 3-Row Editorial Ledger (Replaces Generic Boxes) */}
              <div className="mt-8 divide-y divide-[#702D35]/15 border-y border-[#702D35]/15">
                <div className="py-4 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/60 shrink-0">
                    01
                  </span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#292123]">
                      7+ Years of Practice
                    </span>
                    <span className="text-xs sm:text-[13px] text-[#5C494E]">
                      Steady, hands-on clinical judgement
                    </span>
                  </div>
                </div>

                <div className="py-4 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/60 shrink-0">
                    02
                  </span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#292123]">
                      1 : 1 Skin Assessment
                    </span>
                    <span className="text-xs sm:text-[13px] text-[#5C494E]">
                      Unhurried evaluation before any plan
                    </span>
                  </div>
                </div>

                <div className="py-4 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35]/60 shrink-0">
                    03
                  </span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#292123]">
                      Transparent Planning
                    </span>
                    <span className="text-xs sm:text-[13px] text-[#5C494E]">
                      Clear expectations with zero pressure
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <MagneticButton
                  to="/contact"
                  variant="primary"
                  className="w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-[0.18em]"
                >
                  <span>Discuss Your Goals</span>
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

            {/* Right: Rectangular Sanctuary Image with Architectural Corner Accents */}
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
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-2xl bg-[#F3E5E2] shadow-lg">
                  <img
                    src="/clinic/sanctuary-quote.jpg"
                    alt="AISkin clinic philosophy and private treatment wing"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values Section */}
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
              Guided by Clarity, <span className="italic text-[#702D35]">Anchored in Care.</span>
            </h2>
          </div>

          {/* Vision & Mission Two-Column Editorial Cards */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Vision */}
            <div className="lg:col-span-6 rounded-2xl bg-[#451A23] text-[#FCF5F2] p-7 sm:p-10 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                    Our Vision
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/25 bg-[#702D35]/60 text-[#F7C1C1]">
                    <Eye className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl leading-snug text-[#FCF5F2]">
                  Confidence That Feels Effortless &amp; Authentic.
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
                  To set a calm, trustworthy standard in aesthetic dermatology—where every
                  patient experiences evidence-informed skin and hair care that honours their
                  natural features rather than chasing fleeting trends.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#F7C1C1]/15 text-[11px] uppercase tracking-[0.2em] text-[#F7C1C1]/85">
                Long-Term Skin &amp; Scalp Health
              </div>
            </div>

            {/* Mission */}
            <div className="lg:col-span-6 rounded-2xl border border-[#702D35]/15 bg-[#FCF5F2] p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    Our Mission
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/20 bg-white text-[#702D35]">
                    <Compass className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl leading-snug text-[#292123]">
                  Personalised Protocols, Transparent Guidance.
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#292123]/80">
                  To deliver tailored clinical treatments shaped by 7 years of hands-on
                  experience, unhurried one-on-one assessments, warm hospitality, and
                  accessible pricing with zero pressure or hidden fees.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#702D35]/12 text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
                1 : 1 Clinical Assessment First
              </div>
            </div>
          </div>

          {/* Core Values Strip */}
          <div className="mt-6 rounded-2xl border border-[#702D35]/15 bg-[#FAF0ED]/55 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                Our Core Values
              </span>
              <span className="hidden sm:inline text-xs text-[#5C494E]">
                Four principles guiding every consultation
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Clinical Integrity
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Safety-first protocols grounded in honest medical judgement.
                </p>
              </div>

              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                  <HeartHandshake className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Warm Hospitality
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Unhurried, attentive care in a calm and welcoming clinic.
                </p>
              </div>

              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                  <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Tailored Precision
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Treatments calibrated to your unique skin, hair, and comfort.
                </p>
              </div>

              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#702D35]/15 text-[#702D35]">
                  <Eye className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <h4 className="font-[family-name:var(--font-display)] text-xl text-[#292123]">
                  Transparent Care
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  Clear expectations and accessible pricing without pressure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Split-Screen Pillars with Real Clinic Photography */}
      {/* Enhanced Editorial Clinical Pillars */}
      <section className="bg-white pt-10 sm:pt-12 md:pt-14 pb-10 sm:pb-12 md:pb-14 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16 md:space-y-24">
          {/* Pillar 01: Experience & Accessible Care */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
                  01 · Seven Years of Experience
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Clinical Judgment <span className="italic text-[#702D35]">Shaped by Time</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Over 7 years of dedicated practice in aesthetics and anti-aging, we have
                refined protocols that prioritize long-term skin and scalp health over
                fleeting trends.
              </p>

              <div className="rounded-r-2xl border border-[#702D35]/15 border-l-4 border-l-[#702D35] bg-[#FCF5F2] p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123]">
                    Premium Care at Accessible Prices
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    We believe attentive medical aesthetics should be approachable. Our
                    treatment plans are structured with clarity—never hidden fees—so
                    patients can make unhurried, informed decisions.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#702D35]/12">
                  {['Clear Consultations', 'No Hidden Fees', 'Paced Protocols'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#292123]/85">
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
                    alt="Private consultation suite at AISkin"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-[#2A1217]/10 to-transparent"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-[#451A23]/85 backdrop-blur-md border border-[#F7C1C1]/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    7+ Years Practice
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-end justify-between gap-3 text-[#FCF5F2]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                        1 : 1 Consultation
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl">
                        Private Consultation Suite
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 02: Hospitality & Safety Commitments (Symmetric Mirror of Pillar 01) */}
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
                    alt="AISkin consultation and treatment room corridor"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-[#2A1217]/10 to-transparent"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-[#451A23]/85 backdrop-blur-md border border-[#F7C1C1]/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    Medical Ethics
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-end justify-between gap-3 text-[#FCF5F2]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                        Hospitality &amp; Safety
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl">
                        Consultation &amp; Treatment Wing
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
                  02 · Hospitality &amp; Safety Commitments
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Warmth Anchored in <span className="italic text-[#702D35]">Medical Ethics</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                From the moment you step into AISkin, you are welcomed into a calm,
                private space. Every injectable, laser, peel, and wellness procedure
                undergoes thorough medical screening, informed risk discussion, and
                structured follow-up.
              </p>

              <div className="rounded-r-2xl border border-[#702D35]/15 border-l-4 border-l-[#702D35] bg-[#FCF5F2] p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#702D35] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#292123]">
                      Honest Assessment &amp; Hygiene
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                      We never promise guaranteed outcomes. Instead, we commit to honest
                      assessment, clinical hygiene, and conservative care tailored to your
                      biology.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#702D35]/12">
                  {['Medical Screening', 'Informed Consent', 'Structured Follow-Up'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#292123]/85">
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


      {/* Redesigned Clinical Team Section (Desktop Editorial + Mobile Swipeable Specialists) */}
      <section className="bg-white pt-10 sm:pt-12 md:pt-14 pb-10 sm:pb-12 border-t border-[#702D35]/10 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  Clinical Team
                </p>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06] text-[#292123]">
                Multidisciplinary <span className="italic text-[#702D35]">Aesthetic Care</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C494E] max-w-sm leading-relaxed">
              Individual practitioner names and medical registration numbers are
              displayed only once verified by the clinic.
            </p>
          </div>

          {/* Redesigned Featured Lead Clinician Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#451A23] via-[#451A23] to-[#2A1217] text-[#FCF5F2] shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F7C1C1]/10 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative aspect-[3/3.4] sm:aspect-[4/4.2] lg:aspect-auto lg:min-h-[450px] bg-[#2A1217] overflow-hidden">
                <img
                  src="/clinic/doctor.jpeg"
                  alt="AISkin Lead Aesthetic Physician"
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
                      {MEDICAL_TEAM_PROFILES[0].role}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.6rem] text-[#FCF5F2] leading-tight">
                    {MEDICAL_TEAM_PROFILES[0].name}
                  </h3>
                  <p className="inline-block rounded-lg bg-[#2A1217]/75 border border-[#F7C1C1]/20 px-3.5 py-2 text-xs text-[#F7C1C1]/90 italic">
                    {MEDICAL_TEAM_PROFILES[0].credentials}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#FCF5F2]/82 font-light max-w-2xl">
                    {MEDICAL_TEAM_PROFILES[0].bio}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-[#F7C1C1]/15 py-4">
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">7+ Yrs</p>
                    <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Clinical Experience</p>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">1 : 1</p>
                    <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Direct Evaluation</p>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#F7C1C1]">Ethical</p>
                    <p className="text-[10px] sm:text-xs text-[#FCF5F2]/70">Evidence-Informed</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {MEDICAL_TEAM_PROFILES[0].focusAreas.map((area) => (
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
                    <span>Consult Team</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Patient Testimonials */}
      <TestimonialsSection />

      {/* Consultation CTA */}
      {/* Enhanced Consultation CTA */}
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
              Begin Your Journey
            </p>
            <span className="h-px w-6 bg-[#F7C1C1]/60" />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.06] text-[#FCF5F2]">
            Experience <span className="italic text-[#F7C1C1]">Personalized Care</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
            Meet with our clinical team for an unhurried 1:1 skin, hair, or aesthetic
            evaluation tailored to your comfort, timeline, and natural features.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contact" variant="secondary" className="px-8 py-4 text-xs uppercase tracking-[0.18em]">
              <span>Book a Consultation</span>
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
