import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { CLINIC_IMAGERY } from '../../data/treatments'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface StoryAnnotation {
  label: string
  top: string
  left: string
}

interface StoryStage {
  id: string
  step: string
  shortTitle: string
  eyebrow: string
  title: string
  quote: string
  description: string
  highlights: Array<{ label: string; detail: string }>
  serviceCategory: string
  image: string
  imageAlt: string
  annotations: [StoryAnnotation, StoryAnnotation]
}

const STORY_STAGES: StoryStage[] = [
  {
    id: 'science-meets-aesthetics',
    step: '01',
    shortTitle: 'Science',
    eyebrow: 'Clinical Evaluation',
    title: 'Science Meets Aesthetics',
    quote: 'Every thoughtful protocol begins with understanding your skin.',
    description:
      'Understanding individual skin concerns through clinical evaluation—mapping texture, sensitivity, and barrier health before recommending any care.',
    highlights: [
      { label: 'One-on-One Assessment', detail: 'In-person skin & scalp evaluation' },
      { label: 'Evidence-Informed', detail: 'Guided by 7 years of clinical practice' },
    ],
    serviceCategory: 'facials-skin-rejuvenation',
    image: CLINIC_IMAGERY.clinicConsultation,
    imageAlt: 'Clinical skin assessment and patient consultation at AISkin',
    annotations: [
      { label: 'Clinical Evaluation', top: '34%', left: '32%' },
      { label: 'Skin Mapping', top: '58%', left: '60%' },
    ],
  },
  {
    id: 'care-crafted-for-you',
    step: '02',
    shortTitle: 'Care',
    eyebrow: 'Bespoke Protocols',
    title: 'Care Crafted for You',
    quote: 'Personalised planning shaped around your natural features.',
    description:
      'Thoughtfully selected treatment plans based on individual skin needs—never templated regimens, always paced around your comfort and goals.',
    highlights: [
      { label: 'Tailored Roadmap', detail: 'Structured around your skin biology' },
      { label: 'Transparent Guidance', detail: 'Clear options and accessible pricing' },
    ],
    serviceCategory: 'anti-aging-injectables',
    image: CLINIC_IMAGERY.injectables,
    imageAlt: 'Aesthetic specialist preparing a personalised treatment plan',
    annotations: [
      { label: 'Tailored Plan', top: '38%', left: '36%' },
      { label: 'Individual Needs', top: '62%', left: '58%' },
    ],
  },
  {
    id: 'restoring-skin-balance',
    step: '03',
    shortTitle: 'Balance',
    eyebrow: 'Barrier Support',
    title: 'Restoring Skin Balance',
    quote: 'Supporting hydration, comfort, and resilient skin texture.',
    description:
      'Supporting skin hydration, comfort, and nourishment through gentle clinical facials and barrier-first dermal formulations.',
    highlights: [
      { label: 'Barrier Hydration', detail: 'Gentle serum and nutrient infusion' },
      { label: 'Restorative Comfort', detail: 'Calming care for sensitive skin' },
    ],
    serviceCategory: 'facials-skin-rejuvenation',
    image: CLINIC_IMAGERY.facialGlow,
    imageAlt: 'Gentle hydrating facial treatment restoring skin comfort',
    annotations: [
      { label: 'Hydration', top: '42%', left: '40%' },
      { label: 'Skin Comfort', top: '64%', left: '62%' },
    ],
  },
  {
    id: 'precision-in-every-treatment',
    step: '04',
    shortTitle: 'Precision',
    eyebrow: 'Clinical Execution',
    title: 'Precision in Every Treatment',
    quote: 'Detail-oriented care anchored in clinical hygiene and safety.',
    description:
      'Detail-oriented care and thoughtful treatment execution in a serene clinical suite, upholding strict medical hygiene and safety standards.',
    highlights: [
      { label: 'Medical Precision', detail: 'Calibrated to your skin profile' },
      { label: 'Serene Sanctuary', detail: 'Unhurried, private treatment suites' },
    ],
    serviceCategory: 'advanced-laser',
    image: CLINIC_IMAGERY.laserCare,
    imageAlt: 'Detail-oriented aesthetic procedure performed under clinical oversight',
    annotations: [
      { label: 'Precision Care', top: '46%', left: '42%' },
      { label: 'Clinical Hygiene', top: '34%', left: '64%' },
    ],
  },
  {
    id: 'mindful-beauty',
    step: '05',
    shortTitle: 'Mindful',
    eyebrow: 'Ongoing Ritual',
    title: 'Mindful Beauty',
    quote: 'Consistent daily care and dedicated follow-up for lasting confidence.',
    description:
      'Consistent daily skincare and personalised follow-up guidance that protect your results and nurture long-term skin confidence.',
    highlights: [
      { label: 'Daily Barrier Ritual', detail: 'Simple, sustainable home guidance' },
      { label: 'Dedicated Follow-Up', detail: 'Post-treatment check-ins with our team' },
    ],
    serviceCategory: 'facials-skin-rejuvenation',
    image: CLINIC_IMAGERY.skinTexture,
    imageAlt: 'Woman following a simple daily skincare routine with natural skin',
    annotations: [
      { label: 'Skin Barrier', top: '50%', left: '34%' },
      { label: 'Daily Care', top: '70%', left: '60%' },
    ],
  },
]

export function SkincareStorySection() {
  const desktopSectionRef = useRef<HTMLElement>(null)
  const imageLayerRefs = useRef<Array<HTMLDivElement | null>>([])
  const imageInnerRefs = useRef<Array<HTMLImageElement | null>>([])
  const progressBarRef = useRef<HTMLDivElement>(null)
  const contentStageRef = useRef<HTMLDivElement>(null)
  const mobileRootRef = useRef<HTMLElement>(null)
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([])
  const mobileProgressRef = useRef<HTMLDivElement>(null)
  const [mobileActiveStage, setMobileActiveStage] = useState(0)
  const mobileActiveRef = useRef(0)

  const [activeStage, setActiveStage] = useState(0)
  const activeStageRef = useRef(0)

  const { prefersReduced } = useReducedMotionPref()

  useEffect(() => {
    STORY_STAGES.forEach((stage) => {
      const img = new Image()
      img.src = stage.image
    })
  }, [])

  useEffect(() => {
    if (prefersReduced || !desktopSectionRef.current) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const total = STORY_STAGES.length
      const transitionCount = total - 1

      imageLayerRefs.current.forEach((layer, i) => {
        if (!layer) return
        gsap.set(layer, {
          clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          zIndex: i + 1,
        })
      })

      const st = ScrollTrigger.create({
        trigger: desktopSectionRef.current,
        pin: true,
        start: 'top top',
        end: '+=280%',
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${progress})`
          }

          const exactStage = progress * transitionCount
          for (let i = 1; i < total; i++) {
            const layer = imageLayerRefs.current[i]
            const img = imageInnerRefs.current[i]
            const prevImg = imageInnerRefs.current[i - 1]

            const local = Math.max(0, Math.min(1, exactStage - (i - 1)))
            if (layer) {
              const topClip = (1 - local) * 100
              layer.style.clipPath = `inset(${topClip}% 0% 0% 0%)`
            }
            if (img) {
              img.style.transform = `translateY(${(1 - local) * 5}%) scale(${1.06 - local * 0.04})`
            }
            if (prevImg && local > 0 && local < 1) {
              prevImg.style.transform = `translateY(${-local * 4}%) scale(1.02)`
            }
          }

          const nextStage = Math.min(
            total - 1,
            Math.max(0, Math.round(exactStage))
          )
          if (nextStage !== activeStageRef.current) {
            activeStageRef.current = nextStage
            setActiveStage(nextStage)
          }
        },
      })

      return () => {
        st.kill()
      }
    })

    return () => mm.revert()
  }, [prefersReduced])

  useEffect(() => {
    if (prefersReduced || !contentStageRef.current) return

    const ctx = gsap.context(() => {
      const title = contentStageRef.current?.querySelector('.stage-title-inner')
      const items = contentStageRef.current?.querySelectorAll('.stage-fade-up')

      if (title) {
        gsap.fromTo(
          title,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }

      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }
    }, contentStageRef)

    return () => ctx.revert()
  }, [activeStage, prefersReduced])

  useEffect(() => {
    if (prefersReduced || !mobileRootRef.current) return

    const mm = gsap.matchMedia()
    mm.add('(max-width: 1023px)', () => {
      const total = STORY_STAGES.length
      const transitionCount = total - 1

      // Position card 0 as active, cards 1..4 queued below the deck
      mobileCardRefs.current.forEach((card, i) => {
        if (!card) return
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 108,
          scale: 1,
          opacity: i === 0 ? 1 : 0,
          zIndex: i + 1,
          transformOrigin: 'center top',
        })
      })

      const st = ScrollTrigger.create({
        trigger: mobileRootRef.current,
        pin: true,
        start: 'top top',
        end: '+=240%',
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress

          if (mobileProgressRef.current) {
            mobileProgressRef.current.style.transform = `scaleX(${progress})`
          }

          const exactStage = progress * transitionCount

          for (let i = 0; i < total; i++) {
            const card = mobileCardRefs.current[i]
            if (!card) continue

            if (i === 0) {
              const outLocal = Math.max(0, Math.min(1, exactStage))
              card.style.transform = `translate3d(0, ${-outLocal * 3}%, 0) scale(${1 - outLocal * 0.06})`
              card.style.opacity = `${1 - outLocal * 0.55}`
            } else {
              const inLocal = Math.max(0, Math.min(1, exactStage - (i - 1)))
              const outLocal =
                i < total - 1 ? Math.max(0, Math.min(1, exactStage - i)) : 0

              const y = (1 - inLocal) * 108 - outLocal * 3
              const scale = 1 - outLocal * 0.06
              const opacity =
                inLocal <= 0.01 ? 0 : Math.min(1, inLocal * 2.5) * (1 - outLocal * 0.55)

              card.style.transform = `translate3d(0, ${y}%, 0) scale(${scale})`
              card.style.opacity = `${opacity}`
            }
          }

          const nextStage = Math.min(
            total - 1,
            Math.max(0, Math.round(exactStage))
          )
          if (nextStage !== mobileActiveRef.current) {
            mobileActiveRef.current = nextStage
            setMobileActiveStage(nextStage)
          }
        },
      })

      return () => {
        st.kill()
      }
    })

    return () => mm.revert()
  }, [prefersReduced])

  const currentStage = STORY_STAGES[activeStage]

  return (
    <>
      {/* DESKTOP: Unified Pinned 50:50 Split-Screen Storytelling */}
      <section
        ref={desktopSectionRef}
        aria-label="Skincare Storytelling"
        className="hidden lg:grid lg:grid-cols-2 h-[100svh] w-full overflow-hidden border-t border-[#702D35]/12"
      >
        {/* Left Panel (50%): Vertical Masked Image Transitions + Stage Annotations */}
        <div className="relative h-full w-full overflow-hidden bg-[#451A23]">
          {STORY_STAGES.map((stage, idx) => {
            const isStageActive = idx === activeStage
            return (
              <div
                key={stage.id}
                ref={(el) => {
                  imageLayerRefs.current[idx] = el
                }}
                className="absolute inset-0 h-full w-full overflow-hidden"
              >
                <img
                  ref={(el) => {
                    imageInnerRefs.current[idx] = el
                  }}
                  src={stage.image}
                  alt={stage.imageAlt}
                  className="h-full w-full object-cover object-center will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#451A23]/55 via-transparent to-[#451A23]/15"
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isStageActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {stage.annotations.map((pt) => (
                    <div
                      key={pt.label}
                      className="absolute flex items-center gap-2.5"
                      style={{ top: pt.top, left: pt.left }}
                    >
                      <span className="relative flex h-3 w-3 items-center justify-center">
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FCF5F2] ring-2 ring-[#702D35]" />
                      </span>
                      <span className="rounded-full border border-[#FCF5F2]/40 bg-[#451A23]/75 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#FCF5F2] backdrop-blur-xs">
                        {pt.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Panel (50%): Full-Height Balanced Editorial Composition */}
        <div className="relative flex h-full flex-col justify-between bg-gradient-to-b from-[#F7C1C1]/28 via-[#FCF5F2] to-[#FCF5F2] px-12 xl:px-16 pt-24 pb-10 pr-16 xl:pr-20">
          {/* Top Bar: Chapter Index & Stage Pills */}
          <div className="flex items-center justify-between gap-4 border-b border-[#702D35]/12 pb-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
              AISkin Care Philosophy
            </span>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.16em]">
              {STORY_STAGES.map((st, idx) => (
                <span
                  key={st.id}
                  className={`transition-colors ${
                    idx === activeStage
                      ? 'text-[#702D35] font-semibold'
                      : 'text-[#292123]/35'
                  }`}
                >
                  {st.step}
                </span>
              ))}
            </div>
          </div>

          {/* Center Stage: Heading, Italic Quote, Description & Structured Pillars */}
          <div ref={contentStageRef} className="space-y-6 my-auto py-4">
            <div className="stage-fade-up flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#702D35]">
              <span className="font-[family-name:var(--font-editorial)] italic text-lg">
                {currentStage.step}
              </span>
              <span className="h-[1px] w-7 bg-[#702D35]/35" />
              <span>{currentStage.eyebrow}</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-4xl xl:text-[3.35rem] leading-[1.04] text-[#292123] overflow-hidden pb-1">
              <span className="stage-title-inner block">{currentStage.title}</span>
            </h2>

            <p className="stage-fade-up font-[family-name:var(--font-editorial)] italic text-xl xl:text-2xl leading-snug text-[#702D35] border-l-2 border-[#D4AF7A] pl-4">
              “{currentStage.quote}”
            </p>

            <p className="stage-fade-up text-sm xl:text-base leading-relaxed text-[#292123]/78 max-w-xl">
              {currentStage.description}
            </p>

            {/* Structured 2-Column Clinical Highlights */}
            <div className="stage-fade-up grid grid-cols-2 gap-5 pt-4 border-t border-[#702D35]/12 max-w-xl">
              {currentStage.highlights.map((h) => (
                <div key={h.label} className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#702D35]">
                    {h.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[#292123]/70">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar: Action Link & Scroll Cue */}
          <div className="flex items-center justify-between gap-4 border-t border-[#702D35]/12 pt-4">
            <Link
              to={`/services?category=${currentStage.serviceCategory}`}
              className="rose-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
            >
              <span>Explore Related Treatments</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#292123]/45">
              Stage {currentStage.step} of 0{STORY_STAGES.length} · Scroll
            </span>
          </div>

          {/* Minimal Vertical 5-Stage Scroll Progress Indicator */}
          <div
            aria-label="Storytelling scroll progress"
            className="absolute right-7 xl:right-9 top-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <div className="relative h-44 w-[1.5px] bg-[#702D35]/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top bg-[#702D35]"
                style={{ transform: prefersReduced ? 'scaleY(1)' : 'scaleY(0)' }}
              />
            </div>

            <div className="absolute inset-y-0 flex flex-col justify-between items-center">
              {STORY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage
                const isPast = idx < activeStage
                return (
                  <span
                    key={stage.id}
                    title={stage.title}
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-2.5 w-2.5 bg-[#702D35] ring-4 ring-[#702D35]/15'
                        : isPast
                          ? 'h-2 w-2 bg-[#702D35]'
                          : 'h-1.5 w-1.5 bg-[#702D35]/30'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE & TABLET: Scroll-Driven Stacked Card Deck */}
      <section
        ref={mobileRootRef}
        aria-label="Skincare Storytelling"
        className={`lg:hidden bg-gradient-to-b from-[#F7C1C1]/25 via-[#FCF5F2] to-[#FCF5F2] border-t border-[#702D35]/12 ${
          prefersReduced
            ? 'py-10 px-4 sm:px-6 space-y-6'
            : 'h-[100dvh] flex flex-col justify-between pt-[72px] pb-20 px-4 sm:px-6 overflow-hidden'
        }`}
      >
        {/* Stacked Deck Stage */}
        <div
          className={
            prefersReduced
              ? 'space-y-6'
              : 'relative flex-1 min-h-0 w-full max-w-md mx-auto my-2'
          }
        >
          {STORY_STAGES.map((stage, idx) => (
            <article
              key={stage.id}
              ref={(el) => {
                mobileCardRefs.current[idx] = el
              }}
              className={`${
                prefersReduced
                  ? 'relative'
                  : 'absolute inset-0'
              } flex flex-col overflow-hidden rounded-3xl border border-[#702D35]/15 bg-[#FCF5F2] shadow-[0_18px_40px_-16px_rgba(69,26,35,0.22)] will-change-transform`}
            >
              {/* Top Stage Image + Annotation Markers */}
              <div className="relative h-[36%] min-h-[165px] max-h-[250px] w-full shrink-0 overflow-hidden bg-[#451A23]">
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#451A23]/45 via-transparent to-transparent"
                />
                {stage.annotations.map((pt) => (
                  <div
                    key={pt.label}
                    aria-hidden="true"
                    className="absolute flex items-center gap-1.5"
                    style={{ top: pt.top, left: pt.left }}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FCF5F2] ring-2 ring-[#702D35]" />
                    <span className="rounded-full border border-[#FCF5F2]/40 bg-[#451A23]/75 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-[#FCF5F2]">
                      {pt.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Card Content */}
              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 bg-gradient-to-b from-[#FCF5F2] to-white overflow-y-auto">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                    <span className="font-[family-name:var(--font-editorial)] italic text-sm">
                      {stage.step}
                    </span>
                    <span className="h-[1px] w-5 bg-[#702D35]/35" />
                    <span>{stage.eyebrow}</span>
                  </div>

                  <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl leading-tight text-[#292123]">
                    {stage.title}
                  </h2>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#292123]/78">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 grid grid-cols-2 gap-3 border-t border-[#702D35]/12">
                  {stage.highlights.map((h) => (
                    <div key={h.label}>
                      <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#702D35]">
                        {h.label}
                      </p>
                      <p className="text-[10px] sm:text-[11px] leading-snug text-[#292123]/65">
                        {h.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Burgundy Progress Indicator */}
        {!prefersReduced && (
          <div className="w-full max-w-md mx-auto pt-2 flex items-center justify-between gap-4">
            <span className="font-[family-name:var(--font-editorial)] italic text-sm text-[#702D35] shrink-0">
              0{mobileActiveStage + 1}{' '}
              <span className="not-italic text-[10px] text-[#292123]/45">
                / 0{STORY_STAGES.length}
              </span>
            </span>

            <div className="relative flex-1 h-[2px] bg-[#702D35]/15 rounded-full overflow-hidden">
              <div
                ref={mobileProgressRef}
                className="h-full w-full origin-left bg-[#702D35]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {STORY_STAGES.map((st, idx) => (
                <span
                  key={st.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === mobileActiveStage
                      ? 'w-4 bg-[#702D35]'
                      : 'w-1.5 bg-[#702D35]/25'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  )
}

