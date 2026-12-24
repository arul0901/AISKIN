import type {
  HomeDiscoveryCategory,
  LaserBodyArea,
  ServiceCategory,
  ServiceCategoryId,
  TreatmentItem,
} from '../types/treatment'

const IMAGES = {
  heroPortrait:
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1400&fm=webp&q=85',
  facialGlow:
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&fm=webp&q=85',
  skinTexture:
    'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&fm=webp&q=85',
  hairScalp:
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&fm=webp&q=85',
  injectables:
    'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&fm=webp&q=85',
  chemicalPeel:
    'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1200&fm=webp&q=85',
  laserCare:
    'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&fm=webp&q=85',
  laserHair:
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&fm=webp&q=85',
  bodyContouring:
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&fm=webp&q=85',
  ivWellness:
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&fm=webp&q=85',
  skinLesion:
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&fm=webp&q=85',
  clinicInterior:
    '/clinic/reception-vertical.jpg',
  clinicConsultation:
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&fm=webp&q=85',
} as const

export const CLINIC_IMAGERY = IMAGES

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'facials-skin-rejuvenation',
    code: 'A',
    title: 'Facials & Skin Rejuvenation',
    shortTitle: 'Facials & Skin',
    tagline: 'Restorative dermal care tailored to skin barrier health',
    description:
      'Clinical facials and gentle resurfacing modalities designed around your skin sensitivity, hydration needs, and long-term barrier resilience.',
    image: IMAGES.facialGlow,
    imageAlt: 'Woman receiving gentle clinical facial skin rejuvenation care',
  },
  {
    id: 'hair-scalp',
    code: 'B',
    title: 'Hair & Scalp Treatments',
    shortTitle: 'Hair & Scalp',
    tagline: 'Targeted scalp assessment and follicular support',
    description:
      'Structured scalp and hair-support protocols guided by medical evaluation to address thinning, scalp balance, and follicle vitality.',
    image: IMAGES.hairScalp,
    imageAlt: 'Healthy hair and scalp aesthetic consultation',
  },
  {
    id: 'anti-aging-injectables',
    code: 'C',
    title: 'Anti-Aging, Injectables & Regenerative Aesthetics',
    shortTitle: 'Anti-Aging & Injectables',
    tagline: 'Subtle, anatomy-respecting facial harmony',
    description:
      'Physician-led injectable and regenerative modalities focused on natural expression, skin quality, and individualized facial balance.',
    image: IMAGES.injectables,
    imageAlt: 'Natural skin texture and refined facial profile',
  },
  {
    id: 'chemical-peels',
    code: 'D',
    title: 'Chemical Peels',
    shortTitle: 'Chemical Peels',
    tagline: 'Controlled exfoliation matched to skin tone and tolerance',
    description:
      'Clinically selected peel formulations chosen after assessing skin phototype, sensitivity, and pigmentary considerations.',
    image: IMAGES.chemicalPeel,
    imageAlt: 'Calm clinical skincare preparation for chemical peel',
  },
  {
    id: 'advanced-laser',
    code: 'E',
    title: 'Advanced Laser Treatments',
    shortTitle: 'Advanced Lasers',
    tagline: 'Precision light and laser modalities under medical oversight',
    description:
      'Targeted laser technologies calibrated to your skin profile following thorough pre-treatment screening and patch testing where indicated.',
    image: IMAGES.laserCare,
    imageAlt: 'Clinical aesthetic laser treatment environment',
  },
  {
    id: 'laser-hair-removal',
    code: 'F',
    title: 'Laser Hair Removal',
    shortTitle: 'Laser Hair Removal',
    tagline: 'Customizable hair reduction across facial and body zones',
    description:
      'Area-specific laser hair reduction plans tailored to hair density, skin tone, and comfort preferences.',
    image: IMAGES.laserHair,
    imageAlt: 'Smooth skin following personalized laser hair care',
  },
  {
    id: 'body-contouring',
    code: 'G',
    title: 'Body Contouring & Weight Management',
    shortTitle: 'Body & Weight',
    tagline: 'Medically supervised body sculpting and metabolic guidance',
    description:
      'Non-surgical contouring and physician-monitored weight management programs grounded in clinical screening.',
    image: IMAGES.bodyContouring,
    imageAlt: 'Holistic body wellness and contouring aesthetic',
  },
  {
    id: 'iv-wellness',
    code: 'H',
    title: 'IV & Injectable Wellness Treatments',
    shortTitle: 'IV & Wellness',
    tagline: 'Clinically administered nutritional and antioxidant support',
    description:
      'Intravenous and injectable wellness formulations provided only after medical history review and suitability screening.',
    image: IMAGES.ivWellness,
    imageAlt: 'Medical wellness and intravenous care preparation',
  },
  {
    id: 'skin-lesion',
    code: 'I',
    title: 'Skin Lesion Treatments',
    shortTitle: 'Skin Lesions',
    tagline: 'Careful clinical evaluation and benign lesion removal',
    description:
      'In-person dermatological assessment prior to any removal procedure to confirm suitability and appropriate technique.',
    image: IMAGES.skinLesion,
    imageAlt: 'Close-up natural skin evaluation',
  },
]

interface TreatmentSeed {
  id: string
  name: string
  categoryId: ServiceCategoryId
  shortSummary: string
  requiresMedicalAssessment?: boolean
  featured?: boolean
  image?: string
  customOverview?: string
  customSuitability?: string
  customRisks?: string
  customAftercare?: string
}

const categoryImageMap: Record<ServiceCategoryId, string> = {
  'facials-skin-rejuvenation': IMAGES.facialGlow,
  'hair-scalp': IMAGES.hairScalp,
  'anti-aging-injectables': IMAGES.injectables,
  'chemical-peels': IMAGES.chemicalPeel,
  'advanced-laser': IMAGES.laserCare,
  'laser-hair-removal': IMAGES.laserHair,
  'body-contouring': IMAGES.bodyContouring,
  'iv-wellness': IMAGES.ivWellness,
  'skin-lesion': IMAGES.skinLesion,
}

function buildTreatment(seed: TreatmentSeed): TreatmentItem {
  const requiresAssessment = seed.requiresMedicalAssessment ?? true
  return {
    id: seed.id,
    name: seed.name,
    categoryId: seed.categoryId,
    shortSummary: seed.shortSummary,
    overview:
      seed.customOverview ??
      `${seed.name} is offered at AISkin as part of a personalized care plan. Copy pending final clinical review; exact protocol parameters are determined in consultation with our medical team.`,
    suitability:
      seed.customSuitability ??
      'Suitability depends on your skin type, medical history, and aesthetic goals, confirmed during an in-person clinical assessment.',
    potentialRisks:
      seed.customRisks ??
      'Temporary redness, mild sensitivity, or localized swelling may occur depending on individual response. Your clinician will review specific risks and contraindications before treatment.',
    aftercare:
      seed.customAftercare ??
      'Detailed post-procedure guidance—including sun protection and gentle skincare instructions—is provided tailored to your treatment.',
    requiresMedicalAssessment: requiresAssessment,
    image: seed.image ?? categoryImageMap[seed.categoryId],
    imageAlt: `${seed.name} consultation and care at AISkin`,
    featured: seed.featured,
  }
}

const TREATMENT_SEEDS: TreatmentSeed[] = [
  // A. Facials & Skin Rejuvenation
  {
    id: 'medi-facial',
    name: 'Medi Facial',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Clinically formulated facial customized to support hydration, clarity, and barrier comfort.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'ice-and-fire-facial',
    name: 'Ice and Fire Facial',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Contrast resurfacing and soothing facial protocol designed for refreshed skin luminosity.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'microdermabrasion',
    name: 'Microdermabrasion',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Gentle mechanical exfoliation to smooth surface texture and remove dullness.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'hydra-facial',
    name: 'Hydra Facial',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Multi-step cleansing, gentle exfoliation, and hydrating serum infusion.',
    requiresMedicalAssessment: false,
    featured: true,
    image: IMAGES.facialGlow,
  },
  {
    id: 'oxygeneo-facial',
    name: 'OxyGeneo Facial',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Oxygenating facial care combining gentle exfoliation and nutrient infusion.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'japanese-vitamin-glow-facial',
    name: 'Japanese Vitamin Glow Facial',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Vitamin-enriched facial ritual focused on hydration, comfort, and radiant tone.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'led-therapy',
    name: 'LED Therapy',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Non-invasive light wavelengths selected to calm skin and support recovery.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'microneedling-face',
    name: 'Microneedling – Face',
    categoryId: 'facials-skin-rejuvenation',
    shortSummary: 'Controlled micro-channeling protocol to support natural dermal renewal.',
    requiresMedicalAssessment: true,
  },

  // B. Hair & Scalp Treatments
  {
    id: 'hair-growth-iv',
    name: 'Hair Growth IV',
    categoryId: 'hair-scalp',
    shortSummary: 'Clinically supervised intravenous nutritional support tailored to hair wellness.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'microneedling-hair',
    name: 'Microneedling – Hair',
    categoryId: 'hair-scalp',
    shortSummary: 'Targeted scalp micro-channeling performed under clinical hygiene standards.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'gfc-hair',
    name: 'GFC – Hair',
    categoryId: 'hair-scalp',
    shortSummary: 'Growth Factor Concentrate scalp protocol following medical trichology evaluation.',
    requiresMedicalAssessment: true,
    featured: true,
    image: IMAGES.hairScalp,
  },
  {
    id: 'prp-hair',
    name: 'PRP – Hair',
    categoryId: 'hair-scalp',
    shortSummary: 'Autologous platelet-rich plasma scalp care planned after clinical assessment.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'anti-dandruff-treatment',
    name: 'Anti-Dandruff Treatment',
    categoryId: 'hair-scalp',
    shortSummary: 'Targeted scalp cleansing and soothing care for flaking and scalp discomfort.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'low-level-light-therapy',
    name: 'Low-Level Light Therapy',
    categoryId: 'hair-scalp',
    shortSummary: 'Non-invasive light therapy designed to complement comprehensive scalp care.',
    requiresMedicalAssessment: false,
  },
  {
    id: 'peptide-hair-therapy',
    name: 'Peptide Hair Therapy',
    categoryId: 'hair-scalp',
    shortSummary: 'Peptide-based scalp formulation protocol assessed for suitability during consultation.',
    requiresMedicalAssessment: true,
  },

  // C. Anti-Aging, Injectables & Regenerative Aesthetics
  {
    id: 'botox',
    name: 'Botox',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Neuromodulator treatment planned to soften dynamic lines while preserving natural expression.',
    requiresMedicalAssessment: true,
    featured: true,
    image: IMAGES.injectables,
  },
  {
    id: 'fillers',
    name: 'Fillers',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Dermal filler placement guided by facial anatomy and conservative aesthetic balance.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'skin-booster',
    name: 'Skin Booster',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Micro-droplet dermal hydration therapy aimed at suppleness and fine skin texture.',
    requiresMedicalAssessment: true,
    featured: true,
    image: IMAGES.skinTexture,
  },
  {
    id: 'skinvive',
    name: 'Skinvive',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Injectable skin-quality treatment focused on cheek smoothness and hydration.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'gfc-face',
    name: 'GFC – Face',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Autologous Growth Factor Concentrate facial protocol for regenerative skin support.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'prp-face',
    name: 'PRP – Face',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Platelet-rich plasma facial application planned after medical evaluation.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'prf',
    name: 'PRF',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Platelet-Rich Fibrin regenerative protocol tailored to delicate facial zones.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'nctf',
    name: 'NCTF',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Polynutrient mesotherapy complex supporting skin hydration and radiance.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'pdrn',
    name: 'PDRN',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Polynucleotide-based regenerative skin therapy evaluated for suitability in clinic.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'bio-filler',
    name: 'Bio-Filler',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Autologous bio-gel volume support prepared following clinical screening.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'thread-lift',
    name: 'Thread Lift',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Minimally invasive lifting threads assessed for facial structure and skin laxity.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'exosomes',
    name: 'Exosomes',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Regenerative aesthetic adjunct discussed during physician consultation.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'mesotherapy',
    name: 'Mesotherapy',
    categoryId: 'anti-aging-injectables',
    shortSummary: 'Targeted micro-injections of selected skin-conditioning nutrients.',
    requiresMedicalAssessment: true,
  },

  // D. Chemical Peels
  {
    id: 'pumpkin-peel',
    name: 'Pumpkin Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Gentle enzymatic and acid exfoliation for dull or congested skin.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'face-peel',
    name: 'Face Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Customized superficial chemical peel selected for overall skin tone clarity.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'reti-peel',
    name: 'Reti Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Retinoid-based peel protocol assessed for skin tolerance and photo-care needs.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'yellow-peel',
    name: 'Yellow Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Targeted brightening peel evaluated for pigmentary concerns and skin sensitivity.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'black-peel',
    name: 'Black Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Clarifying peel formulation often considered for blemish-prone skin.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'azelaic-peel',
    name: 'Azelaic Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Calm-focused peel suitable for redness-prone or uneven complexions.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'mandelic-peel',
    name: 'Mandelic Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Gentle alpha-hydroxy peel well-suited to sensitive skin evaluation.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'chemical-peel',
    name: 'Chemical Peel',
    categoryId: 'chemical-peels',
    shortSummary: 'Bespoke medical-grade peel strength chosen after skin phototype assessment.',
    requiresMedicalAssessment: true,
  },

  // E. Advanced Laser Treatments
  {
    id: 'carbon-laser',
    name: 'Carbon Laser',
    categoryId: 'advanced-laser',
    shortSummary: 'Carbon-assisted laser toning designed to refine pores and surface clarity.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'nd-yag-laser',
    name: 'Nd:YAG Laser',
    categoryId: 'advanced-laser',
    shortSummary: 'Versatile wavelength laser evaluated for pigmentary and vascular skin concerns.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'fractional-co2-laser',
    name: 'Fractional CO2 Laser',
    categoryId: 'advanced-laser',
    shortSummary: 'Fractional resurfacing laser planned with thorough pre- and post-care medical guidance.',
    requiresMedicalAssessment: true,
  },

  // F. Laser Hair Removal
  {
    id: 'lhr-upper-lip',
    name: 'Upper Lip',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Precision laser hair reduction for the upper lip with cooling comfort.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-chin',
    name: 'Chin',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Targeted laser hair reduction for the chin area following skin assessment.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-face',
    name: 'Face',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Full facial zone laser hair reduction calibrated for delicate facial skin.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-hands',
    name: 'Hands',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Smooth, even laser hair reduction for arms and hands.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-legs',
    name: 'Legs',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Lower and full leg laser hair reduction tailored to hair density.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-back',
    name: 'Back',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Comprehensive back laser hair reduction with comfort-focused settings.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'lhr-full-body',
    name: 'Full Body',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Coordinated full-body laser hair reduction plan structured across personalized visits.',
    requiresMedicalAssessment: true,
    featured: true,
    image: IMAGES.laserHair,
  },
  {
    id: 'lhr-bikini',
    name: 'Bikini',
    categoryId: 'laser-hair-removal',
    shortSummary: 'Discreet, comfort-prioritized bikini area laser hair reduction.',
    requiresMedicalAssessment: true,
  },

  // G. Body Contouring & Weight Management
  {
    id: 'weight-loss-injection',
    name: 'Weight Loss Injection',
    categoryId: 'body-contouring',
    shortSummary: 'Physician-supervised metabolic weight management following clinical screening.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'fat-loss-injection',
    name: 'Fat Loss Injection',
    categoryId: 'body-contouring',
    shortSummary: 'Localized non-surgical contouring evaluated for targeted adipose pockets.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'double-chin-reduction',
    name: 'Double Chin Reduction',
    categoryId: 'body-contouring',
    shortSummary: 'Submental contouring options assessed to refine jawline definition.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'hifu',
    name: 'HIFU',
    categoryId: 'body-contouring',
    shortSummary: 'High-Intensity Focused Ultrasound for non-surgical lifting and contouring.',
    requiresMedicalAssessment: true,
    featured: true,
    image: IMAGES.bodyContouring,
  },

  // H. IV & Injectable Wellness Treatments
  {
    id: 'glutathione-iv',
    name: 'Glutathione IV',
    categoryId: 'iv-wellness',
    shortSummary: 'Antioxidant intravenous infusion administered after medical screening.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'skin-lightening-injection',
    name: 'Skin Lightening Injection',
    categoryId: 'iv-wellness',
    shortSummary: 'Clinically reviewed wellness formulation discussed with your physician prior to care.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'nad-plus-injection',
    name: 'NAD+ Injection',
    categoryId: 'iv-wellness',
    shortSummary: 'Cellular wellness support evaluated against your health profile and goals.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'skin-brightening-injection',
    name: 'Skin Brightening Injection',
    categoryId: 'iv-wellness',
    shortSummary: 'Antioxidant skin-luminosity support prescribed only after clinical assessment.',
    requiresMedicalAssessment: true,
  },

  // I. Skin Lesion Treatments
  {
    id: 'skin-tag-removal',
    name: 'Skin Tag Removal',
    categoryId: 'skin-lesion',
    shortSummary: 'Gentle clinical removal of benign skin tags after physician examination.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'mole-removal',
    name: 'Mole Removal',
    categoryId: 'skin-lesion',
    shortSummary: 'Careful clinical assessment of moles prior to discussing appropriate removal options.',
    requiresMedicalAssessment: true,
  },
  {
    id: 'wart-removal',
    name: 'Wart Removal',
    categoryId: 'skin-lesion',
    shortSummary: 'Targeted clinical management for benign warts following skin evaluation.',
    requiresMedicalAssessment: true,
  },
]

export const ALL_TREATMENTS: TreatmentItem[] = TREATMENT_SEEDS.map(buildTreatment)

export const FEATURED_TREATMENTS: TreatmentItem[] = [
  ALL_TREATMENTS.find((t) => t.id === 'hydra-facial')!,
  ALL_TREATMENTS.find((t) => t.id === 'skin-booster')!,
  ALL_TREATMENTS.find((t) => t.id === 'lhr-full-body')!,
  ALL_TREATMENTS.find((t) => t.id === 'gfc-hair')!,
  ALL_TREATMENTS.find((t) => t.id === 'hifu')!,
  ALL_TREATMENTS.find((t) => t.id === 'botox')!,
]

export const HOME_DISCOVERY_CATEGORIES: HomeDiscoveryCategory[] = [
  {
    id: 'discovery-facials',
    title: 'Skin Rejuvenation & Facials',
    linkedCategoryId: 'facials-skin-rejuvenation',
    subtitle: 'Barrier-First Radiance',
    description:
      'From Hydra Facial and OxyGeneo to Japanese Vitamin Glow and LED Therapy, each facial is adapted to your skin’s daily hydration and sensitivity.',
    highlights: ['Hydra Facial', 'Medi Facial', 'Japanese Vitamin Glow', 'Microneedling – Face'],
    image: IMAGES.facialGlow,
    imageAlt: 'Skin rejuvenation and clinical facial care',
  },
  {
    id: 'discovery-hair',
    title: 'Hair Restoration',
    linkedCategoryId: 'hair-scalp',
    subtitle: 'Scalp & Follicle Support',
    description:
      'Medical trichology assessments paired with GFC, PRP, Peptide Hair Therapy, and Low-Level Light Therapy to nurture healthier scalp environments.',
    highlights: ['GFC – Hair', 'PRP – Hair', 'Peptide Hair Therapy', 'Hair Growth IV'],
    image: IMAGES.hairScalp,
    imageAlt: 'Hair restoration and scalp therapy',
  },
  {
    id: 'discovery-injectables',
    title: 'Anti-Aging & Injectables',
    linkedCategoryId: 'anti-aging-injectables',
    subtitle: 'Refined, Natural Harmony',
    description:
      'Conservative, anatomy-guided treatments including Botox, Fillers, Skin Boosters, Skinvive, PRF, PDRN, and Exosomes for timeless confidence.',
    highlights: ['Botox & Fillers', 'Skin Booster & Skinvive', 'PDRN & NCTF', 'Thread Lift'],
    image: IMAGES.injectables,
    imageAlt: 'Anti-aging and injectable aesthetics',
  },
  {
    id: 'discovery-lasers',
    title: 'Laser Treatments',
    linkedCategoryId: 'advanced-laser',
    subtitle: 'Precision Light & Hair Care',
    description:
      'Advanced Carbon Laser, Nd:YAG, Fractional CO2, and tailored Laser Hair Removal protocols calibrated carefully to your skin phototype.',
    highlights: ['Carbon Laser', 'Nd:YAG Laser', 'Fractional CO2', 'Laser Hair Removal'],
    image: IMAGES.laserCare,
    imageAlt: 'Advanced laser skin treatment',
  },
  {
    id: 'discovery-body',
    title: 'Body Contouring & Weight Management',
    linkedCategoryId: 'body-contouring',
    subtitle: 'Sculpting & Metabolic Care',
    description:
      'Non-surgical HIFU lifting, double chin reduction, and medically supervised weight management programs designed around sustainable health.',
    highlights: ['HIFU', 'Double Chin Reduction', 'Weight Loss Injection', 'Fat Loss Injection'],
    image: IMAGES.bodyContouring,
    imageAlt: 'Body contouring and wellness',
  },
  {
    id: 'discovery-iv',
    title: 'IV & Wellness Therapies',
    linkedCategoryId: 'iv-wellness',
    subtitle: 'Cellular & Antioxidant Support',
    description:
      'Glutathione IV, NAD+ Injection, and brightening wellness infusions administered in a serene clinical suite following medical screening.',
    highlights: ['Glutathione IV', 'NAD+ Injection', 'Skin Brightening Injection'],
    image: IMAGES.ivWellness,
    imageAlt: 'IV and injectable wellness therapy',
  },
  {
    id: 'discovery-peels',
    title: 'Chemical Peels',
    linkedCategoryId: 'chemical-peels',
    subtitle: 'Controlled Dermal Renewal',
    description:
      'From gentle Mandelic and Pumpkin Peels to Yellow, Reti, and Azelaic formulations selected strictly for your skin tolerance.',
    highlights: ['Mandelic Peel', 'Azelaic Peel', 'Reti Peel', 'Yellow Peel'],
    image: IMAGES.chemicalPeel,
    imageAlt: 'Chemical peel skincare ritual',
  },
  {
    id: 'discovery-lesions',
    title: 'Skin Lesion Treatments',
    linkedCategoryId: 'skin-lesion',
    subtitle: 'Clinical Evaluation & Care',
    description:
      'In-person dermatological assessment for benign skin tags, moles, and warts with attentive aftercare.',
    highlights: ['Skin Tag Removal', 'Mole Removal', 'Wart Removal'],
    image: IMAGES.skinLesion,
    imageAlt: 'Clinical skin lesion evaluation',
  },
]

export const LASER_BODY_AREAS: LaserBodyArea[] = [
  {
    id: 'lhr-upper-lip',
    name: 'Upper Lip',
    zone: 'facial',
    description: 'Delicate, targeted laser pulse delivery for the upper lip with integrated skin cooling.',
    assessmentNote: 'Requires skin phototype and facial sensitivity check prior to session.',
  },
  {
    id: 'lhr-chin',
    name: 'Chin',
    zone: 'facial',
    description: 'Focused reduction for coarse or hormonally influenced chin hair.',
    assessmentNote: 'Clinician evaluates hair density and skin tone for safe energy calibration.',
  },
  {
    id: 'lhr-face',
    name: 'Face',
    zone: 'facial',
    description: 'Comprehensive facial hair reduction tailored to cheeks, jawline, and sideburn areas.',
    assessmentNote: 'Medical assessment and sun-exposure review required before starting.',
  },
  {
    id: 'lhr-hands',
    name: 'Hands',
    zone: 'upper-body',
    description: 'Smooth reduction across forearms, upper arms, and hands with even coverage.',
    assessmentNote: 'Suitable skin preparation and shaved-area guidance provided at consultation.',
  },
  {
    id: 'lhr-back',
    name: 'Back',
    zone: 'upper-body',
    description: 'Efficient large-zone laser hair reduction for upper and lower back.',
    assessmentNote: 'Requires clinician screening for skin sensitivity or active folliculitis.',
  },
  {
    id: 'lhr-bikini',
    name: 'Bikini',
    zone: 'lower-body',
    description: 'Discreet, comfort-focused treatment with customizable coverage preferences.',
    assessmentNote: 'Conducted in a private suite following clinical suitability confirmation.',
  },
  {
    id: 'lhr-legs',
    name: 'Legs',
    zone: 'lower-body',
    description: 'Targeted reduction for lower legs, thighs, or full legs for lasting smoothness.',
    assessmentNote: 'Interval planning is personalized to your natural hair growth cycle.',
  },
  {
    id: 'lhr-full-body',
    name: 'Full Body',
    zone: 'full',
    description: 'Coordinated full-body hair reduction plan combining facial and body zones.',
    assessmentNote: 'Comprehensive medical assessment determines session pacing and aftercare.',
  },
]







