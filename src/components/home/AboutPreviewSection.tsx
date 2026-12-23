import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { MagneticButton } from '../ui/MagneticButton'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

const EDITORIAL_HIGHLIGHTS = [
  { metric: '7 Years', label: 'Clinical Aesthetic Practice' },
  { metric: '9 Specialties', label: 'Skin, Hair, Laser & Wellness' },
  { metric: '1 : 1', label: 'Individualized Assessment' },
] as const

export function AboutPreviewSection() {
  const imageRef = useRef<HTMLDivElement>(null)
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !imageRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'inset(12% 0% 12% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )
    })
    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section className="bg-[#FCF5F2] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Champagne-Gold Framed Vertical Rectangle Clinic Image */}
          <div className="lg:col-span-6">
            <div className="relative max-w-lg mx-auto lg:mx-0">
              <div className="p-2.5 border border-[#D4AF7A]/65 bg-white shadow-sm">
                <div
                  ref={imageRef}
                  className="overflow-hidden aspect-[3/4] bg-[#451A23]"
                >
                  <img
                    src={CLINIC_IMAGERY.clinicInterior}
                    alt="Serene private aesthetic clinic interior at AISkin"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Subtle Editorial Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -right-5 flex-col justify-center rounded-2xl border border-[#D4AF7A]/70 bg-[#702D35] px-5 py-4 text-[#FCF5F2] shadow-md">
                <span className="font-[family-name:var(--font-editorial)] italic text-2xl text-[#F7C1C1] leading-none">
                  7+ Years
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#FCF5F2]/80">
                  Aesthetics &amp; Anti-Aging
                </span>
              </div>
            </div>
          </div>

          {/* Right: About AISkin Editorial Story */}
          <div className="lg:col-span-6 lg:pl-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
              About AISkin
            </p>
            <MaskedHeading
              lines={['Where Expertise', 'Meets Compassion.']}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#292123]"
            />

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#292123]/80 font-light">
              With 7 years of experience, AISkin focuses on personalized,
              result-oriented aesthetic care, combining premium treatment experiences
              with warmth, transparency and accessible pricing.
            </p>

            {/* Editorial Pull-Quote */}
            <blockquote className="mt-7 border-l-2 border-[#D4AF7A] pl-5 py-1">
              <p className="font-[family-name:var(--font-editorial)] italic text-xl sm:text-2xl text-[#702D35]">
                “Beauty is personal. Care should be too.”
              </p>
            </blockquote>

            {/* Minimal 3-Column Metric Strip */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-[#702D35]/15 border-t border-b border-[#702D35]/15 py-5">
              {EDITORIAL_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.metric}
                  className={idx === 0 ? 'pr-2.5 sm:pr-4' : idx === 1 ? 'px-2.5 sm:px-4' : 'pl-2.5 sm:pl-4'}
                >
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-3xl text-[#702D35] leading-none">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#292123]/70">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <MagneticButton to="/about" variant="primary">
                <span>Explore Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <Link
                to="/contact"
                className="rose-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

