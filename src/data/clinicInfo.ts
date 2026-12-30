import type { FAQItem, PractitionerProfile, TestimonialItem } from '../types/clinic'

export const CLINIC_INFO = {
  brandName: 'AISkin',
  fullTitle: 'AISkin – Aesthetics & Anti-Aging',
  experienceYears: 7,
  tagline: 'The Art of Timeless Beauty.',
  // Placeholders for verified clinic details — update before production launch
  addressLine1: 'Ground floor, New no 160, CMR Tower Old no 130, Gollavar Agraharam Rd,',
  addressLine2: 'Old Washermanpet, Chennai, Tamil Nadu 600021',
  phoneDisplay: '+91 99404 42496',
  phoneHref: '+919940442496',
  secondaryPhoneDisplay: '+91 95662 25444',
  secondaryPhoneHref: '+919566225444',
  whatsappNumber: '919940442496',
  instagramHandle: '@aiskinclinic',
  instagramUrl: 'https://www.instagram.com/aiskinclinic?utm_source=qr&fqnt=dDBuZW15Y2RybXo0',
  emailDisplay: 'aiskinclinic24@gmail.com',
  openingHours: [
    { days: 'Monday – Saturday', hours: '[Opening Hours Pending Confirmation]' },
    { days: 'Sunday', hours: '[By Prior Appointment / Pending Confirmation]' },
  ],
  mapsQueryPlaceholder: 'AISkin Aesthetics & Anti-Aging, Ground floor, New no 160, CMR Tower Old no 130, Gollavar Agraharam Rd, Old Washermanpet, Chennai, Tamil Nadu 600021',
  // Set VITE_CONSULTATION_ENDPOINT in .env when backend integration is connected
  consultationEndpoint: import.meta.env.VITE_CONSULTATION_ENDPOINT || '/api/consultation',
} as const

export const BRAND_VALUES = [
  {
    id: 'experience',
    title: '7 Years of Experience',
    subtitle: 'Established clinical perspective in aesthetic & anti-aging care.',
  },
  {
    id: 'result-oriented',
    title: 'Result-Oriented Approach',
    subtitle: 'Thoughtful protocols tailored to measurable, natural-looking goals.',
  },
  {
    id: 'accessible-pricing',
    title: 'Premium Care at Accessible Prices',
    subtitle: 'Elevated clinical standards designed to remain transparent and approachable.',
  },
  {
    id: 'hospitality',
    title: 'Warm Hospitality',
    subtitle: 'A calm, welcoming environment centered on unhurried personal attention.',
  },
  {
    id: 'safety-trust',
    title: 'Patient Safety and Trust',
    subtitle: 'Medical assessment, informed consent, and honest clinical guidance.',
  },
] as const

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'An unhurried conversation in a private setting to understand your aesthetic goals, concerns, and medical history.',
  },
  {
    step: '02',
    title: 'Personalized Assessment',
    description:
      'A clinical evaluation of skin texture, hair health, or facial harmony to identify what is genuinely appropriate for you.',
  },
  {
    step: '03',
    title: 'Treatment Planning',
    description:
      'A clear, transparent care roadmap outlining suitable options, expected considerations, and accessible pricing.',
  },
  {
    step: '04',
    title: 'Professional Care',
    description:
      'Treatments performed with medical precision, comfort-focused hospitality, and strict clinical hygiene standards.',
  },
  {
    step: '05',
    title: 'Follow-up',
    description:
      'Dedicated post-treatment check-ins and aftercare guidance to support your recovery and ongoing skin health.',
  },
] as const

/**
 * Only authentic clinic-supplied testimonials may be published here.
 * Do not invent ratings, patient names, or clinical outcome claims.
 */
export const CLINIC_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'clinic-story-slot-1',
    patientInitials: 'Verified Patient Stories',
    treatmentContext: 'Awaiting Clinic Publication',
    quote:
      'Authentic patient reflections are published here only with explicit written consent from AISkin patients. No ratings or reviews are ever fabricated.',
    verifiedStatus: 'placeholder',
  },
  {
    id: 'clinic-story-slot-2',
    patientInitials: 'Consultation Experience',
    treatmentContext: '7 Years of Patient-Centered Care',
    quote:
      'Our team welcomes feedback following your consultation and follow-up visits to help future patients understand the warmth and transparency of our clinic.',
    verifiedStatus: 'placeholder',
  },
]

/**
 * Medical team profiles — strictly using verified clinic-level information
 * until individual clinician biographies and registrations are provided.
 */
export const MEDICAL_TEAM_PROFILES: PractitionerProfile[] = [
  {
    id: 'clinical-lead-slot',
    name: 'Lead Aesthetic Physician',
    role: 'Medical Aesthetics & Anti-Aging',
    credentials: '[Verified Medical Registration & Credentials Pending Clinic Input]',
    focusAreas: ['Facial Aesthetics', 'Injectables', 'Personalized Assessment'],
    bio: 'Leads clinical consultations and individualized treatment planning, ensuring every procedure begins with a thorough medical evaluation and informed consent.',
    verified: false,
  },
  {
    id: 'dermatology-laser-slot',
    name: 'Laser & Skin Rejuvenation Specialist',
    role: 'Advanced Laser & Dermal Care',
    credentials: '[Verified Qualifications & Training Pending Clinic Input]',
    focusAreas: ['Laser Protocols', 'Chemical Peels', 'Skin Barrier Health'],
    bio: 'Oversees energy-based skin treatments, laser hair reduction, and medical-grade facials with a focus on patient comfort and skin-type safety.',
    verified: false,
  },
  {
    id: 'trichology-wellness-slot',
    name: 'Hair Restoration & Wellness Practitioner',
    role: 'Scalp Health & Regenerative Aesthetics',
    credentials: '[Verified Clinical Credentials Pending Clinic Input]',
    focusAreas: ['Hair & Scalp Protocols', 'Regenerative Care', 'IV Wellness'],
    bio: 'Supports patients navigating hair thinning, scalp concerns, and integrative wellness therapies through structured follow-up care.',
    verified: false,
  },
]

export const CONTACT_FAQS: FAQItem[] = [
  {
    id: 'faq-consultation',
    question: 'What happens during an initial consultation at AISkin?',
    answer:
      'Your visit begins with a private conversation about your goals and medical history, followed by a clinical assessment. Together, we review suitable treatment options, potential risks, aftercare, and transparent pricing before any procedure is scheduled.',
  },
  {
    id: 'faq-medical-assessment',
    question: 'Do all treatments require a medical assessment beforehand?',
    answer:
      'Yes. Injectables, laser procedures, chemical peels, body contouring, IV therapies, and skin lesion removals require an in-person clinical assessment to confirm suitability and safety for your skin type and health profile.',
  },
  {
    id: 'faq-pricing',
    question: 'How is treatment pricing structured?',
    answer:
      'AISkin is committed to premium care at accessible prices. Because aesthetic plans are personalized to the individual, exact costs are shared transparently during your consultation once your clinician recommends an appropriate protocol.',
  },
  {
    id: 'faq-preparation',
    question: 'How should I prepare for my appointment?',
    answer:
      'We recommend arriving with clean skin when possible and bringing a list of any current skincare products, medications, or recent aesthetic procedures so your clinician can advise you safely.',
  },
]

