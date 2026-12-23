export type ServiceCategoryId =
  | 'facials-skin-rejuvenation'
  | 'hair-scalp'
  | 'anti-aging-injectables'
  | 'chemical-peels'
  | 'advanced-laser'
  | 'laser-hair-removal'
  | 'body-contouring'
  | 'iv-wellness'
  | 'skin-lesion'

export interface TreatmentItem {
  id: string
  name: string
  categoryId: ServiceCategoryId
  shortSummary: string
  overview: string
  suitability: string
  potentialRisks: string
  aftercare: string
  requiresMedicalAssessment: boolean
  image: string
  imageAlt: string
  featured?: boolean
}

export interface ServiceCategory {
  id: ServiceCategoryId
  code: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  image: string
  imageAlt: string
}

export interface LaserBodyArea {
  id: string
  name: string
  zone: 'facial' | 'upper-body' | 'lower-body' | 'full'
  description: string
  assessmentNote: string
}

export interface HomeDiscoveryCategory {
  id: string
  title: string
  linkedCategoryId: ServiceCategoryId
  subtitle: string
  description: string
  highlights: string[]
  image: string
  imageAlt: string
}
