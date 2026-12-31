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
    title: 'Skin-First Specialisation',
    subtitle: 'Focused attention on diverse skin concerns, from acne and pigmentation to skin rejuvenation.',
  },
  {
    id: 'result-oriented',
    title: 'Comprehensive Treatment Choices',
    subtitle: 'Multiple skin, laser, hair and aesthetic treatment options under one roof.',
  },
  {
    id: 'accessible-pricing',
    title: 'Individual Skin Analysis',
    subtitle: 'Treatment recommendations guided by your skin condition, concerns and goals.',
  },
  {
    id: 'hospitality',
    title: 'Modern Aesthetic Techniques',
    subtitle: 'Access to contemporary skin rejuvenation, laser and aesthetic procedures.',
  },
  {
    id: 'safety-trust',
    title: 'Continued Care & Guidance',
    subtitle: 'Treatment-related guidance and aftercare recommendations throughout your care journey.',
  },
] as const

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Understanding Your Skin Concerns',
    description:
      'Discuss your skin concerns, hair-related needs, treatment expectations and personal goals with Dr. Aiswarya.',
  },
  {
    step: '02',
    title: 'Assessing Your Skin Needs',
    description:
      'Evaluate your skin condition and concerns to understand suitable treatment options based on individual requirements.',
  },
  {
    step: '03',
    title: 'Choosing the Right Treatment Approach',
    description:
      'Discuss suitable skin treatments, procedures, expected outcomes, treatment requirements and associated costs.',
  },
  {
    step: '04',
    title: 'Your Treatment, Guided with Care',
    description:
      'Receive the selected treatment with attention to individual needs, comfort and appropriate clinical practices.',
  },
  {
    step: '05',
    title: 'Supporting Your Ongoing Skin-Care Journey',
    description:
      'Receive relevant aftercare instructions and follow-up guidance based on your treatment and individual skin-care needs.',
  },
] as const

/**
 * Only authentic clinic-supplied testimonials may be published here.
 * Do not invent ratings, patient names, or clinical outcome claims.
 */
export const GOOGLE_REVIEWS_URL = 'https://share.google/hVxvCr7VWwogdpFGA'

export const CLINIC_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'google-review-raj-kumar',
    patientInitials: 'Raj Kumar',
    treatmentContext: 'Under Eye Fillers · Google Review',
    quote:
      'I had an amazing experience...for my under Eye Fillers Dr.Aishwarya knowledgeable, and made me feel comfortable throughout the process...such a sweetest...the results are excellent and i truly appreciate their care and attention to detail...highly recommended...',
    rating: 5,
    verifiedStatus: 'google-review',
  },
  {
    id: 'google-review-megavarshini',
    patientInitials: 'Megavarshini Jagannathan',
    treatmentContext: 'GFC Treatment · Google Review',
    quote:
      'I recently took GFC treatment at AI Skin Clinic, Tondiarpet, under Dr. Aishwarya. I had an excellent experience and I’m extremely happy with the results. Dr. Aishwarya is very professional, friendly, and explained the treatment clearly. She guided me throughout the process and made me feel very comfortable. I’m 100% satisfied with the results and the overall experience. Thank you so much, Dr. Aishwarya, for the wonderful care and guidance. Highly recommended!',
    rating: 5,
    verifiedStatus: 'google-review',
  },
  {
    id: 'google-review-mirudhula',
    patientInitials: 'Mirudhula Veerasamy',
    treatmentContext: 'Clinic Experience · Google Review',
    quote:
      'Beautiful ambience, friendly atmosphere, and affordable treatments! Dr. Aishwarya is very kind, professional, and explains everything clearly. Had a wonderful experience. Highly recommended.',
    rating: 5,
    verifiedStatus: 'google-review',
  },
  {
    id: 'google-review-nisha-nivedha',
    patientInitials: 'Nisha Nivedha',
    treatmentContext: 'Glutathione IV & Under-Eye Peel · Google Review',
    quote:
      'I took Glutathione IV and under-eye peel. The entire experience was excellent from consultation to aftercare. Dr.Aishwarya was very professional, and I’m happy with the glow and improvement I see. Highly recommended.',
    rating: 5,
    verifiedStatus: 'google-review',
  },
  {
    id: 'google-review-priya-jegan',
    patientInitials: 'Priya Jegan',
    treatmentContext: 'Glutathione IV & Skin Boosters · Google Review',
    quote:
      'Took glutathione IV and skin boosters treatment and loved how welcoming the clinic felt. The friendly staff and excellent follow-up made the whole experience even better. Will sure recommend to my friends and family. Must visit clinic in Chennai.',
    rating: 5,
    verifiedStatus: 'google-review',
  },
]

/**
 * Medical team profiles — strictly using verified clinic-level information
 * until individual clinician biographies and registrations are provided.
 */
export const MEDICAL_TEAM_PROFILES: PractitionerProfile[] = [
  {
    id: 'clinical-lead-slot',
    name: 'Dr. Aiswarya',
    role: 'Lead Aesthetic Clinician · 7+ Years Experience',
    credentials: 'Clinical Aesthetic & Skin, Hair Assessment Specialist',
    focusAreas: ['Skin Assessment', 'Facial Aesthetics', 'Hair & Scalp Care'],
    bio: 'With over 7 years of clinical aesthetic experience, Dr. Aiswarya follows an individualised approach to skin assessment and treatment planning, with dedicated care for hair concerns and aesthetic goals.',
    verified: true,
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

