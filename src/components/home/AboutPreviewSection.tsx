import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from '../ui/MagneticButton'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

const BRAND_HIGHLIGHTS = [
  {
    id: 'assessment',
    icon: ShieldCheck,
    label: 'Personalised Skin Assessment & Treatment Planning',
  },
  {
    id: 'hospitality',
    icon: HeartHandshake,
    label: 'Advanced Skin Rejuvenation & Aesthetic Treatments',
  },
  {
    id: 'accessible',
    icon: Sparkles,
    label: 'Individualised Hair Care Solutions',
  },
] as const

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const primaryWrapRef = useRef<HTMLDivElement>(null)
  const secondaryWrapRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Primary photograph vertical clip-path reveal
      if (primaryWrapRef.current) {
        gsap.fromTo(
          primaryWrapRef.current,
          { clipPath: 'inset(14% 0% 14% 0% round 16px)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 2. Secondary overlapping photograph delayed masked reveal
      if (secondaryWrapRef.current) {
        gsap.fromTo(
          secondaryWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0% round 12px)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            opacity: 1,
            duration: 0.95,
            delay: 0.22,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 3. Compact burgundy experience element fade & scale
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.9, y: 10 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.75,
            delay: 0.35,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 4. Independent parallax speeds for layered photographs on desktop
      if (allowHeavyMotion) {
        if (primaryWrapRef.current) {
          gsap.fromTo(
            primaryWrapRef.current,
            { yPercent: -3 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        }

        if (secondaryWrapRef.current) {
          gsap.fromTo(
            secondaryWrapRef.current,
            { yPercent: 8 },
            {
              yPercent: -8,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        }
      }

      // 5. Masked line-by-line headline reveal
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.about-line-inner')
        gsap.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // 6. Staggered fade-up for description, quotation, highlights, and CTAs last
      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll('.about-stagger')
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced, allowHeavyMotion])

  // Restrained cursor-responsive depth movement on desktop
  const handleCompositionMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowHeavyMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5

    if (primaryWrapRef.current) {
      gsap.to(primaryWrapRef.current, {
        x: nx * 10,
        duration: 0.8,
        ease: 'power2.out',
      })
    }
    if (secondaryWrapRef.current) {
      gsap.to(secondaryWrapRef.current, {
        x: -nx * 16,
        y: -ny * 10,
        duration: 0.8,
        ease: 'power2.out',
      })
    }
  }

  const handleCompositionMouseLeave = () => {
    if (!allowHeavyMotion) return
    if (primaryWrapRef.current) {
      gsap.to(primaryWrapRef.current, { x: 0, duration: 0.8, ease: 'power2.out' })
    }
    if (secondaryWrapRef.current) {
      gsap.to(secondaryWrapRef.current, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* ASYMMETRIC LAYERED PHOTOGRAPHY (Above text on mobile, offset left on desktop) */}
          <div
            onMouseMove={handleCompositionMouseMove}
            onMouseLeave={handleCompositionMouseLeave}
            className="lg:col-span-6 relative pb-12 sm:pb-16 lg:pb-14 pr-6 sm:pr-12 lg:pr-10"
          >
            {/* Depth Level 1: Subtle Blush Background Shape */}
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-4 sm:-left-6 w-[76%] h-[78%] rounded-3xl bg-[#F7C1C1]/25"
            />

            {/* Depth Level 2: Primary Clinic Portrait (No white frame) */}
            <div
              ref={primaryWrapRef}
              className="group relative z-10 w-[86%] sm:w-[82%] aspect-[3/4] overflow-hidden rounded-2xl bg-[#451A23] shadow-[0_24px_48px_-16px_rgba(69,26,35,0.2)]"
            >
              <img
                src={CLINIC_IMAGERY.clinicInterior}
                alt="AISkin clinic reception sanctuary and wall emblem"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            {/* Compact Single Experience Element integrated in upper-left */}
            <div
              ref={badgeRef}
              className="absolute top-5 right-2 sm:top-8 sm:right-6 z-30 rounded-xl bg-[#702D35] px-4 py-3 text-[#FCF5F2] shadow-[0_14px_30px_-8px_rgba(69,26,35,0.35)]"
            >
              <span className="block font-[family-name:var(--font-editorial)] italic text-xl sm:text-2xl text-[#F7C1C1] leading-none">
                7+ Years
              </span>
              <span className="mt-1 block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#FCF5F2]/85">
                Clinical Aesthetics
              </span>
            </div>

            {/* Depth Level 3: Overlapping Secondary Consultation Suite Photograph */}
            <div
              ref={secondaryWrapRef}
              className="group absolute bottom-0 right-0 z-20 w-[56%] sm:w-[52%] aspect-[4/3] overflow-hidden rounded-xl bg-[#451A23] shadow-[0_20px_44px_-12px_rgba(41,33,35,0.28)]"
            >
              <img
                src="/clinic/consultation-suite.jpg"
                alt="Private consultation suite at AISkin"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>
          </div>

          {/* EDITORIAL TYPOGRAPHY & STORYTELLING */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-4">
              About AISkin
            </p>

            <h2
              ref={headlineRef}
              className="font-[family-name:var(--font-display)] text-[clamp(2.05rem,4.1vw,3.55rem)] leading-[1.04] tracking-[-0.02em] text-[#292123]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="about-line-inner block">Expert Skin Care and</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="about-line-inner block">
                  Aesthetic Treatments in{' '}
                  <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                    Old Washermanpet
                  </span>
                </span>
              </span>
            </h2>

            <div ref={contentRef} className="mt-6 space-y-5">
              <div className="about-stagger space-y-3 max-w-lg text-sm sm:text-base leading-[1.7] text-[#292123]/80 font-light">
                <p>
                  AISKIN Aesthetic &amp; Anti-Aging – Skin and Hair Clinic in Old
                  Washermanpet, Chennai, focuses on personalised skin care and advanced
                  aesthetic treatments tailored to individual skin concerns and needs.
                </p>
                <p>
                  With over 7 years of clinical aesthetic experience, Dr. Aiswarya follows an
                  individualised approach to skin assessment and treatment planning, with
                  additional care for hair concerns and aesthetic goals.
                </p>
              </div>

              {/* Editorial Pull-Quote */}
              <blockquote className="about-stagger border-l border-[#702D35]/45 pl-5 py-0.5">
                <p className="font-[family-name:var(--font-editorial)] italic text-xl sm:text-2xl leading-snug text-[#702D35]">
                  “Beautiful skin begins with understanding your skin.”
                </p>
              </blockquote>

              {/* Brand Value Highlights (Minimal Outline Icons, No Card Grid) */}
              <ul className="about-stagger pt-2 space-y-3 border-t border-[#702D35]/12">
                {BRAND_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 text-xs sm:text-sm text-[#292123]/80"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#702D35]"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </li>
                  )
                })}
              </ul>

              {/* CTAs Revealed Last */}
              <div className="about-stagger pt-3 flex flex-wrap items-center gap-6">
                <MagneticButton to="/about" variant="primary" className="group">
                  <span>Explore Our Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>

                <Link
                  to="/contact"
                  className="rose-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] py-1"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
