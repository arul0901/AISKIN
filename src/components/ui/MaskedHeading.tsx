import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface MaskedHeadingProps {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  immediate?: boolean
  font?: 'display' | 'editorial'
}

export function MaskedHeading({
  lines,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  font = 'display',
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null)
  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    const el = containerRef.current
    if (!el || prefersReduced) return

    const lineInners = el.querySelectorAll('.masked-line-inner')
    if (!lineInners.length) return

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          lineInners,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      } else {
        gsap.fromTo(
          lineInners,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      }
    }, el)

    return () => ctx.revert()
  }, [immediate, prefersReduced])

  const fontClass =
    font === 'editorial'
      ? 'font-[family-name:var(--font-editorial)]'
      : 'font-[family-name:var(--font-display)]'

  return (
    <Tag ref={containerRef} className={`${fontClass} ${className}`}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-1">
          <span className="masked-line-inner block">{line}</span>
        </span>
      ))}
    </Tag>
  )
}
