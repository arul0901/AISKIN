import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  Sparkles,
  Target,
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
      className="bg-white pt-10 md:pt-14 pb-8 md:pb-10 border-t border-[#702D35]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-3">
              Why Choose AISKIN
            </p>
            <h2
              ref={headingRef}
              className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.04] text-[#292123]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="trust-line-inner block">
                  Skin Care with Expertise,{' '}
                  <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                    Precision &amp; Personalisation.
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <Link
            to="/about"
            className="group self-start md:self-end inline-flex items-center gap-2 rounded-full border border-[#702D35]/30 bg-[#FCF5F2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] transition-colors duration-300 hover:bg-[#702D35] hover:text-[#FCF5F2]"
          >
            <span>Explore the AISKIN Difference</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Asymmetric 3-Column Luxury Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 auto-rows-auto"
        >
          {/* 01 — RESULT-FOCUSED APPROACH (Primary Feature Card, spans 2 cols) */}
          <article className="bento-card group relative sm:col-span-2 lg:col-span-2 overflow-hidden rounded-3xl bg-[#451A23] p-5 sm:p-6 text-[#FCF5F2] shadow-[0_18px_40px_-18px_rgba(69,26,35,0.35)] transition-all duration-300 hover:-translate-y-1">
            <Target
              aria-hidden="true"
              strokeWidth={0.75}
              className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 text-[#F7C1C1]/[0.07] transition-transform duration-700 group-hover:scale-105"
            />

            <div className="relative z-10 flex h-full flex-col justify-between gap-4 max-w-xl">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/35 text-[#F7C1C1] transition-transform duration-300 group-hover:scale-105">
                  <Target strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F7C1C1]/80">
                  01 — Result-Focused Approach
                </span>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#FCF5F2]">
                  Result-Focused Approach
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#FCF5F2]/82 font-light">
                  Treatments planned around individual skin concerns and realistic
                  treatment goals.
                </p>
              </div>
            </div>
          </article>

          {/* 02 — PERSONALISED TREATMENT PLANS */}
          <article className="bento-card group relative overflow-hidden rounded-3xl border border-[#702D35]/15 bg-[#FCF5F2] p-5 sm:p-6 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/45 hover:bg-white flex flex-col justify-between gap-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="pointer-events-none absolute -right-4 -bottom-6 h-40 w-40 text-[#702D35]/[0.08] transition-transform duration-700 group-hover:scale-105"
            >
              <path
                d="M120 20 C 165 35, 185 85, 175 135 C 165 180, 128 202, 102 204 C 76 202, 48 175, 45 128 C 42 84, 72 30, 120 20 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-white text-[#702D35] transition-transform duration-300 group-hover:rotate-12">
                <Compass strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#702D35]/80">
                02
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                Personalised Treatment Plans
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                Skin care recommendations tailored to individual needs and suitability.
              </p>
            </div>
          </article>

          {/* 03 — ADVANCED TREATMENT OPTIONS */}
          <article className="bento-card group relative rounded-3xl border border-[#702D35]/15 bg-white p-5 sm:p-6 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/45 hover:bg-[#FCF5F2]/70 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#702D35]/25 bg-[#FCF5F2] text-[#702D35] transition-transform duration-300 group-hover:scale-110">
                <Sparkles strokeWidth={1.4} className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#702D35]/80">
                03
              </span>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#702D35]">
                Advanced Treatment Options
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                A range of modern skin rejuvenation, laser and aesthetic procedures.
              </p>
            </div>
          </article>

          {/* 04 — CLINICAL EXPERTISE (Soft Blush with 7+ Count-Up) */}
          <article className="bento-card group relative rounded-3xl border border-[#702D35]/12 bg-[#F7C1C1]/45 p-5 sm:p-6 text-[#292123] transition-all duration-300 hover:-translate-y-1 hover:border-[#702D35]/40 hover:bg-[#F7C1C1]/55 flex flex-col justify-between gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-[family-name:var(--font-editorial)] italic text-5xl leading-none text-[#702D35]">
                  {yearsCount}+
                </span>
                <span className="ml-1.5 text-xs uppercase tracking-[0.2em] text-[#702D35]/80">
                  Years
                </span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#702D35]/80">
                04
              </span>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                Clinical Expertise
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                Guided by Dr. Aiswarya&apos;s 7+ years of clinical aesthetic experience.
              </p>
            </div>
          </article>

          {/* 05 — TRANSPARENT & PATIENT-CENTRED CARE (Photographic Card) */}
          <article
            ref={photoWrapRef}
            className="bento-card group relative min-h-[240px] overflow-hidden rounded-3xl bg-[#451A23] shadow-[0_18px_40px_-18px_rgba(69,26,35,0.28)] transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              ref={photoImgRef}
              src="/clinic/sanctuary-quote.jpg"
              alt="AISkin consultation and patient-centred care"
              loading="lazy"
              className="absolute inset-0 h-[110%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#2F1016]/94 via-[#451A23]/45 to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6 text-[#FCF5F2]">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/45 bg-[#451A23]/55 text-[#F7C1C1] backdrop-blur-xs">
                  <HeartHandshake
                    strokeWidth={1.4}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#F7C1C1]/85">
                  05
                </span>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#FCF5F2]">
                  Transparent &amp; Patient-Centred Care
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/88 font-light">
                  Clear treatment guidance, honest expectations and attentive patient
                  care.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
