import { useState } from 'react'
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
  label: string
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
    label: 'Aesthetics & Skin',
    tallLeft: {
      id: 'bento-consultations',
      title: 'Consultations',
      subtitle: 'Individualized Clinical Assessment',
      to: '/contact?treatment=General%20Aesthetic%20Consultation',
      image: CLINIC_IMAGERY.clinicConsultation,
      imageAlt: 'Private aesthetic consultation at AISkin',
    },
    tallMiddle: {
      id: 'bento-facials',
      title: 'Facials & Skin Rejuvenation',
      subtitle: 'Hydra Facial · Medi Facial · LED',
      to: '/services?category=facials-skin-rejuvenation',
      image: CLINIC_IMAGERY.facialGlow,
      imageAlt: 'Clinical facial skin rejuvenation',
    },
    topRight: {
      id: 'bento-injectables',
      title: 'Anti-Aging & Injectables',
      subtitle: 'Botox · Fillers · Skin Boosters · PDRN',
      to: '/services?category=anti-aging-injectables',
      image: CLINIC_IMAGERY.injectables,
      imageAlt: 'Anti-aging and injectable aesthetics',
    },
    midRight: {
      id: 'bento-peels',
      title: 'Chemical Peels',
      subtitle: 'Mandelic · Azelaic · Reti · Yellow Peel',
      to: '/services?category=chemical-peels',
      image: CLINIC_IMAGERY.chemicalPeel,
      imageAlt: 'Controlled chemical peel care',
    },
    bottomLeft: {
      id: 'bento-lesions',
      title: 'Skin Lesion Care',
      subtitle: 'Skin Tag · Mole · Wart Removal',
      to: '/services?category=skin-lesion',
      image: CLINIC_IMAGERY.skinLesion,
      imageAlt: 'Clinical skin lesion evaluation',
    },
    bottomMiddle: {
      id: 'bento-texture',
      title: 'Regenerative Care',
      subtitle: 'GFC · PRP · PRF · Exosomes',
      to: '/services?category=anti-aging-injectables',
      image: CLINIC_IMAGERY.skinTexture,
      imageAlt: 'Natural skin texture and regenerative care',
    },
    bottomRight: {
      id: 'bento-all-aesthetics',
      title: 'Explore all 9 treatment categories in our directory',
      subtitle: 'View Full Directory',
      to: '/services',
      isDirectoryCard: true,
    },
  },
  {
    id: 'laser-wellness',
    label: 'Hair, Laser & Wellness',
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
  const [activeTabId, setActiveTabId] = useState<'aesthetics' | 'laser-wellness'>(
    'aesthetics'
  )
  const activeTab = BENTO_TABS.find((t) => t.id === activeTabId) ?? BENTO_TABS[0]

  return (
    <section className="bg-white py-20 md:py-28 border-t border-[#702D35]/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Slash-Separated Tab Header */}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-10">
          {BENTO_TABS.map((tab, idx) => {
            const isActive = tab.id === activeTabId
            return (
              <div key={tab.id} className="flex items-baseline gap-4">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#292123]/25"
                  >
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#292123]'
                      : 'text-[#292123]/30 hover:text-[#702D35]/70'
                  }`}
                >
                  {tab.label}
                </button>
              </div>
            )
          })}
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

