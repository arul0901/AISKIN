import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { MagneticButton } from '../ui/MagneticButton'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imageInnerRef = useRef<HTMLImageElement>(null)
  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0% round 9999px 9999px 0px 0px)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 9999px 9999px 0px 0px)',
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
          }
        )
      }

      if (allowHeavyMotion && imageInnerRef.current && sectionRef.current) {
        gsap.to(imageInnerRef.current, {
          yPercent: 10,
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
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-gradient-to-br from-[#702D35] via-[#5B222A] to-[#451A23] text-[#FCF5F2] pt-28 pb-16 lg:pt-24 lg:pb-12"
    >
      {/* Soft ambient rose-gold radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 h-[34rem] w-[34rem] rounded-full bg-[#F7C1C1]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-[24rem] w-[24rem] rounded-full bg-[#E8B6BC]/10 blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left Typography Column — overlaps slightly onto image on desktop */}
          <div className="relative z-20 lg:col-start-1 lg:col-end-8 lg:row-start-1 lg:pr-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F7C1C1]/30 bg-[#451A23]/45 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F7C1C1]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7C1C1]">
                7 Years of Clinical Aesthetic Experience
              </span>
            </motion.div>

            <MaskedHeading
              as="h1"
              immediate
              lines={['The Art of', 'Timeless Beauty.']}
              className="text-[clamp(2.4rem,8.5vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-[#FCF5F2]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#FCF5F2]/82 font-light"
            >
              Personalized aesthetic treatments, premium care and a welcoming
              experience designed around your unique needs.
            </motion.p>

            {/* Staggered CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton to="/contact" variant="secondary">
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton to="/services" variant="outline-light">
                <span>Explore Treatments</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Portrait Column — Arched composition inspired by circular AISkin logo */}
          <div className="relative z-10 lg:col-start-7 lg:col-end-13 lg:row-start-1 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-t-full border border-[#F7C1C1]/25"
              />

              <div
                ref={imageWrapRef}
                className="arch-frame relative aspect-[3/4] w-full overflow-hidden bg-[#451A23] ring-1 ring-[#F7C1C1]/35"
              >
                <img
                  ref={imageInnerRef}
                  src={CLINIC_IMAGERY.heroPortrait}
                  alt="Woman with healthy, natural-looking skin in warm editorial lighting"
                  loading="eager"
                  fetchPriority="high"
                  className="h-[108%] w-full object-cover object-top scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#451A23]/65 via-transparent to-[#702D35]/15"
                />
              </div>

              {/* Subtle 7 Years Circular Seal */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="absolute bottom-3 left-3 sm:-bottom-5 sm:-left-8 flex h-24 w-24 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border border-[#F7C1C1]/50 bg-[#451A23]/90 p-3 text-center backdrop-blur-md"
              >
                <span className="font-[family-name:var(--font-editorial)] text-2xl sm:text-4xl text-[#F7C1C1] leading-none">
                  7+
                </span>
                <span className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#FCF5F2]/85 leading-tight">
                  Years of
                  <br />
                  Experience
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
