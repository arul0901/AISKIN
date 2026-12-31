import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
  X,
} from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { InstagramIcon } from '../ui/InstagramIcon'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface GalleryPanel {
  id: string
  category: string
  title: string
  caption: string
  image: string
  alt: string
  objectPosition: string
}

const GALLERY_PANELS: GalleryPanel[] = [
  {
    id: 'calm-welcoming-atmosphere',
    category: '01 · Sanctuary Pillar',
    title: 'Calm & Welcoming Atmosphere',
    caption: 'A relaxing environment designed to make every visit comfortable.',
    image: '/clinic/reception-lounge.jpg',
    alt: 'AISkin calm and welcoming reception lounge',
    objectPosition: '58% 45%',
  },
  {
    id: 'clean-hygienic-spaces',
    category: '02 · Sanctuary Pillar',
    title: 'Clean & Hygienic Spaces',
    caption: 'Attention to cleanliness and hygiene throughout the clinic.',
    image: '/clinic/reception-vertical.jpg',
    alt: 'Clean and hygienic clinical interior at AISkin',
    objectPosition: '50% 45%',
  },
  {
    id: 'comfortable-treatment-rooms',
    category: '03 · Sanctuary Pillar',
    title: 'Comfortable Treatment Rooms',
    caption:
      'Thoughtfully arranged spaces for a more comfortable treatment experience.',
    image: '/clinic/consultation-suite.jpg',
    alt: 'Comfortable private consultation and treatment room at AISkin',
    objectPosition: '55% 45%',
  },
  {
    id: 'privacy-personal-attention',
    category: '04 · Sanctuary Pillar',
    title: 'Privacy & Personal Attention',
    caption:
      'A welcoming setting that respects patient privacy and individual needs.',
    image: '/clinic/clinic-entrance.jpg',
    alt: 'Private clinic entrance and personalised care at AISkin',
    objectPosition: '48% 42%',
  },
  {
    id: 'warm-attentive-hospitality',
    category: '05 · Sanctuary Pillar',
    title: 'Warm & Attentive Hospitality',
    caption: 'Friendly assistance and thoughtful support throughout your visit.',
    image: '/clinic/reception-orchids.jpg',
    alt: 'Warm hospitality and serene floral details at AISkin',
    objectPosition: '36% 52%',
  },
]

export function InstagramGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileIndex, setMobileIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const desktopGridRef = useRef<HTMLDivElement>(null)
  const mobileTrackRef = useRef<HTMLDivElement>(null)
  const activeTextRef = useRef<HTMLDivElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)
  const lightboxTouchXRef = useRef<number | null>(null)

  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  const total = GALLERY_PANELS.length

  // Preload adjacent gallery images
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % total
    const img = new Image()
    img.src = GALLERY_PANELS[nextIdx].image
  }, [activeIndex, total])

  // Sequential clip-path reveal on viewport entry
  useEffect(() => {
    if (prefersReduced || !desktopGridRef.current) return

    const ctx = gsap.context(() => {
      const panels = desktopGridRef.current?.querySelectorAll('.gallery-panel')
      if (!panels || panels.length === 0) return

      gsap.fromTo(
        panels,
        { clipPath: 'inset(100% 0% 0% 0% round 16px)', opacity: 0.3 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: desktopGridRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, desktopGridRef)

    return () => ctx.revert()
  }, [prefersReduced])

  // Masked heading & staggered caption reveal when active panel changes
  useEffect(() => {
    if (prefersReduced || !activeTextRef.current) return

    const ctx = gsap.context(() => {
      const title = activeTextRef.current?.querySelector('.panel-title-inner')
      const items = activeTextRef.current?.querySelectorAll('.panel-fade-up')

      if (title) {
        gsap.fromTo(
          title,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }

      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.07,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }
    }, activeTextRef)

    return () => ctx.revert()
  }, [activeIndex, prefersReduced])

  // Lightbox keyboard, body scroll lock & focus restoration
  useEffect(() => {
    if (lightboxIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      lastTriggerRef.current?.focus()
    }
  }, [lightboxIndex, total])

  const openLightbox = (idx: number, triggerEl?: HTMLElement | null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl
    setLightboxIndex(idx)
  }

  // Restrained pointer parallax on active panel image
  const handlePanelMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    isActive: boolean
  ) => {
    if (!allowHeavyMotion || !isActive) return
    const img = e.currentTarget.querySelector('.panel-img')
    if (!img) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(img, {
      x: -nx * 12,
      y: -ny * 10,
      duration: 0.7,
      ease: 'power2.out',
    })
  }

  const handlePanelMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowHeavyMotion) return
    const img = e.currentTarget.querySelector('.panel-img')
    if (!img) return
    gsap.to(img, { x: 0, y: 0, duration: 0.7, ease: 'power2.out' })
  }

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current
    if (!el) return
    const cardW = el.firstElementChild?.clientWidth ?? 290
    const idx = Math.round(el.scrollLeft / (cardW + 16))
    setMobileIndex(Math.max(0, Math.min(total - 1, idx)))
  }

  const activeLightbox =
    lightboxIndex !== null ? GALLERY_PANELS[lightboxIndex] : null

  return (
    <section className="bg-white py-16 md:py-24 border-t border-[#702D35]/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
              Clinic Sanctuary · {CLINIC_INFO.instagramHandle}
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] text-[#292123]">
              A Welcoming &amp; Comfortable Environment for{' '}
              <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                Your Skin Care Journey
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#292123]/75 font-light max-w-2xl">
              Experience a calm, clean and welcoming environment at AISKIN, thoughtfully
              designed around your comfort, privacy and personalised skin care needs.
            </p>
          </div>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start md:self-end inline-flex items-center gap-2.5 rounded-full border border-[#702D35]/30 bg-[#FCF5F2] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#702D35] transition-colors duration-300 hover:bg-[#702D35] hover:text-[#FCF5F2]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Follow {CLINIC_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>


        {/* DESKTOP: Interactive Expanding Horizontal Panels (46% Active) */}
        <div
          ref={desktopGridRef}
          className="hidden lg:flex h-[510px] xl:h-[550px] w-full gap-3"
        >
          {GALLERY_PANELS.map((panel, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={panel.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={`${panel.title} — ${panel.category}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={(e) => {
                  if (isActive) {
                    openLightbox(idx, e.currentTarget)
                  } else {
                    setActiveIndex(idx)
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    if (isActive) {
                      openLightbox(idx, e.currentTarget)
                    } else {
                      setActiveIndex(idx)
                    }
                  }
                }}
                onMouseMove={(e) => handlePanelMouseMove(e, isActive)}
                onMouseLeave={handlePanelMouseLeave}
                style={{
                  flex: isActive ? '0 0 42%' : '1 1 0%',
                }}
                className="gallery-panel group relative h-full overflow-hidden rounded-2xl bg-[#451A23] transition-[flex-basis,flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#702D35]"
              >
                <img
                  src={panel.image}
                  alt={panel.alt}
                  loading="lazy"
                  style={{ objectPosition: panel.objectPosition }}
                  className={`panel-img h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${
                    isActive ? 'scale-[1.03]' : 'scale-[1.08] group-hover:scale-[1.04]'
                  }`}
                />

                {/* Subtle Burgundy-to-Transparent Readability Gradient */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#2F1016]/88 via-[#451A23]/20 to-transparent opacity-100'
                      : 'bg-gradient-to-t from-[#2F1016]/75 via-transparent to-transparent opacity-80'
                  }`}
                />

                {/* ACTIVE PANEL OVERLAY */}
                {isActive ? (
                  <div
                    ref={activeTextRef}
                    className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4 text-[#FCF5F2]"
                  >
                    <div className="max-w-md space-y-2">
                      <p className="panel-fade-up text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                        {panel.category}
                      </p>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl xl:text-3xl leading-tight overflow-hidden pb-0.5">
                        <span className="panel-title-inner block">
                          {panel.title}
                        </span>
                      </h3>
                      <p className="panel-fade-up text-xs xl:text-sm leading-relaxed text-[#FCF5F2]/82 font-light">
                        {panel.caption}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        openLightbox(idx, e.currentTarget)
                      }}
                      aria-label={`Open ${panel.title} in full-screen viewer`}
                      className="panel-fade-up flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7C1C1]/55 bg-[#451A23]/70 text-[#FCF5F2] transition-all duration-300 hover:bg-[#F7C1C1] hover:border-[#F7C1C1] hover:text-[#292123] cursor-pointer"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                    </button>
                  </div>
                ) : (
                  /* INACTIVE PANEL: Minimal Compact Code + Title + Expand Cue */
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2 text-[#FCF5F2]">
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]/80 mb-0.5">
                        0{idx + 1}
                      </span>
                      <p className="font-[family-name:var(--font-display)] text-sm xl:text-base truncate opacity-95">
                        {panel.title}
                      </p>
                    </div>
                    <Plus
                      className="h-4 w-4 shrink-0 text-[#F7C1C1]/85 transition-transform duration-300 group-hover:rotate-90 mb-0.5"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* MOBILE & TABLET: Swipeable Filmstrip */}
        <div className="lg:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-4"
          >
            {GALLERY_PANELS.map((panel, idx) => {
              const isActive = idx === mobileIndex
              return (
                <article
                  key={panel.id}
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  className="snap-center shrink-0 w-[80vw] max-w-[330px] overflow-hidden rounded-2xl bg-[#451A23] relative aspect-[3/4] cursor-pointer"
                >
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    loading="lazy"
                    style={{ objectPosition: panel.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#2F1016]/90 via-[#451A23]/20 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-[#FCF5F2]">
                    <div className="space-y-1">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                        {panel.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-xl leading-snug">
                        {panel.title}
                      </h3>
                      {isActive && (
                        <p className="text-xs leading-relaxed text-[#FCF5F2]/80 line-clamp-2">
                          {panel.caption}
                        </p>
                      )}
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7C1C1]/50 bg-[#451A23]/75 text-[#F7C1C1]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Minimal Mobile Progress Indicator */}
          <div className="mt-2 flex items-center justify-between gap-4">
            <span className="font-[family-name:var(--font-editorial)] italic text-sm text-[#702D35]">
              0{mobileIndex + 1}{' '}
              <span className="not-italic text-[10px] text-[#292123]/45">
                / 0{total}
              </span>
            </span>

            <div className="flex items-center gap-1.5">
              {GALLERY_PANELS.map((panel, idx) => (
                <span
                  key={panel.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === mobileIndex
                      ? 'w-6 bg-[#702D35]'
                      : 'w-2 bg-[#702D35]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Full-Screen Media Lightbox */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            lightboxTouchXRef.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            if (lightboxTouchXRef.current === null) return
            const dx = e.changedTouches[0].clientX - lightboxTouchXRef.current
            lightboxTouchXRef.current = null
            if (Math.abs(dx) < 42) return
            if (dx < 0) {
              setLightboxIndex((lightboxIndex + 1) % total)
            } else {
              setLightboxIndex((lightboxIndex - 1 + total) % total)
            }
          }}
          className="fixed inset-0 z-50 bg-[#292123]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl space-y-4"
          >
            <div className="flex items-center justify-between gap-4 text-[#FCF5F2]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                  {activeLightbox.category}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl">
                  {activeLightbox.title}
                </h3>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setLightboxIndex(null)}
                aria-label="Close media viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/45 text-[#FCF5F2] transition-colors hover:bg-[#F7C1C1] hover:text-[#292123] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#451A23] max-h-[72vh] flex items-center justify-center">
              <img
                src={activeLightbox.image}
                alt={activeLightbox.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 text-xs text-[#FCF5F2]/82">
              <p className="max-w-xl">{activeLightbox.caption}</p>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + total) % total)
                  }
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/35 text-[#FCF5F2] transition-colors hover:bg-[#F7C1C1] hover:text-[#292123] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/35 text-[#FCF5F2] transition-colors hover:bg-[#F7C1C1] hover:text-[#292123] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
