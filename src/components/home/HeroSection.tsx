import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { MagneticButton } from '../ui/MagneticButton'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const copyRef = useRef<HTMLParagraphElement>(null)
  const ctasRef = useRef<HTMLDivElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imageInnerRef = useRef<HTMLImageElement>(null)
  const sealRef = useRef<HTMLDivElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)

  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // 1. Arched portrait clip-path reveal
      if (imageWrapRef.current) {
        tl.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0% round 9999px 9999px 0px 0px)', opacity: 0.45 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 9999px 9999px 0px 0px)',
            opacity: 1,
            duration: 1.2,
          },
          0.08
        )
      }

      if (haloRef.current) {
        tl.fromTo(
          haloRef.current,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 1.1 },
          0.2
        )
      }

      // 2. Eyebrow fade-up
      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
          0.1
        )
      }

      // 3. Line-by-line masked headline reveal
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.hero-line-inner')
        tl.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            clearProps: 'transform',
          },
          0.2
        )
      }

      // 4. Supporting copy & staggered CTAs
      const lowerItems = [copyRef.current, ctasRef.current].filter(Boolean)
      if (lowerItems.length > 0) {
        tl.fromTo(
          lowerItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            clearProps: 'transform',
          },
          0.48
        )
      }

      // 5. Circular 7+ Years seal
      if (sealRef.current) {
        tl.fromTo(
          sealRef.current,
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 0.75, clearProps: 'transform' },
          0.62
        )
      }

      // Scroll-triggered portrait parallax on desktop
      if (allowHeavyMotion && imageInnerRef.current && sectionRef.current) {
        gsap.to(imageInnerRef.current, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced, allowHeavyMotion])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#702D35] via-[#5B222A] to-[#451A23] text-[#FCF5F2] pt-28 pb-14 lg:pt-24 lg:pb-12"
    >
      {/* Soft ambient rose-gold radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 h-[34rem] w-[34rem] rounded-full bg-[#F7C1C1]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-[24rem] w-[24rem] rounded-full bg-[#D4AF7A]/10 blur-[110px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left Typography Column */}
          <div className="relative z-20 lg:col-start-1 lg:col-end-8 lg:row-start-1 lg:pr-12">
            <div
              ref={eyebrowRef}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D4AF7A]/40 bg-[#451A23]/45 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F7C1C1]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7C1C1]">
                7+ Years of Clinical Aesthetic Experience
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="font-[family-name:var(--font-display)] text-[clamp(2.05rem,4.5vw,3.95rem)] leading-[1.03] tracking-[-0.02em] text-[#FCF5F2]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">Skin, Hair &amp; Aesthetic Clinic</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block font-[family-name:var(--font-editorial)] italic font-normal text-[#F7C1C1]">
                  in Old Washermanpet, Chennai
                </span>
              </span>
            </h1>

            <div ref={copyRef} className="mt-5 space-y-3">
              <p className="font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#F7C1C1]">
                Personalised Care. Confident You.
              </p>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF5F2]/82 font-light">
                AISKIN Aesthetic &amp; Anti-Aging offers personalised skin treatments, hair
                care and advanced aesthetic procedures in Old Washermanpet, Chennai, with
                treatment approaches tailored to individual concerns and needs.
              </p>
            </div>

            {/* Staggered CTAs */}
            <div
              ref={ctasRef}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton to="/contact" variant="secondary" className="group">
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton to="/services" variant="outline-light">
                <span>Explore Our Treatments</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Portrait Column — Arched composition with Champagne-Gold Halo */}
          <div className="relative z-10 lg:col-start-7 lg:col-end-13 lg:row-start-1 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div
                ref={haloRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-t-full border border-[#D4AF7A]/35"
              />

              <div
                ref={imageWrapRef}
                className="arch-frame relative aspect-[3/4] w-full overflow-hidden bg-[#451A23] ring-1 ring-[#F7C1C1]/40 shadow-[0_28px_60px_-20px_rgba(30,10,15,0.55)]"
              >
                <img
                  ref={imageInnerRef}
                  src={CLINIC_IMAGERY.heroPortrait}
                  alt="Adult Indian woman with healthy, natural-looking skin in soft studio lighting"
                  loading="eager"
                  fetchPriority="high"
                  className="h-[108%] w-full object-cover object-top scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#451A23]/60 via-transparent to-[#702D35]/10"
                />
              </div>

              {/* Subtle 7 Years Circular Seal */}
              <div
                ref={sealRef}
                className="absolute bottom-3 left-3 sm:-bottom-5 sm:-left-8 flex h-24 w-24 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border border-[#D4AF7A]/60 bg-[#451A23]/92 p-3 text-center backdrop-blur-md shadow-lg"
              >
                <span className="font-[family-name:var(--font-editorial)] italic text-2xl sm:text-4xl text-[#F7C1C1] leading-none">
                  7+
                </span>
                <span className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#FCF5F2]/85 leading-tight">
                  Years of
                  <br />
                  Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Cue (Desktop) */}
      <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]/70 hover:text-[#FCF5F2] transition-colors"
        >
          <span>Explore Our Treatments</span>
          <ArrowDown className="h-3 w-3 animate-bounce" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
