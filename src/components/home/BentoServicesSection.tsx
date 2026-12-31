import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { CLINIC_IMAGERY } from '../../data/treatments'

interface BentoItem {
  id: string
  title: string
  subtitle: string
  to: string
  image?: string
  imageAlt?: string
  isDirectoryCard?: boolean
}

interface BentoTab {
  id: 'aesthetics' | 'laser-wellness'
  tallLeft: BentoItem
  tallMiddle: BentoItem
  topRight: BentoItem
  midRight: BentoItem
  bottomLeft: BentoItem
  bottomMiddle: BentoItem
  bottomRight: BentoItem
}

const BENTO_TABS: BentoTab[] = [
  {
    id: 'aesthetics',
    
    tallLeft: {
      id: 'bento-prp-hair',
      title: '01 — PRP Hair Treatment',
      subtitle: 'A platelet-rich plasma treatment option for selected hair thinning and hair-loss concerns.',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.hairScalp,
      imageAlt: 'PRP hair restoration treatment at AISKIN',
    },
    tallMiddle: {
      id: 'bento-gfc-hair',
      title: '02 — GFC Hair Treatment',
      subtitle: 'A growth factor concentrate-based approach to personalised hair restoration care.',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.injectables,
      imageAlt: 'GFC hair restoration care',
    },
    topRight: {
      id: 'bento-laser-hair',
      title: '03 — Laser Hair Removal',
      subtitle: 'Laser-based treatment designed to reduce unwanted hair growth across selected body areas.',
      to: '/services?category=laser-hair-removal',
      image: CLINIC_IMAGERY.laserHair,
      imageAlt: 'Laser hair removal at AISKIN Old Washermanpet',
    },
    midRight: {
      id: 'bento-hair-microneedling',
      title: '04 — Hair Microneedling',
      subtitle: 'A scalp-focused procedure incorporated into selected hair treatment protocols.',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.laserCare,
      imageAlt: 'Scalp microneedling protocol',
    },
    bottomLeft: {
      id: 'bento-hair-meso',
      title: '05 — Hair Mesotherapy',
      subtitle: 'A scalp treatment involving selected formulations based on individual hair-care needs.',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.facialGlow,
      imageAlt: 'Hair mesotherapy scalp care',
    },
    bottomMiddle: {
      id: 'bento-exosome-hair',
      title: '06 — Exosome Hair Treatment',
      subtitle: 'An advanced hair treatment approach involving exosome-based formulations.',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.skinTexture,
      imageAlt: 'Exosome hair restoration treatment',
    },
    bottomRight: {
      id: 'bento-all-aesthetics',
      title: 'Explore all hair, laser & skin treatments at AISKIN',
      subtitle: 'View Full Directory',
      to: '/services',
      isDirectoryCard: true,
    },
  },
  {
    id: 'laser-wellness',
    tallLeft: {
      id: 'bento-hair',
      title: 'Hair & Scalp Restoration',
      subtitle: 'GFC · PRP · Peptide Therapy',
      to: '/services?category=hair-scalp',
      image: CLINIC_IMAGERY.hairScalp,
      imageAlt: 'Hair and scalp restoration care',
    },
    tallMiddle: {
      id: 'bento-lhr',
      title: 'Laser Hair Removal',
      subtitle: 'Interactive Body-Area Selector',
      to: '/services?category=laser-hair-removal',
      image: CLINIC_IMAGERY.laserHair,
      imageAlt: 'Personalized laser hair removal',
    },
    topRight: {
      id: 'bento-lasers',
      title: 'Advanced Laser Treatments',
      subtitle: 'Carbon Laser · Nd:YAG · Fractional CO2',
      to: '/services?category=advanced-laser',
      image: CLINIC_IMAGERY.laserCare,
      imageAlt: 'Advanced aesthetic laser treatments',
    },
    midRight: {
      id: 'bento-body',
      title: 'Body Contouring & HIFU',
      subtitle: 'HIFU · Double Chin · Weight Management',
      to: '/services?category=body-contouring',
      image: CLINIC_IMAGERY.bodyContouring,
      imageAlt: 'Body contouring and HIFU care',
    },
    bottomLeft: {
      id: 'bento-iv',
      title: 'IV & Wellness Therapies',
      subtitle: 'Glutathione IV · NAD+ Injection',
      to: '/services?category=iv-wellness',
      image: CLINIC_IMAGERY.ivWellness,
      imageAlt: 'IV and injectable wellness therapies',
    },
    bottomMiddle: {
      id: 'bento-clinic',
      title: 'Our Sanctuary & Story',
      subtitle: '7 Years of Personalized Care',
      to: '/about',
      image: CLINIC_IMAGERY.clinicInterior,
      imageAlt: 'AISkin clinic interior',
    },
    bottomRight: {
      id: 'bento-book',
      title: 'Book a private clinician-led consultation',
      subtitle: 'Schedule Visit',
      to: '/contact',
      isDirectoryCard: true,
    },
  },
]

function BentoTile({ item, className = '' }: { item: BentoItem; className?: string }) {
  if (item.isDirectoryCard) {
    return (
      <Link
        to={item.to}
        className={`group relative flex flex-col justify-between rounded-2xl border border-[#702D35]/20 bg-white p-6 transition-all duration-300 hover:border-[#702D35] hover:bg-[#FCF5F2] ${className}`}
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#702D35] mb-2">
            {item.subtitle}
          </p>
          <p className="font-[family-name:var(--font-display)] text-2xl leading-snug text-[#292123]">
            {item.title}
          </p>
        </div>

        <div className="flex justify-end pt-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7C1C1]/45 text-[#702D35] transition-all duration-300 group-hover:bg-[#702D35] group-hover:text-[#FCF5F2]">
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={item.to}
      className={`group relative overflow-hidden rounded-2xl border border-[#702D35]/15 bg-[#451A23] block ${className}`}
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.imageAlt ?? item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#451A23]/65 via-[#451A23]/15 to-[#451A23]/55 transition-opacity duration-300 group-hover:opacity-90"
      />

      {/* Top-Left Title */}
      <div className="absolute top-5 left-5 right-5 text-[#FCF5F2]">
        <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl leading-tight">
          {item.title}
        </h3>
        <p className="mt-1 text-[11px] text-[#F7C1C1]/90">{item.subtitle}</p>
      </div>

      {/* Bottom-Right Circular Arrow */}
      <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#FCF5F2] text-[#702D35] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F7C1C1] group-hover:text-[#292123]">
        <ChevronRight className="h-4 w-4" />
      </span>
    </Link>
  )
}

export function BentoServicesSection() {
  const activeTab = BENTO_TABS[0]

  return (
    <section className="bg-white pt-10 md:pt-12 pb-16 md:pb-20 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2.5">
            Hair &amp; Laser Specialities
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] text-[#292123]">
            Advanced Hair Treatments &amp;{' '}
            <span className="font-[family-name:var(--font-editorial)] italic text-[#702D35]">
              Laser Hair Removal in Old Washermanpet
            </span>
          </h2>
        </div>



        {/* Asymmetric Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {/* Top Asymmetric 12-Col Block */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4">
              <BentoTile
                item={activeTab.tallLeft}
                className="col-span-1 md:col-span-3 h-52 sm:h-64 md:h-[420px]"
              />
              <BentoTile
                item={activeTab.tallMiddle}
                className="col-span-1 md:col-span-3 h-52 sm:h-64 md:h-[420px]"
              />
              <div className="col-span-2 md:col-span-6 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-3 sm:gap-4 h-auto md:h-[420px]">
                <BentoTile item={activeTab.topRight} className="h-44 sm:h-52 md:h-full" />
                <BentoTile item={activeTab.midRight} className="h-44 sm:h-52 md:h-full" />
              </div>
            </div>

            {/* Bottom 3-Column Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <BentoTile item={activeTab.bottomLeft} className="h-44 sm:h-52 md:h-56" />
              <BentoTile item={activeTab.bottomMiddle} className="h-44 sm:h-52 md:h-56" />
              <BentoTile item={activeTab.bottomRight} className="col-span-2 md:col-span-1 min-h-[150px] md:h-56" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
