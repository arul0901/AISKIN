import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  FileText,
  HeartHandshake,
  MessageCircle,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { PATIENT_JOURNEY_STEPS } from '../../data/clinicInfo'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const EDITORIAL_QUOTES = [
  '“Every skin concern deserves to be heard.”',
  '“The right approach begins with understanding your skin.”',
  '“A treatment plan shaped around your individual needs.”',
  '“Thoughtful care at every step of your treatment.”',
  '“Your skin-care journey continues beyond treatment.”',
] as const

interface StageHighlight {
  icon: LucideIcon
  label: string
}

const STAGE_HIGHLIGHTS: StageHighlight[][] = [
  [
    { icon: MessageCircle, label: 'Understand Your Concerns' },
    { icon: Sparkles, label: 'Discuss Treatment Goals' },
    { icon: ClipboardList, label: 'Initial Consultation' },
  ],
  [
    { icon: Stethoscope, label: 'Skin Condition Assessment' },
    { icon: ShieldCheck, label: 'Concern Identification' },
    { icon: HeartHandshake, label: 'Treatment Suitability' },
  ],
  [
    { icon: FileText, label: 'Tailored Treatment Options' },
    { icon: ShieldCheck, label: 'Clear Treatment Guidance' },
    { icon: Sparkles, label: 'Personalised Care Plan' },
  ],
  [
    { icon: Stethoscope, label: 'Professional Treatment Delivery' },
    { icon: HeartHandshake, label: 'Patient Comfort' },
    { icon: ShieldCheck, label: 'Clinical Care Standards' },
  ],
  [
    { icon: CalendarCheck, label: 'Personalised Aftercare' },
    { icon: FileText, label: 'Progress Review' },
    { icon: Sparkles, label: 'Ongoing Skin-Care Guidance' },
  ],
]

const SHORT_STEP_LABELS = [
  'Consult',
  'Assess',
  'Plan',
  'Care',
  'Follow-up',
] as const

export function PatientJourneySection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)
  const touchStartXRef = useRef<number | null>(null)

  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isAutoSliding, setIsAutoSliding] = useState(true)

  const { prefersReduced } = useReducedMotionPref()

  const totalSlides = PATIENT_JOURNEY_STEPS.length
  const currentStep = PATIENT_JOURNEY_STEPS[activeSlide]
  const currentQuote = EDITORIAL_QUOTES[activeSlide]
  const currentHighlights = STAGE_HIGHLIGHTS[activeSlide]

  useEffect(() => {
    if (prefersReduced || !isAutoSliding) return
    const timer = setInterval(() => {
      setDirection(1)
      setActiveSlide((prev) => (prev + 1) % totalSlides)
    }, 5600)
    return () => clearInterval(timer)
  }, [prefersReduced, isAutoSliding, totalSlides])

  useEffect(() => {
    const progressRatio = activeSlide / (totalSlides - 1)

    if (progressLineRef.current) {
      if (prefersReduced) {
        progressLineRef.current.style.transform = `scaleX(${progressRatio})`
      } else {
        gsap.to(progressLineRef.current, {
          scaleX: progressRatio,
          duration: 0.55,
          ease: 'power3.out',
        })
      }
    }

    if (prefersReduced || !contentRef.current) return

    const ctx = gsap.context(() => {
      const quoteInner = contentRef.current?.querySelector('.journey-quote-inner')
      const staggerItems = contentRef.current?.querySelectorAll('.journey-stagger')

      if (quoteInner) {
        gsap.fromTo(
          quoteInner,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform' }
        )
      }

      if (staggerItems && staggerItems.length > 0) {
        gsap.fromTo(
          staggerItems,
          { y: 14, x: direction * 10, opacity: 0 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }
    }, contentRef)

    return () => ctx.revert()
  }, [activeSlide, direction, prefersReduced, totalSlides])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }

  const selectStage = (idx: number) => {
    if (idx === activeSlide) return
    setIsAutoSliding(false)
    setDirection(idx > activeSlide ? 1 : -1)
    setActiveSlide(idx)
  }

  const goPrev = () => {
    setIsAutoSliding(false)
    setDirection(-1)
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const goNext = () => {
    setIsAutoSliding(false)
    setDirection(1)
    setActiveSlide((prev) => (prev + 1) % totalSlides)
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 42) return
    if (deltaX < 0) goNext()
    else goPrev()
  }

  return (
    <section className="bg-white py-14 md:py-18 border-t border-[#702D35]/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
              The AISkin Experience
            </p>
            <MaskedHeading
              lines={['Your Personalised Skin Treatment', 'Journey at AISKIN, Old Washermanpet']}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.04] text-[#292123]"
            />
          </div>
          <Link
            to="/contact"
            className="rose-underline self-start md:self-end inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]"
          >
            <span>Begin Your Consultation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 65% Patient Journey Card (Left) / 35% 9:16 Reel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-7 lg:gap-10 items-stretch">
          {/* Left: Patient Journey Editorial Card */}
          <div
            onMouseEnter={() => setIsAutoSliding(false)}
            onMouseLeave={() => setIsAutoSliding(true)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex order-2 lg:order-1"
          >
            <div className="w-full rounded-2xl border border-[#702D35]/18 bg-gradient-to-br from-white via-[#FCF5F2] to-[#F7C1C1]/20 p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-5 shadow-sm">
              {/* Top: Interactive 5-Step Progress Timeline */}
              <div className="space-y-3 pb-4 border-b border-[#702D35]/12">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                  <span>Patient Journey</span>
                  <Quote
                    className="h-4 w-4 text-[#C88D94]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="relative pt-1">
                  {/* Connecting Track & Animated Progress Fill */}
                  <div
                    aria-hidden="true"
                    className="absolute top-[22px] left-[10%] right-[10%] h-[1.5px] z-0 bg-[#702D35]/15"
                  >
                    <div
                      ref={progressLineRef}
                      className="h-full w-full origin-left bg-[#702D35]"
                      style={{ transform: 'scaleX(0)' }}
                    />
                  </div>

                  {/* 5 Clickable Stage Nodes */}
                  <div className="relative z-10 grid grid-cols-5 gap-1">
                    {PATIENT_JOURNEY_STEPS.map((step, idx) => {
                      const isCompleted = idx < activeSlide
                      const isActive = idx === activeSlide
                      return (
                        <button
                          key={step.step}
                          type="button"
                          onClick={() => selectStage(idx)}
                          aria-label={`Step ${step.step}: ${step.title}`}
                          aria-current={isActive ? 'step' : undefined}
                          className="group flex flex-col items-center gap-2 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702D35] rounded-lg py-0.5"
                        >
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-medium transition-all duration-300 ${
                              isActive
                                ? 'border-[#702D35] bg-[#702D35] text-[#FCF5F2] scale-110 shadow-xs'
                                : isCompleted
                                  ? 'border-[#702D35] bg-[#F4E6E7] text-[#702D35]'
                                  : 'border-[#702D35]/25 bg-white text-[#292123]/55 group-hover:border-[#702D35]/60 group-hover:text-[#702D35]'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                            ) : (
                              step.step
                            )}
                          </span>

                          <span
                            className={`hidden sm:block text-[10px] uppercase tracking-[0.14em] transition-colors ${
                              isActive
                                ? 'text-[#702D35] font-semibold'
                                : isCompleted
                                  ? 'text-[#702D35]/80'
                                  : 'text-[#292123]/45 group-hover:text-[#702D35]/75'
                            }`}
                          >
                            {SHORT_STEP_LABELS[idx]}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Middle: Masked Quotation, Stage Heading, Description & Highlights */}
              <div ref={contentRef} className="space-y-4">
                <div className="overflow-hidden">
                  <p className="journey-quote-inner font-[family-name:var(--font-editorial)] italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.22] text-[#702D35]">
                    {currentQuote}
                  </p>
                </div>

                <div className="journey-stagger h-[1px] w-12 bg-[#D4AF7A]" />

                <div className="journey-stagger space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#702D35]/75">
                      Stage {currentStep.step}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#292123]">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#292123]/78 max-w-2xl">
                    {currentStep.description}
                  </p>
                </div>

                <div className="journey-stagger pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {currentHighlights.map((highlight) => {
                    const HighlightIcon = highlight.icon
                    return (
                      <div
                        key={highlight.label}
                        className="flex items-center gap-2.5 rounded-xl border border-[#702D35]/12 bg-white/75 px-3.5 py-2.5"
                      >
                        <HighlightIcon
                          className="h-3.5 w-3.5 shrink-0 text-[#702D35]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#292123]/80">
                          {highlight.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Bottom: Step Counter & Circular Brand Controls */}
              <div className="pt-4 border-t border-[#702D35]/12 flex items-center justify-between gap-4">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#702D35]">
                  Step {currentStep.step}{' '}
                  <span className="text-[#292123]/45 font-normal">
                    of 0{totalSlides}
                  </span>
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous journey stage"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#702D35]/30 bg-white text-[#702D35] transition-all duration-300 hover:bg-[#702D35] hover:border-[#702D35] hover:text-[#FCF5F2] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next journey stage"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#702D35] border border-[#702D35] text-[#FCF5F2] transition-all duration-300 hover:bg-[#451A23] hover:border-[#451A23] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 9:16 Instagram Reel Video Card */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[310px] aspect-[9/16] overflow-hidden rounded-2xl border border-[#D4AF7A]/60 bg-[#451A23] shadow-sm">
              <video
                ref={videoRef}
                src="/clinic/aiskin-tour.mp4"
                poster="/clinic/aiskin-collage.jpg"
                autoPlay={!prefersReduced}
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#451A23]/90 via-[#451A23]/15 to-[#451A23]/30"
              />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[#FCF5F2]">
                <span className="rounded-full border border-[#F7C1C1]/40 bg-[#451A23]/75 px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F7C1C1]">
                  Inside AISkin
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[#FCF5F2]">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl leading-tight">
                    Warmth &amp; Clinical Care
                  </p>
                  <p className="text-xs text-[#FCF5F2]/80 mt-0.5">
                    7 Years of Aesthetic Experience
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/50 bg-[#451A23]/80 text-[#F7C1C1] hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/50 bg-[#451A23]/80 text-[#F7C1C1] hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
