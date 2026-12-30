import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CalendarCheck,
  ClipboardList,
  MessageCircle,
  Stethoscope,
} from 'lucide-react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

const JOURNEY_STEPS = [
  {
    step: '01',
    icon: MessageCircle,
    title: 'Consultation',
    description:
      'An unhurried conversation in a private setting to understand your aesthetic goals, concerns, and medical history.',
  },
  {
    step: '02',
    icon: Stethoscope,
    title: 'Professional Assessment',
    description:
      'A clinical evaluation of skin texture, hair health, or facial harmony to confirm what is appropriate for you.',
  },
  {
    step: '03',
    icon: ClipboardList,
    title: 'Personalised Treatment Planning',
    description:
      'A transparent care roadmap outlining suitable options, expected considerations, and accessible pricing.',
  },
  {
    step: '04',
    icon: CalendarCheck,
    title: 'Aftercare & Follow-up',
    description:
      'Dedicated post-treatment check-ins and tailored skincare guidance to support recovery and ongoing skin health.',
  },
] as const

export function ServicesJourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.5,
            },
          }
        )
      }

      const nodes = sectionRef.current?.querySelectorAll('.journey-node')
      if (nodes && nodes.length > 0) {
        gsap.fromTo(
          nodes,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      className="bg-[#FCF5F2] py-18 md:py-24 border-t border-[#702D35]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
            Patient Journey
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123] leading-[1.06]">
            A Thoughtful Approach <br />
            <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
              to Every Treatment
            </span>
          </h2>
        </div>

        {/* Desktop Horizontal 4-Step Timeline */}
        <div className="relative hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-[#702D35]/15"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-[#702D35]"
              style={{ transform: prefersReduced ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className="journey-node space-y-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#702D35]/30 bg-white text-[#702D35] shadow-xs">
                    <Icon strokeWidth={1.4} className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <span className="font-[family-name:var(--font-editorial)] italic text-sm text-[#702D35]">
                      {item.step}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#292123]/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden relative pl-6 ml-5 border-l border-[#702D35]/20 space-y-9">
          {JOURNEY_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.step} className="relative pl-4">
                <span className="absolute -left-[42px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#702D35]/30 bg-white text-[#702D35]">
                  <Icon strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-[family-name:var(--font-editorial)] italic text-xs text-[#702D35]">
                  Step {item.step}
                </span>
                <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#292123]/75">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
