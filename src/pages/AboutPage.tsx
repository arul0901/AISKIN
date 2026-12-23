import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Pause,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react'
import { SEOHead } from '../components/ui/SEOHead'
import { MaskedHeading } from '../components/ui/MaskedHeading'
import { MagneticButton } from '../components/ui/MagneticButton'
import { MEDICAL_TEAM_PROFILES } from '../data/clinicInfo'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface GalleryMedia {
  id: string
  src: string
  title: string
  caption: string
  category: string
}

const CLINIC_GALLERY: GalleryMedia[] = [
  {
    id: 'reception',
    src: '/clinic/reception-lounge.jpg',
    title: 'Reception & Patient Lounge',
    caption: 'Warm hospitality and serene waiting area anchored by the AISkin emblem.',
    category: 'Sanctuary',
  },
  {
    id: 'quote-wall',
    src: '/clinic/sanctuary-quote.jpg',
    title: 'Consultation & Treatment Wing',
    caption: '“Beauty feels the same as you!” — bridging private consultation and clinical care.',
    category: 'Philosophy',
  },
  {
    id: 'suite',
    src: '/clinic/consultation-suite.jpg',
    title: 'Private Consultation Suite',
    caption: 'One-on-one assessment space for unhurried, transparent treatment planning.',
    category: 'Consultation',
  },
  {
    id: 'entrance',
    src: '/clinic/clinic-entrance.jpg',
    title: 'Welcome to AISkin Clinic',
    caption: 'Exterior welcome signage guiding patients into our aesthetic sanctuary.',
    category: 'Arrival',
  },
  {
    id: 'collage',
    src: '/clinic/aiskin-collage.jpg',
    title: 'AISkin Studio Highlights',
    caption: 'Curated glimpses of our reception, signage, and consultation desk.',
    category: 'Editorial',
  },
]

export default function AboutPage() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoPlaying, setVideoPlaying] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref()

  useEffect(() => {
    if (!allowHeavyMotion || !galleryRef.current) return
    const ctx = gsap.context(() => {
      const items = galleryRef.current?.querySelectorAll('.parallax-card')
      if (!items) return
      items.forEach((item, idx) => {
        gsap.to(item, {
          y: idx % 2 === 0 ? -14 : 14,
          ease: 'none',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, galleryRef)
    return () => ctx.revert()
  }, [allowHeavyMotion])

  const toggleVideo = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setVideoPlaying(true)
    } else {
      videoRef.current.pause()
      setVideoPlaying(false)
    }
  }

  const activeLightbox =
    lightboxIndex !== null ? CLINIC_GALLERY[lightboxIndex] : null

  return (
    <>
      <SEOHead
        title="About Us | AISkin – Aesthetics & Anti-Aging"
        description="Step inside AISkin’s clinic sanctuary. Learn about our 7 years of clinical aesthetic experience, personalized approach, and commitment to patient safety."
        canonicalPath="/about"
      />

      {/* Editorial Introduction Hero */}
      <section className="relative bg-gradient-to-br from-[#702D35] via-[#592129] to-[#451A23] text-[#FCF5F2] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1] mb-4">
                Our Story &amp; Sanctuary
              </p>
              <MaskedHeading
                as="h1"
                immediate
                lines={['Seven Years of', 'Thoughtful Aesthetics.']}
                className="text-4xl sm:text-6xl lg:text-7xl leading-[1.03] text-[#FCF5F2]"
              />
              <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#FCF5F2]/82 font-light">
                AISkin – Aesthetics &amp; Anti-Aging was founded on a quiet conviction:
                clinical excellence should feel deeply personal, transparent, and
                welcoming.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="arch-frame p-2 border border-[#D4AF7A]/55 bg-[#451A23]/40 w-full max-w-sm">
                <div className="arch-frame aspect-[3/4] w-full overflow-hidden">
                  <img
                    src="/clinic/reception-lounge.jpg"
                    alt="AISkin clinic reception and lounge"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typography-Driven Editorial Statement */}
      <section className="bg-[#FCF5F2] py-20 md:py-28 border-b border-[#702D35]/12">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35] mb-6">
            The AISkin Philosophy
          </p>
          <MaskedHeading
            font="editorial"
            lines={['Beauty is personal.', 'Care should be too.']}
            className="text-4xl sm:text-6xl lg:text-7xl italic leading-[1.08] text-[#702D35]"
          />
          <p className="mt-8 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-[#292123]/80">
            Every face, skin barrier, and hair journey carries its own history. Rather
            than prescribing standardized packages, we begin by listening—aligning
            evidence-informed aesthetic modalities with your comfort, timeline, and
            natural features.
          </p>
        </div>
      </section>

      {/* Split-Screen Pillars with Real Clinic Photography */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
                01 · Seven Years of Experience
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#292123]">
                Clinical Judgment Shaped by Time
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Over 7 years of dedicated practice in aesthetics and anti-aging, we have
                refined protocols that prioritize long-term skin and scalp health over
                fleeting trends.
              </p>

              <div className="pt-4 border-t border-[#702D35]/15 space-y-4">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                  Premium Care at Accessible Prices
                </h3>
                <p className="text-sm leading-relaxed text-[#292123]/75">
                  We believe attentive medical aesthetics should be approachable. Our
                  treatment plans are structured with clarity—never hidden fees—so
                  patients can make unhurried, informed decisions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-2.5 border border-[#D4AF7A]/55 bg-[#FCF5F2]">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src="/clinic/consultation-suite.jpg"
                    alt="Private consultation suite at AISkin"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="p-2.5 border border-[#D4AF7A]/55 bg-[#FCF5F2]">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src="/clinic/sanctuary-quote.jpg"
                    alt="AISkin consultation and treatment room corridor"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
                02 · Hospitality &amp; Safety Commitments
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#292123]">
                Warmth Anchored in Medical Ethics
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#292123]/80">
                From the moment you step into AISkin, you are welcomed into a calm,
                private space. Every injectable, laser, peel, and wellness procedure
                undergoes thorough medical screening, informed risk discussion, and
                structured follow-up.
              </p>
              <div className="flex items-start gap-3 rounded-xl bg-[#FCF5F2] border border-[#702D35]/15 p-4">
                <ShieldCheck className="h-5 w-5 text-[#702D35] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-[#292123]/75">
                  We never promise guaranteed outcomes. Instead, we commit to honest
                  assessment, clinical hygiene, and conservative care tailored to your
                  biology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Asymmetric Clinic Gallery + Video Sanctuary Tour */}
      <section className="bg-[#FCF5F2] py-20 md:py-28 border-t border-[#702D35]/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
                Inside AISkin
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#292123]">
                Designed for Calm &amp; Discretion
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#292123]/65 max-w-sm">
              Explore our clinic spaces and tap any photograph for a full-screen
              editorial view.
            </p>
          </div>

          {/* Desktop Asymmetric Editorial Bento + Video Tour */}
          <div
            ref={galleryRef}
            className="hidden md:grid md:grid-cols-12 gap-5 items-stretch"
          >
            {/* Left Tall Video Reel */}
            <div className="md:col-span-5 relative overflow-hidden rounded-2xl border border-[#D4AF7A]/60 bg-[#451A23] min-h-[520px] group">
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
                className="absolute inset-0 bg-gradient-to-t from-[#451A23]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FCF5F2]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    Clinic Tour
                  </span>
                  <p className="font-[family-name:var(--font-display)] text-2xl mt-0.5">
                    A Walk Through AISkin
                  </p>
                </div>
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? 'Pause clinic video' : 'Play clinic video'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7C1C1]/50 bg-[#451A23]/70 text-[#F7C1C1] backdrop-blur-xs hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                >
                  {videoPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Right Asymmetric Photo Bento */}
            <div className="md:col-span-7 grid grid-cols-12 gap-5">
              {CLINIC_GALLERY.slice(0, 4).map((item, idx) => {
                const spanClass =
                  idx === 0 || idx === 3 ? 'col-span-7' : 'col-span-5'
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`parallax-card group relative ${spanClass} h-[250px] overflow-hidden rounded-2xl border border-[#702D35]/15 bg-[#451A23] text-left cursor-pointer`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#451A23]/80 via-[#451A23]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FCF5F2]">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#F7C1C1]">
                          {item.category}
                        </span>
                        <p className="font-[family-name:var(--font-display)] text-lg leading-tight">
                          {item.title}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-[#FCF5F2] backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mobile Swipeable Gallery + Video Card */}
          <div className="md:hidden space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF7A]/60 bg-[#451A23] aspect-[4/5]">
              <video
                src="/clinic/aiskin-tour.mp4"
                poster="/clinic/aiskin-collage.jpg"
                autoPlay={!prefersReduced}
                loop
                muted
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-2">
              {CLINIC_GALLERY.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="snap-center shrink-0 w-[76vw] max-w-[300px] text-left group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#702D35]/15 bg-[#451A23]">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#451A23]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-[#FCF5F2]">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#F7C1C1]">
                        {item.category}
                      </span>
                      <p className="font-[family-name:var(--font-display)] text-lg">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Medical Team Profiles with Real Clinician Portrait */}
      <section className="bg-white py-20 md:py-28 border-t border-[#702D35]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
              Clinical Team
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#292123]">
              Multidisciplinary Aesthetic Care
            </h2>
            <p className="mt-3 text-sm text-[#292123]/70">
              Individual practitioner names and medical registration numbers are
              displayed only once verified by the clinic.
            </p>
          </div>

          {/* Featured Lead Clinician Card with Real Portrait */}
          <div className="mb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-[#D4AF7A]/55 bg-[#FCF5F2] p-6 sm:p-8">
            <div className="lg:col-span-4">
              <div className="arch-frame-soft overflow-hidden aspect-[4/5] max-w-xs mx-auto border border-[#702D35]/15 bg-white">
                <img
                  src="/clinic/doctor.jpeg"
                  alt="AISkin Lead Aesthetic Physician"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                {MEDICAL_TEAM_PROFILES[0].role}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#292123]">
                {MEDICAL_TEAM_PROFILES[0].name}
              </h3>
              <p className="text-xs text-[#702D35]/85 italic">
                {MEDICAL_TEAM_PROFILES[0].credentials}
              </p>
              <p className="text-sm leading-relaxed text-[#292123]/80 max-w-2xl">
                {MEDICAL_TEAM_PROFILES[0].bio}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {MEDICAL_TEAM_PROFILES[0].focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white border border-[#702D35]/15 px-3.5 py-1 text-xs text-[#702D35]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MEDICAL_TEAM_PROFILES.slice(1).map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-[#702D35]/15 bg-[#FCF5F2] p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#702D35]">
                    {member.role}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#702D35]/80 italic">
                    {member.credentials}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#292123]/75 pt-2">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#702D35]/12">
                  {member.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-white border border-[#702D35]/15 px-3 py-1 text-[11px] text-[#702D35]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="bg-[#702D35] text-[#FCF5F2] py-20 text-center">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 space-y-6">
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#F7C1C1]">
            Experience Personalized Care
          </h2>
          <p className="text-sm sm:text-base text-[#FCF5F2]/80 font-light">
            Meet with our clinical team to explore treatments tailored to your goals.
          </p>
          <MagneticButton to="/contact" variant="secondary">
            <span>Book a Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      {/* Editorial Gallery Lightbox */}
      <AnimatePresence>
        {activeLightbox && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#292123]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl space-y-4"
            >
              <div className="flex items-center justify-between text-[#FCF5F2]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                    {activeLightbox.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl">
                    {activeLightbox.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery lightbox"
                  className="rounded-full border border-[#F7C1C1]/40 p-2.5 text-[#FCF5F2] hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#F7C1C1]/25 bg-[#451A23] max-h-[70vh]">
                <img
                  src={activeLightbox.src}
                  alt={activeLightbox.title}
                  className="w-full h-full max-h-[70vh] object-contain mx-auto"
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-xs text-[#FCF5F2]/80">
                <p>{activeLightbox.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + CLINIC_GALLERY.length) %
                          CLINIC_GALLERY.length
                      )
                    }
                    aria-label="Previous photo"
                    className="rounded-full border border-[#F7C1C1]/35 p-2 hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % CLINIC_GALLERY.length)
                    }
                    aria-label="Next photo"
                    className="rounded-full border border-[#F7C1C1]/35 p-2 hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
