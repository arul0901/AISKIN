import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Cpu, HeartHandshake, ShieldCheck } from 'lucide-react'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { ServicesMarquee } from './ServicesMarquee'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

const VALUE_PROPS = [
  {
    icon: HeartHandshake,
    title: 'Personalised Care',
    description:
      'Every protocol is adapted to your skin biology, comfort, and realistic goals.',
  },
  {
    icon: Award,
    title: 'Clinical Expertise',
    description:
      'Seven years of aesthetic and anti-aging practice anchored in medical assessment.',
  },
  {
    icon: Cpu,
    title: 'Advanced Technology',
    description:
      'Calibrated laser, ultrasound, and regenerative modalities under clinical oversight.',
  },
  {
    icon: ShieldCheck,
    title: 'Patient-Focused Experience',
    description:
      'Calm private suites, transparent discussions, and attentive follow-up care.',
  },
] as const

export function ServicesWhyChooseSection() {
  const imgRef = useRef<HTMLDivElement>(null)
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !imgRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { clipPath: 'inset(12% 0% 12% 0% round 16px)', opacity: 0.45 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imgRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )
    })
    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section className="relative bg-[#451A23] text-[#FCF5F2] overflow-hidden">
      <ServicesMarquee variant="burgundy" />

      {/* Subtle Low-Contrast Organic CSS Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-96 w-96 rounded-full bg-[#702D35]/40 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-20 h-72 w-72 rounded-full border border-[#F7C1C1]/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 py-18 md:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1] mb-2.5">
            Why Choose AISkin
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#FCF5F2] leading-[1.06]">
            Advanced Aesthetics. <br />
            <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#F7C1C1]">
              A Personalised Experience.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: 3rd & Final Permitted Photograph */}
          <div className="lg:col-span-5">
            <div
              ref={imgRef}
              className="aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl bg-[#2F1016]"
            >
              <img
                src={CLINIC_IMAGERY.clinicInterior}
                alt="AISkin private clinic reception and sanctuary"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Side: 2x2 Value Proposition Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {VALUE_PROPS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#F7C1C1]/18 bg-[#702D35]/35 p-6 sm:p-7 space-y-3"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/35 text-[#F7C1C1]">
                    <Icon strokeWidth={1.35} className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#FCF5F2]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/78 font-light">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <ServicesMarquee variant="blush" />
    </section>
  )
}
