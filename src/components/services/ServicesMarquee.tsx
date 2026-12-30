import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const MARQUEE_ITEMS = [
  'Skin Rejuvenation',
  'Hair Restoration',
  'Laser Treatments',
  'Facial Aesthetics',
  'Medi Facials',
  'Advanced Skin Care',
] as const

interface ServicesMarqueeProps {
  variant?: 'burgundy' | 'blush'
}

export function ServicesMarquee({ variant = 'burgundy' }: ServicesMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    if (prefersReduced || !trackRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 34,
        repeat: -1,
        ease: 'none',
      })
    }, trackRef)

    return () => ctx.revert()
  }, [prefersReduced])

  const bgClass =
    variant === 'blush'
      ? 'bg-[#F7C1C1]/45 text-[#451A23] border-y border-[#702D35]/15'
      : 'bg-[#702D35] text-[#FCF5F2] border-y border-[#F7C1C1]/20'

  const starClass = variant === 'blush' ? 'text-[#702D35]' : 'text-[#F7C1C1]'

  return (
    <div
      aria-label="AISkin Treatment Highlights"
      className={`w-full overflow-hidden py-4 select-none ${bgClass}`}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 px-4 text-xs sm:text-sm uppercase tracking-[0.22em] font-medium whitespace-nowrap"
              >
                <span>{item}</span>
                <span aria-hidden="true" className={starClass}>
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
