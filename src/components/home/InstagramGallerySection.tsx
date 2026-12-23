import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from '../ui/InstagramIcon'
import { MaskedHeading } from '../ui/MaskedHeading'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { CLINIC_IMAGERY } from '../../data/treatments'

const GALLERY_POSTS = [
  {
    id: 'ig-1',
    title: 'Barrier-First Facial Care',
    tag: 'Skin Rejuvenation',
    image: CLINIC_IMAGERY.facialGlow,
    alt: 'Restorative clinical facial care at AISkin',
    aspect: 'lg:aspect-[3/4]',
    offset: 'lg:mt-0',
  },
  {
    id: 'ig-2',
    title: 'Natural Texture & Radiance',
    tag: 'Editorial Portrait',
    image: CLINIC_IMAGERY.skinTexture,
    alt: 'Natural skin texture and hydration glow',
    aspect: 'lg:aspect-[4/5]',
    offset: 'lg:mt-10',
  },
  {
    id: 'ig-3',
    title: 'Calm Clinical Sanctuary',
    tag: 'Inside AISkin',
    image: CLINIC_IMAGERY.clinicInterior,
    alt: 'AISkin private treatment suite',
    aspect: 'lg:aspect-[3/4]',
    offset: 'lg:mt-2',
  },
  {
    id: 'ig-4',
    title: 'Individualized Consultations',
    tag: '7 Years of Care',
    image: CLINIC_IMAGERY.clinicConsultation,
    alt: 'One-on-one aesthetic consultation at AISkin',
    aspect: 'lg:aspect-[4/5]',
    offset: 'lg:mt-12',
  },
] as const

export function InstagramGallerySection() {

  return (
    <section className="bg-white py-20 md:py-28 border-t border-[#702D35]/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
              Visual Journal · {CLINIC_INFO.instagramHandle}
            </p>
            <MaskedHeading
              lines={['Moments Inside', 'the Sanctuary.']}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#292123]"
            />
          </div>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-end inline-flex items-center gap-2.5 rounded-full border border-[#702D35]/30 bg-[#FCF5F2] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#702D35] transition-colors hover:bg-[#702D35] hover:text-[#FCF5F2]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Follow {CLINIC_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Horizontal Snap-Scroll Filmstrip / Desktop Staggered Editorial Grid */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-7 lg:items-start">
          {GALLERY_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              
              
              
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group snap-center shrink-0 w-[74vw] max-w-[290px] lg:w-auto lg:max-w-none block ${post.offset}`}
            >
              <div className="p-2 border border-[#D4AF7A]/45 bg-[#FCF5F2] transition-colors duration-300 group-hover:border-[#702D35]/50">
                <div
                  className={`relative aspect-[3/4] ${post.aspect} w-full overflow-hidden bg-[#451A23]`}
                >
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#451A23]/75 via-transparent to-transparent opacity-80 lg:opacity-60 lg:group-hover:opacity-90 transition-opacity duration-300"
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-[#FCF5F2] flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#F7C1C1]">
                        {post.tag}
                      </span>
                      <p className="mt-0.5 font-[family-name:var(--font-display)] text-lg leading-snug">
                        {post.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F7C1C1] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}



