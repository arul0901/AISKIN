export interface TestimonialItem {
  id: string
  patientInitials: string
  treatmentContext: string
  quote: string
  verifiedStatus: 'clinic-supplied' | 'placeholder'
}

export interface PractitionerProfile {
  id: string
  name: string
  role: string
  credentials: string
  focusAreas: string[]
  bio: string
  verified: boolean
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}
