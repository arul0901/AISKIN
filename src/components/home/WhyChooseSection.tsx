import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Compass,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const photoWrapRef = useRef<HTMLDivElement>(null)
  const photoImgRef = useRef<HTMLImageElement>(null)

  const [yearsCount, setYearsCount] = useState(0)
  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) {
      setYearsCount(7)
      return
    }

    const counter = { val: 0 }

    const ctx = gsap.context(() => {
      // 1. Line-by-line masked heading reveal
      if (headingRef.current) {
        const lines = headingRef.current.querySelectorAll('.trust-line-inner')
        gsap.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 2. Staggered upward + subtle scale entrance for bento cards
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.bento-card')
        gsap.fromTo(
          cards,
          { y: 24, scale: 0.97, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 3. Smooth count-up 0 -> 7 when section enters viewport
      gsap.to(counter, {
        val: 7,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          setYearsCount(Math.round(counter.val))
        },
      })

      // 4. Photographic card clip-path reveal + subtle scroll parallax
      if (photoWrapRef.current) {
        gsap.fromTo(
          photoWrapRef.current,
          { clipPath: 'inset(12% 0% 12% 0% round 24px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: photoWrapRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      if (allowHeavyMotion && photoImgRef.current && photoWrapRef.current) {
        gsap.fromTo(
          photoImgRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: photoWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced, allowHeavyMotion])

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 md:py-24 border-t border-[#702D35]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-3">
              The AISkin Standard
            </p>
            <h2
              ref={headingRef}
              className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.04] text-[#292123]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="trust-line-inner block">
                  Care Built on{' '}
                  <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                    Trust.
                  </span>
                </span>
              </span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#292123]/75 max-w-xl">
              Choosing an aesthetic clinic is an act of trust. Every detail of our
              practice pairs medical ethics with calm, personal hospitality.
            </p>
          </div>

          <Link
            to="/contact"
            className="group self-start md:self-end inline-flex items-center gap-2 rounded-full border border-[#702D35]/30 bg-[#FCF5F2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] transition-colors duration-300 hover:bg-[#702D35] hover:text-[#FCF5F2]"
          >
            <span>Schedule an Assessment</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric 3-Column Luxury Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 auto-rows-auto"
        >
          {/* CARD 01 — SAFETY & TRANSPARENCY (Primary Feature Card, spans 2 cols) */}
          <article className="bento-card group relative sm:col-span-2 lg:col-span-2 overflow-hidden rounded-3xl bg-[#451A23] p-7 sm:p-9 text-[#FCF5F2] shadow-[0_18px_40px_-18px_rgba(69,26,35,0.35)] transition-all duration-300 hover:-translate-y-1">
            {/* Subtle Oversized Shield Watermark */}
            <ShieldCheck
              aria-hidden="true"
              strokeWidth={0.75}
              className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 text-[#F7C1C1]/[0.07] transition-transform duration-700 group-hover:scale-105"
            />

            <div className="relative z-10 flex h-full flex-col justify-between gap-8 max-w-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C1C1]/35 text-[#F7C1C1] transition-transform duration-300 group-hover:scale-105">
                <ShieldCheck strokeWidth={1.4} className="h-5 w-5" aria-hidden="true" />
              </span>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#FCF5F2]">
                  Safety &amp; Transparency
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#FCF5F2]/82 font-light">
                  In-person medical assessment, clear discussion of potential risks, and
                  attentive follow-up care.
                </p>
              </div>
            </div>
          </article>

          {/* CARD 02 — SEVEN YEARS OF EXPERIENCE (Soft Blush, Count-Up) */}
          <article className="bento-card group relative rounded-3xl border border-[#702D35]/12 bg-[#F7C1C1]/45 p-7 sm:p-8 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/40 hover:bg-[#F7C1C1]/55 flex flex-col justify-between gap-6">
            <div>
              <span className="font-[family-name:var(--font-editorial)] italic text-6xl sm:text-7xl leading-none text-[#702D35]">
                {yearsCount}
              </span>
              <span className="ml-2 text-xs uppercase tracking-[0.2em] text-[#702D35]/80">
                Years
              </span>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                Seven Years of Experience
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                Dedicated aesthetic practice informing every skin, hair, and anti-aging
                recommendation.
              </p>
            </div>
          </article>

          {/* CARD 03 — WARM HOSPITALITY (Tall Photographic Card spanning 2 rows on lg, full width on sm) */}
          <article
            ref={photoWrapRef}
            className="bento-card group relative sm:col-span-2 lg:col-span-1 lg:row-span-2 min-h-[340px] lg:min-h-[460px] overflow-hidden rounded-3xl bg-[#451A23] shadow-[0_18px_40px_-18px_rgba(69,26,35,0.28)] transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              ref={photoImgRef}
              src="/clinic/sanctuary-quote.jpg"
              alt="AISkin consultation and treatment sanctuary"
              loading="lazy"
              className="h-[110%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#2F1016]/92 via-[#451A23]/35 to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8 text-[#FCF5F2]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/45 bg-[#451A23]/55 text-[#F7C1C1] backdrop-blur-xs">
                <HeartHandshake
                  strokeWidth={1.4}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </span>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#FCF5F2]">
                  Warm Hospitality
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/85 font-light">
                  A calm, private sanctuary where every question is heard without
                  pressure or rush.
                </p>
              </div>
            </div>
          </article>

          {/* CARD 04 — PERSONALISED PLANNING (Ivory with Facial Contour Line SVG, spans 2 cols) */}
          <article className="bento-card group relative sm:col-span-2 lg:col-span-2 overflow-hidden rounded-3xl border border-[#702D35]/15 bg-[#FCF5F2] p-7 sm:p-8 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/45 hover:bg-white flex flex-col justify-between gap-7">
            {/* Subtle Facial Contour Line Illustration */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="pointer-events-none absolute -right-4 -bottom-6 h-48 w-48 text-[#702D35]/[0.08] transition-transform duration-700 group-hover:scale-105"
            >
              <path
                d="M120 20 C 165 35, 185 85, 175 135 C 165 180, 128 202, 102 204 C 76 202, 48 175, 45 128 C 42 84, 72 30, 120 20 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M 65 95 Q 88 86 105 95 M 132 95 Q 152 86 168 95 M 118 100 Q 112 130 120 142 M 96 166 Q 118 176 140 166"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white text-[#702D35] transition-transform duration-300 group-hover:rotate-12">
              <Compass strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
            </span>

            <div className="relative z-10 max-w-lg">
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#292123]">
                Personalised Planning
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                No template regimens—protocols are shaped around your skin biology,
                lifestyle, and comfort.
              </p>
            </div>
          </article>

          {/* CARD 05 — RESULT-ORIENTED CARE (Off-White with Burgundy Accents) */}
          <article className="bento-card group relative rounded-3xl border border-[#702D35]/15 bg-white p-7 sm:p-8 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/45 hover:bg-[#FCF5F2]/70 flex flex-col justify-between gap-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-[#FCF5F2] text-[#702D35] transition-transform duration-300 group-hover:scale-110">
              <Sparkles strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
            </span>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#702D35]">
                Result-Oriented Care
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/75">
                Measured, realistic clinical guidance focused on natural-looking
                refinement rather than over-treatment.
              </p>
            </div>
          </article>

          {/* CARD 06 — ACCESSIBLE LUXURY (Muted Dusty-Rose) */}
          <article className="bento-card group relative rounded-3xl border border-[#702D35]/12 bg-[#E8B6BC]/45 p-7 sm:p-8 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/40 hover:bg-[#E8B6BC]/60 flex flex-col justify-between gap-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white/75 text-[#702D35] transition-transform duration-300 group-hover:scale-110">
              <Gem strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
            </span>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#702D35]">
                Accessible Luxury
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/80">
                Hospitality-led clinical standards and transparent fee discussions
                designed to remain approachable.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
