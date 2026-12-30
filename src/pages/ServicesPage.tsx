import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertTriangle,
  ArrowDown,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/ui/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { ServicesMarquee } from '../components/services/ServicesMarquee';
import { CLINIC_INFO } from '../data/clinicInfo';
import { CLINIC_IMAGERY } from '../data/treatments';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

const SIDEBAR_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overseas Patient Guide' },
  { id: 'why-india', index: '02', label: 'Why Visit India' },
  { id: 'treatments-discuss', index: '03', label: 'Treatments to Discuss' },
  { id: 'prepare-travel', index: '04', label: 'Travel Preparation' },
  { id: 'consultation-steps', index: '05', label: 'Consultation Process' },
  { id: 'treatment-costs', index: '06', label: 'Cost Factors' },
  { id: 'treatment-timelines', index: '07', label: 'Timelines & Scheduling' },
  { id: 'clinical-team', index: '08', label: 'Clinical Team' },
  { id: 'aftercare-followup', index: '09', label: 'Aftercare & Follow-Up' },
  { id: 'nri-faqs', index: '10', label: 'NRI FAQs (1–10)' },
] as const;

const WHY_INDIA_CONSIDERATIONS = [
  {
    title: 'Professional consultations',
    text: 'Discuss your skin or hair concerns, medical history and expectations before selecting a procedure.',
  },
  {
    title: 'Range of treatment options',
    text: 'Explore appropriate skin, hair, laser and aesthetic services based on clinical assessment.',
  },
  {
    title: 'Personalised treatment planning',
    text: 'Understand which options may be suitable for your individual needs and whether alternatives are available.',
  },
  {
    title: 'Travel and scheduling',
    text: 'Allow sufficient time for appointments, recovery and any recommended review.',
  },
  {
    title: 'Continuity of care',
    text: 'Discuss how follow-up appointments and ongoing care will be managed after returning home.',
  },
] as const;

const TREATMENT_CATEGORIES_DATA = [
  {
    id: 'skin-rejuvenation',
    code: '01',
    title: 'Skin Rejuvenation and Skin Treatments',
    intro: 'Patients may seek professional guidance for concerns such as:',
    bullets: [
      'Acne scars and uneven skin texture.',
      'Pigmentation and uneven skin tone.',
      'Fine lines and visible signs of skin ageing.',
      'Enlarged pores and dull-looking skin.',
      'Skin lesions, such as suspected skin tags or warts, requiring assessment.',
    ],
    paragraphs: [
      'Treatment options at AI SKIN include microneedling, skin boosters, PRP, PRF and microdermabrasion, subject to clinical suitability and current service availability.',
      'Microneedling, for example, involves creating controlled micro-injuries to the skin and may be considered for selected concerns such as acne scarring or irregular skin texture. The treating professional should explain the expected improvement, potential risks, alternatives and recovery requirements.',
    ],
    note: 'Any changing, bleeding or unusual skin lesion should be medically assessed before cosmetic removal is considered.',
  },
  {
    id: 'hair-scalp',
    code: '02',
    title: 'Hair and Scalp Treatments',
    intro:
      'Hair thinning, hair shedding and scalp concerns can have different causes. A consultation helps determine whether further investigation or specialised care is required. Patients may wish to discuss:',
    bullets: [
      'Changes in hair density or hair shedding.',
      'Scalp health and persistent dandruff.',
      'Previous hair loss treatments.',
      'Family history and relevant medical conditions.',
      'Realistic expectations of treatment.',
    ],
    paragraphs: [
      'Hair-related services at AI SKIN include GFC, PRP, microneedling for hair, low-level light therapy and anti-dandruff care.',
    ],
    note: 'The suitability of these approaches varies according to the cause of the concern and individual clinical findings. Some treatments require multiple appointments, and improvement cannot be guaranteed.',
  },
  {
    id: 'laser-treatments',
    code: '03',
    title: 'Advanced Laser Treatments',
    intro:
      "Laser-based aesthetic procedures use different technologies for selected skin or hair concerns. AI SKIN's laser treatment services include:",
    bullets: [
      'Carbon laser treatments.',
      'Nd:YAG laser treatments.',
      'Fractional CO2 laser treatments.',
      'Laser hair removal for selected facial and body areas.',
    ],
    paragraphs: [
      'Laser settings, treatment selection and recovery requirements vary according to the area being treated, skin characteristics and procedure. Potential risks include burns, irritation and changes in skin pigmentation.',
    ],
    note: "Patients should ask about the treating professional's experience with their skin tone and the specific laser procedure before deciding whether to proceed.",
  },
  {
    id: 'medi-facials-peels',
    code: '04',
    title: 'Medi Facials and Chemical Peels',
    intro:
      'Medi facials and selected chemical peels may be discussed as part of an individualised skin care plan. Available service categories include:',
    bullets: [
      'Hydra Facial.',
      'Oxygeno Facial.',
      'Ice & Fire Facial.',
      'Japanese Vitamin Glow Facial.',
      'Pumpkin Peel.',
      'Mandelic, Azelaic and other chemical peels.',
      'Microdermabrasion.',
    ],
    paragraphs: [],
    note: 'The type of facial or peel should be selected according to the skin concern, sensitivity, medical history and current skin care routine. Different procedures involve different levels of irritation and recovery, so they should not be booked solely on the basis of an advertised package.',
  },
  {
    id: 'facial-aesthetics',
    code: '05',
    title: 'Facial Aesthetic Treatments',
    intro:
      "Patients interested in facial aesthetic care may wish to enquire about services such as skin boosters, botulinum toxin treatments, dermal fillers and HIFU, where appropriate. A clinician should assess the patient's concerns and explain:",
    bullets: [
      'Whether the proposed treatment is suitable.',
      'The expected changes and limitations.',
      'Potential complications and alternatives.',
      'Recovery and follow-up requirements.',
    ],
    paragraphs: [],
    note: 'Injectable treatments carry medical risks and require appropriately qualified, experienced professionals. They should not be considered routine beauty services or undertaken without an informed clinical consultation.',
  },
  {
    id: 'other-concerns',
    code: '06',
    title: 'Other Skin and Aesthetic Concerns',
    intro:
      'Patients may also discuss treatment options for skin tags, moles, warts and other concerns. The clinician may recommend further evaluation before treatment or refer the patient for additional care where appropriate.',
    bullets: [],
    paragraphs: [],
    note: 'Not every concern requires an aesthetic procedure. An assessment is essential to determine appropriate next steps.',
  },
] as const;
const PREP_STEPS = [
  {
    num: '1',
    title: 'Identify Your Main Concerns',
    intro:
      'Make a clear list of your skin, hair or aesthetic concerns and explain when they began. Consider documenting:',
    bullets: [
      'The areas of concern.',
      'Previous symptoms or changes.',
      'Treatments already tried.',
      'Any irritation or unexpected reactions.',
      'Your goals and expectations.',
    ],
    footer:
      'Photographs may help communicate changes over time, but they do not replace an in-person clinical assessment.',
  },
  {
    num: '2',
    title: 'Collect Relevant Medical and Treatment Records',
    intro:
      'Bring information that may assist the treating professional in understanding your health and treatment history. This may include:',
    bullets: [
      'Previous dermatology consultation reports.',
      'Relevant diagnostic or laboratory reports.',
      'Details of previous aesthetic procedures.',
      'A list of current medications and supplements.',
      'Known allergies and previous reactions.',
      'Details of your current skin care routine.',
    ],
    footer: 'Additional examination or investigations may be recommended during your consultation.',
  },
  {
    num: '3',
    title: 'Discuss Your Travel Schedule',
    intro:
      'Inform AI SKIN about your anticipated arrival and departure dates, the length of your stay and your ability to attend follow-up appointments.',
    bullets: [],
    footer:
      'Some procedures have minimal interruption to everyday activities, while others require a period of recovery or additional sessions. Do not assume that all procedures can be arranged immediately before an international flight.',
  },
  {
    num: '4',
    title: 'Understand the Proposed Treatment',
    intro: 'Before agreeing to a procedure, ask the clinician to explain:',
    bullets: [
      'Why the procedure is being considered.',
      'The expected number of sessions.',
      'Possible benefits, limitations and risks.',
      'Preparation and aftercare instructions.',
      'Recovery time and travel considerations.',
      'Alternative treatment options.',
    ],
    footer:
      'Do not change prescribed medication or begin new treatment products in preparation for a procedure unless instructed by your clinician.',
  },
  {
    num: '5',
    title: 'Plan for Follow-Up Care',
    intro:
      'Discuss how post-treatment reviews will be arranged, especially if you are returning overseas shortly after treatment.',
    bullets: [],
    footer:
      'Ask for relevant treatment records and written aftercare instructions, and clarify who to contact if you experience an unexpected reaction after leaving India.',
  },
] as const;

const CONSULTATION_STEPS = [
  {
    step: 'Step 1',
    title: 'Medical and Treatment History',
    description:
      'The clinician reviews your concerns, relevant health history, current medications, allergies and previous aesthetic or dermatological procedures.',
  },
  {
    step: 'Step 2',
    title: 'Skin, Hair or Scalp Assessment',
    description:
      'The relevant areas are examined to understand the nature of the concern. Further assessment or investigations may be recommended where indicated.',
  },
  {
    step: 'Step 3',
    title: 'Treatment Options and Suitability',
    description:
      'Based on the assessment, the clinician explains possible treatment options, alternatives, anticipated outcomes, limitations and risks.',
  },
  {
    step: 'Step 4',
    title: 'Personalised Treatment Planning',
    description:
      'A proposed plan may include the treatment type, appointment requirements, estimated costs, preparation and expected recovery. The schedule should be considered alongside your travel dates and availability.',
  },
  {
    step: 'Step 5',
    title: 'Treatment and Follow-Up',
    description:
      'Treatment proceeds only after the patient understands the proposed procedure and provides informed consent. Appropriate aftercare and follow-up arrangements should be discussed according to clinical requirements.',
  },
] as const;

const COST_FACTORS = [
  {
    factor: 'Treatment type',
    influence:
      'Different procedures involve different equipment, products and clinical requirements.',
  },
  {
    factor: 'Area being treated',
    influence: 'The size and number of treatment areas may affect the estimate.',
  },
  {
    factor: 'Clinical complexity',
    influence: 'More complex concerns may require additional assessment or procedures.',
  },
  {
    factor: 'Number of sessions',
    influence: 'A treatment course may involve multiple appointments.',
  },
  {
    factor: 'Products and technology',
    influence: 'The equipment, consumables or injectable products involved may influence pricing.',
  },
  {
    factor: 'Diagnostic requirements',
    influence: 'Additional examinations or investigations may be charged separately.',
  },
  {
    factor: 'Follow-up care',
    influence: 'Additional sessions, reviews or ongoing care may affect the total cost.',
  },
] as const;

const COST_QUESTIONS = [
  'What is included in the treatment estimate?',
  'Is the initial consultation charged separately?',
  'How many appointments may be required?',
  'Are any additional tests or products necessary?',
  'Are post-treatment reviews included?',
  'Could the plan or cost change following further assessment?',
] as const;

const TREATMENT_TIMELINES = [
  {
    category: 'Skin or hair consultation',
    consideration:
      'Appointment duration depends on the assessment and any recommended investigations.',
  },
  {
    category: 'Medi facials and selected superficial peels',
    consideration:
      'Scheduling and recovery depend on the specific procedure and skin response.',
  },
  {
    category: 'Microneedling',
    consideration:
      'Some patients may require a series of appointments; recovery depends on the technique and individual response.',
  },
  {
    category: 'Laser hair removal',
    consideration: 'Generally involves multiple sessions scheduled at appropriate intervals.',
  },
  {
    category: 'Fractional CO2 and other laser treatments',
    consideration:
      'Recovery and review arrangements vary with the procedure and treatment intensity.',
  },
  {
    category: 'Hair and scalp treatments',
    consideration:
      'Treatment courses and monitoring requirements depend on the underlying concern.',
  },
  {
    category: 'Facial aesthetic procedures',
    consideration:
      'Appointment, observation and follow-up requirements depend on the specific procedure.',
  },
] as const;

const TEAM_ENQUIRY_POINTS = [
  "The treating professional's qualifications and registration.",
  'Experience with the proposed treatment and similar skin or hair concerns.',
  'Who will perform or supervise the procedure.',
  'How risks and complications are managed.',
  'How follow-up care will be provided.',
] as const;

const AFTERCARE_CARDS = [
  {
    title: 'Follow Your Individual Aftercare Plan',
    paragraphs: [
      "Follow the written instructions provided for your specific procedure, including guidance on skin care, sun protection, medication and any temporary activity restrictions.",
      'Avoid introducing new products or additional cosmetic procedures without discussing them with your treating clinician.',
    ],
    urgent: false,
  },
  {
    title: 'Attend Recommended Reviews',
    paragraphs: [
      'Some procedures require follow-up to evaluate recovery, treatment response or the need for additional care. Include sufficient time for any necessary reviews when planning your travel.',
    ],
    urgent: false,
  },
  {
    title: 'Understand When to Seek Medical Attention',
    paragraphs: [
      'Ask your clinician which post-treatment reactions are expected and which symptoms require medical attention.',
      'Seek prompt medical care for severe or worsening symptoms, such as intense pain, rapidly increasing swelling, fever or signs of infection. Sudden visual changes, difficulty breathing or other serious symptoms require emergency medical attention.',
    ],
    urgent: true,
  },
  {
    title: 'Arrange Ongoing Care After Returning Overseas',
    paragraphs: [
      'If further monitoring is necessary, discuss how ongoing care can be coordinated with an appropriate medical professional in your home country.',
      'Keep relevant treatment records, product information where applicable and written aftercare instructions for future reference.',
    ],
    urgent: false,
  },
] as const;

const WHY_DISCUSS_POINTS = [
  'Skin, hair and aesthetic treatment options.',
  'Clinical assessment and individual suitability.',
  'Available laser, medi facial and other aesthetic services.',
  'The anticipated number of treatment sessions.',
  'Estimated costs and recovery considerations.',
  'Appointment availability based on travel dates.',
  'Post-treatment guidance and follow-up arrangements.',
] as const;

const NRI_FAQS = [
  {
    q: '1. Can NRIs arrange skin and hair treatments during a visit to India?',
    a: 'Yes, overseas patients can enquire about consultations and treatment availability during a visit. Whether a particular procedure is suitable depends on individual assessment, appointment availability and the time available for recovery and follow-up.',
  },
  {
    q: '2. Can I complete an aesthetic treatment during a short stay?',
    a: 'Some services may be arranged during a short stay, while others require multiple sessions or a longer recovery period. Discuss your travel dates with the clinician before confirming treatment.',
  },
  {
    q: '3. Which treatments are available at AI SKIN?',
    a: "AI SKIN's service categories include skin rejuvenation, hair and scalp care, laser treatments, medi facials, chemical peels and facial aesthetic treatments. Confirm current service availability and suitability during your consultation.",
  },
  {
    q: '4. Can I have laser hair removal during my trip?',
    a: 'Laser hair removal may be considered during your visit following clinical assessment. It generally requires multiple sessions, so discuss how future appointments may be arranged.',
  },
  {
    q: '5. Should I bring my previous skin and hair treatment records?',
    a: 'Yes. Previous reports, medication details, allergies and information about earlier procedures can assist the clinician in assessing your concerns and discussing treatment options.',
  },
  {
    q: '6. How much do aesthetic treatments cost in India?',
    a: 'Costs vary by procedure, treatment area, clinical requirements, products and the number of sessions. Request a personalised estimate after assessment.',
  },
  {
    q: '7. Are skin and hair treatments suitable for everyone?',
    a: 'No. Suitability varies according to the concern, skin or hair characteristics, medical history, medications and other factors. A clinician should assess these before recommending treatment.',
  },
  {
    q: '8. Can I book multiple aesthetic procedures during the same visit?',
    a: 'This depends on the procedures involved and your individual circumstances. Certain treatments may need to be spaced apart or avoided in combination. Discuss safety, scheduling and recovery with the treating clinician.',
  },
  {
    q: '9. Will I need follow-up appointments after returning overseas?',
    a: 'Some procedures require additional sessions or ongoing monitoring. Before treatment, ask about the recommended follow-up schedule and how further care can be arranged after your return.',
  },
  {
    q: '10. How can I book a consultation at AI SKIN?',
    a: "Contact AI SKIN using the clinic's official contact details or appointment enquiry form. Share your main concerns, intended arrival and departure dates, and preferred appointment schedule so availability can be discussed.",
  },
] as const;
export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeSidebarId, setActiveSidebarId] = useState<string>('overview');
  const [activeCategoryId, setActiveCategoryId] = useState<string>(TREATMENT_CATEGORIES_DATA[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const pageRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);
  const introImageRef = useRef<HTMLDivElement>(null);
  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref();


  useEffect(() => {
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.services-hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (heroPortraitRef.current) {
        gsap.fromTo(
          heroPortraitRef.current,
          { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0, scale: 1.03 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
          },
        );

        if (allowHeavyMotion) {
          gsap.to('.services-hero-parallax', {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.services-hero-section',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }

      if (introImageRef.current) {
        gsap.fromTo(
          introImageRef.current,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: introImageRef.current,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      SIDEBAR_SECTIONS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 38%',
          end: 'bottom 38%',
          onEnter: () => setActiveSidebarId(sec.id),
          onEnterBack: () => setActiveSidebarId(sec.id),
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReduced, allowHeavyMotion]);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [prefersReduced],
  );

  const handleConsultRequest = useCallback(
    (topic: string) => {
      navigate(`/contact?treatment=${encodeURIComponent(topic)}`);
    },
    [navigate],
  );

  const activeCategory =
    TREATMENT_CATEGORIES_DATA.find((c) => c.id === activeCategoryId) ??
    TREATMENT_CATEGORIES_DATA[0];

  return (
    <div ref={pageRef} className="bg-[#FCF5F2] text-[#292123] overflow-x-clip">
      <SEOHead
        title="Skin & Hair Treatments for NRIs in India | AI SKIN"
        description="Planning skin, hair or aesthetic treatments during your visit to India? Explore AI SKIN consultations, treatment options, costs, timelines and follow-up care."
        canonicalPath="/services"
      />

      {/* Architectural Hero Banner (Uses <p> so page has strictly one <h1>) */}
      <section
        aria-label="AI SKIN Overseas & NRI Aesthetic Services Header"
        className="services-hero-section relative min-h-[58svh] lg:min-h-[64svh] flex items-end overflow-hidden bg-[#451A23] text-[#FCF5F2] pt-28 pb-12 sm:pb-16"
      >
        <div
          ref={heroPortraitRef}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={CLINIC_IMAGERY.skinTexture}
            alt="AI SKIN luxury aesthetic skincare treatment and natural skin clarity"
            loading="eager"
            fetchPriority="high"
            className="services-hero-parallax h-full w-full object-cover object-[center_32%] scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(69,26,35,0.98) 0%, rgba(69,26,35,0.9) 34%, rgba(112,45,53,0.62) 56%, rgba(112,45,53,0.2) 80%, rgba(69,26,35,0.18) 100%), linear-gradient(180deg, rgba(69,26,35,0.52) 0%, rgba(69,26,35,0.06) 42%, rgba(69,26,35,0.72) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <nav
            aria-label="Breadcrumb"
            className="services-hero-fade mb-5 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1]/85"
          >
            <Link to="/" className="hover:text-[#FCF5F2] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FCF5F2]">Services</span>
          </nav>

          <p className="services-hero-fade font-sans text-xs uppercase tracking-[0.26em] text-[#F7C1C1] mb-3">
            Overseas &amp; NRI Patient Guide
          </p>

          <div className="overflow-hidden max-w-3xl">
            <p className="services-hero-line font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.03] tracking-[-0.02em] text-[#FCF5F2]">
              Skin, Hair &amp; <span className="italic text-[#F7C1C1]">Aesthetic</span> Care in
              India
            </p>
          </div>

          <div className="services-hero-fade mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('treatments-discuss')}
              variant="secondary"
              className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <span>Explore Treatments</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </MagneticButton>
            <MagneticButton
              to="/contact"
              variant="outline-light"
              className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book a Consultation</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      <ServicesMarquee variant="burgundy" />

      {/* 2-Column Mitjen-Inspired Editorial Layout */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20">
        {/* Mobile Quick-Jump Bar */}
        <div className="lg:hidden mb-8">
          <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#702D35] mb-3">
            Guide Contents
          </p>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {SIDEBAR_SECTIONS.map((sec) => {
              const isActive = activeSidebarId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`shrink-0 rounded-full px-4 py-2 font-sans text-xs transition-colors border ${
                    isActive
                      ? 'bg-[#702D35] text-[#FCF5F2] border-[#702D35]'
                      : 'bg-white text-[#292123] border-[#702D35]/20 hover:border-[#702D35]/50'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Sticky Left Sidebar */}
          <aside
            aria-label="Guide Navigation and Clinic Advisory"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-5"
          >
            <nav
              aria-label="Guide Section Directory"
              className="rounded-2xl border border-[#702D35]/15 bg-white/85 p-2.5 shadow-sm"
            >
              <div className="px-3 pt-1.5 pb-2.5 border-b border-[#702D35]/10 mb-1.5">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#702D35]">
                  In This Guide
                </span>
              </div>
              <ul className="space-y-0.5">
                {SIDEBAR_SECTIONS.map((sec) => {
                  const isActive = activeSidebarId === sec.id;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-left transition-all duration-200 ${
                          isActive
                            ? 'bg-[#702D35] text-[#FCF5F2] shadow-sm'
                            : 'text-[#292123] hover:bg-[#FAF0ED]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`font-sans text-[10px] tracking-[0.14em] ${
                              isActive ? 'text-[#F7C1C1]' : 'text-[#702D35]/60'
                            }`}
                          >
                            {sec.index}
                          </span>
                          <span className="font-sans text-[13px] font-medium">{sec.label}</span>
                        </span>
                        <ChevronRight
                          className={`h-3.5 w-3.5 transition-transform ${
                            isActive ? 'text-[#F7C1C1] translate-x-0.5' : 'text-[#702D35]/40'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="rounded-2xl bg-[#451A23] p-6 text-[#FCF5F2] shadow-md border border-[#F7C1C1]/15">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F7C1C1] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F7C1C1]" />
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                  Overseas Patient Desk
                </span>
              </div>

              <h3 className="font-serif text-xl leading-snug text-[#FCF5F2]">
                Plan Your Consultation Around Your Travel Dates
              </h3>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#FCF5F2]/80">
                Share your main concerns, intended arrival and departure dates, and treatment
                history so we can discuss appointment availability.
              </p>

              <div className="mt-4 pt-4 border-t border-[#F7C1C1]/15">
                <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#F7C1C1]/80">
                  Clinic Direct Line
                </span>
                <a
                  href={`tel:${CLINIC_INFO.phoneHref}`}
                  className="mt-1 inline-flex items-center gap-2 font-serif text-lg text-[#FCF5F2] hover:text-[#F7C1C1] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F7C1C1]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleConsultRequest('NRI / Overseas Patient Consultation')}
                className="mt-5 w-full rounded-full bg-[#F7C1C1] px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#451A23] transition-colors hover:bg-[#FCF5F2]"
              >
                Book a Consultation
              </button>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <main className="lg:col-span-8 space-y-16 sm:space-y-20">
            {/* Section 01: H1 & Introduction */}
            <section id="overview" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  01 · Complete Overseas Guide
                </span>
              </div>

              <h1 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.015em] text-[#292123]">
                Planning Skin, Hair and Aesthetic Treatments in India:{' '}
                <span className="italic text-[#702D35]">
                  A Complete Guide for Overseas Patients
                </span>
              </h1>

              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/85">
                <p>
                  Planning aesthetic treatments while visiting India requires careful preparation,
                  particularly for people travelling from another country. Whether you are a
                  non-resident Indian (NRI), an overseas Indian or an international visitor,
                  understanding the available treatment options, consultation requirements and
                  recovery considerations can help you make informed decisions during your stay.
                </p>
                <p className="text-[#5C494E]">
                  AI SKIN is a skin, hair and aesthetic clinic offering consultations for a range of
                  skin, hair and aesthetic concerns. Its treatment services include skin
                  rejuvenation procedures, hair care, aesthetic laser treatments, medi facials and
                  selected facial aesthetic procedures.
                </p>
                <p className="text-[#5C494E]">
                  This guide explains what overseas patients should consider before arranging a
                  consultation, how to prepare for treatment and why an individual assessment is
                  important before proceeding with any aesthetic procedure.
                </p>
              </div>

              {/* Image 2 of 3 */}
              <div className="mt-9 relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 w-2/5 h-2/5 border-t border-l border-[#702D35]/40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-2/5 h-2/5 border-b border-r border-[#C88D94]/60"
                />
                <div
                  ref={introImageRef}
                  className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl bg-[#F3E5E2]"
                >
                  <img
                    src={CLINIC_IMAGERY.facialGlow}
                    alt="Clinical skin assessment and aesthetic care at AI SKIN"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </section>

            {/* Section 02: Why Consider Treatment During a Visit to India? */}
            <section id="why-india" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  02 · Key Considerations
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Why Consider Skin, Hair and Aesthetic Treatment{' '}
                <span className="italic text-[#702D35]">During a Visit to India?</span>
              </h2>

              <div className="mt-4 space-y-3.5 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                <p>
                  Choosing an aesthetic clinic involves more than comparing the cost of treatments.
                  Patients should consider the qualifications of the treating professional, the
                  suitability of the procedure, communication, clinical standards, appointment
                  availability and recovery requirements.
                </p>
                <p>
                  A trip to India may provide an opportunity for overseas Indians and international
                  visitors to discuss skin and hair concerns with a clinician, particularly when
                  they already have family commitments or other reasons to visit.
                </p>
              </div>

              <div className="mt-7 rounded-2xl border border-[#702D35]/15 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-xl text-[#292123] mb-4">
                  Important considerations include:
                </h3>
                <ul className="space-y-3.5">
                  {WHY_INDIA_CONSIDERATIONS.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#702D35] text-[#FCF5F2]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>
                        <strong className="text-[#292123]">{item.title}:</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#D4AF7A]/50 bg-[#FAF0ED] px-5 py-4">
                <Info className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#292123]">
                  Treatment decisions should always be based on individual suitability and safety
                  rather than cost or travel convenience alone.
                </p>
              </div>
            </section>

            {/* Section 03: Interactive Treatment Categories Tab Explorer */}
            <section id="treatments-discuss" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  03 · Available Service Categories
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Skin, Hair and Aesthetic Treatments{' '}
                <span className="italic text-[#702D35]">
                  Overseas Patients Can Discuss at AI SKIN
                </span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                The appropriate treatment depends on the patient&apos;s specific concerns, medical
                history, previous procedures, skin type, examination findings and expectations. The
                following are categories of services that patients may wish to explore.
              </p>

              {/* Category Tabs + Active Detail Card */}
              <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                <div
                  role="tablist"
                  aria-label="Service Categories"
                  className="md:col-span-5 flex flex-col justify-between gap-2"
                >
                  {TREATMENT_CATEGORIES_DATA.map((cat) => {
                    const isActive = cat.id === activeCategoryId;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all border ${
                          isActive
                            ? 'bg-[#702D35] text-[#FCF5F2] border-[#702D35] shadow-sm'
                            : 'bg-white text-[#292123] border-[#702D35]/15 hover:border-[#702D35]/40'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-sans text-[11px] tracking-[0.14em] ${
                              isActive ? 'text-[#F7C1C1]' : 'text-[#702D35]/60'
                            }`}
                          >
                            {cat.code}
                          </span>
                          <span className="font-sans text-xs sm:text-[13px] font-medium">
                            {cat.title}
                          </span>
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#F7C1C1]' : 'text-[#702D35]/40'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  className="md:col-span-7 md:h-[348px] flex flex-col justify-between rounded-2xl border border-[#702D35]/15 border-l-4 border-l-[#702D35] bg-white p-5 sm:p-6 shadow-sm"
                >
                  <div className="min-h-0 overflow-y-auto pr-1">
                    <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#702D35]">
                      Category {activeCategory.code}
                    </span>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#292123] leading-snug">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                      {activeCategory.intro}
                    </p>

                    {activeCategory.bullets.length > 0 && (
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                        {activeCategory.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 font-sans text-xs text-[#292123]/90"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#702D35] mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeCategory.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="mt-2.5 font-sans text-xs leading-relaxed text-[#5C494E]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="mt-3 shrink-0 rounded-xl bg-[#FAF0ED] px-4 py-3 border border-[#702D35]/15">
                    <p className="font-sans text-[11px] sm:text-xs leading-relaxed text-[#292123]">
                      {activeCategory.note}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            {/* Section 04: How to Prepare Before Travelling to India */}
            <section id="prepare-travel" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  04 · Pre-Travel Checklist
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                How to Prepare for Skin and Aesthetic Treatments{' '}
                <span className="italic text-[#702D35]">Before Travelling to India</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                Preparing ahead of your visit can help reduce scheduling difficulties and support a
                well-organised consultation.
              </p>

              <div className="mt-6 flex items-center justify-between md:hidden font-sans text-[11px] uppercase tracking-[0.18em] text-[#702D35]/75">
                <span>Swipe to explore</span>
                <span>01 — 05</span>
              </div>

              <div className="mt-3 md:mt-7 flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-3 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:block md:space-y-5">
                {PREP_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="w-[84vw] max-w-[360px] shrink-0 snap-center flex flex-col justify-between md:w-auto md:max-w-none rounded-2xl border border-[#702D35]/15 bg-white p-5 sm:p-7 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#702D35] font-sans text-xs font-semibold text-[#FCF5F2]">
                          {step.num}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                          {step.num}. {step.title}
                        </h3>
                      </div>
                      <p className="mt-3 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                        {step.intro}
                      </p>
                      {step.bullets.length > 0 && (
                        <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {step.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 font-sans text-xs sm:text-[13px] text-[#292123]/85"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#702D35] mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p className="mt-4 pt-3.5 border-t border-[#702D35]/10 font-sans text-xs leading-relaxed text-[#702D35]">
                      {step.footer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 05: What Happens During a Consultation at AI SKIN? */}
            <section id="consultation-steps" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  05 · In-Clinic Process
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Happens During a Consultation{' '}
                <span className="italic text-[#702D35]">at AI SKIN?</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                A consultation provides an opportunity for the treating professional to understand
                your concerns and assess possible treatment options.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CONSULTATION_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    className={`rounded-2xl border border-[#702D35]/15 p-6 shadow-sm ${
                      idx === CONSULTATION_STEPS.length - 1
                        ? 'sm:col-span-2 bg-[#FAF0ED]/80'
                        : 'bg-white'
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#702D35]/10 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#702D35]">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-xl text-[#292123]">
                      {item.step} – {item.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 06: Treatment Costs in India */}
            <section id="treatment-costs" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  06 · Pricing &amp; Estimates
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Skin, Hair and Aesthetic Treatment Costs in India:{' '}
                <span className="italic text-[#702D35]">What Influences the Price?</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                Aesthetic treatment costs depend on the procedure and individual requirements. An
                assessment is necessary before a clinic can provide a meaningful estimate.
              </p>

              <div className="mt-6 rounded-2xl border border-[#702D35]/15 bg-white shadow-sm overflow-hidden">
                <table className="w-full table-fixed text-left border-collapse">
                  <thead>
                    <tr className="bg-[#451A23] text-[#FCF5F2]">
                      <th className="w-[38%] sm:w-1/3 py-3 px-3 sm:py-3.5 sm:px-5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold align-top">
                        Cost factor
                      </th>
                      <th className="w-[62%] sm:w-2/3 py-3 px-3 sm:py-3.5 sm:px-5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold align-top">
                        How it can influence the treatment cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#702D35]/10 font-sans text-[11px] sm:text-[13px] leading-relaxed">
                    {COST_FACTORS.map((row) => (
                      <tr key={row.factor} className="hover:bg-[#FAF0ED]/60 transition-colors">
                        <td className="py-3 px-3 sm:py-4 sm:px-5 font-semibold text-[#292123] align-top break-words">
                          {row.factor}
                        </td>
                        <td className="py-3 px-3 sm:py-4 sm:px-5 text-[#5C494E] align-top break-words">
                          {row.influence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 rounded-2xl border border-[#702D35]/15 bg-[#FAF0ED]/70 p-6 sm:p-7">
                <h3 className="font-serif text-xl text-[#292123] mb-3.5">
                  Questions to Ask Before Confirming Treatment
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {COST_QUESTIONS.map((q) => (
                    <li
                      key={q}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-[13px] text-[#292123]/85"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 pt-3.5 border-t border-[#702D35]/15 font-sans text-xs text-[#702D35] font-medium">
                  Request an individual estimate rather than relying solely on advertised package
                  prices.
                </p>
              </div>
            </section>

            {/* Section 07: How Long Do Treatments Take? */}
            <section id="treatment-timelines" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  07 · Travel Timelines
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                How Long Do Skin, Hair and Aesthetic{' '}
                <span className="italic text-[#702D35]">Treatments Take?</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                Treatment duration varies according to the procedure, treatment area, individual
                health and recovery requirements. Overseas patients should consider the complete
                treatment timeline rather than the duration of a single session.
              </p>

              <div className="mt-6 rounded-2xl border border-[#702D35]/15 bg-white shadow-sm overflow-hidden">
                <table className="w-full table-fixed text-left border-collapse">
                  <thead>
                    <tr className="bg-[#451A23] text-[#FCF5F2]">
                      <th className="w-[38%] sm:w-2/5 py-3 px-3 sm:py-3.5 sm:px-5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold align-top">
                        Treatment category
                      </th>
                      <th className="w-[62%] sm:w-3/5 py-3 px-3 sm:py-3.5 sm:px-5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold align-top">
                        General scheduling considerations
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#702D35]/10 font-sans text-[11px] sm:text-[13px] leading-relaxed">
                    {TREATMENT_TIMELINES.map((row) => (
                      <tr key={row.category} className="hover:bg-[#FAF0ED]/60 transition-colors">
                        <td className="py-3 px-3 sm:py-4 sm:px-5 font-semibold text-[#292123] align-top break-words">
                          {row.category}
                        </td>
                        <td className="py-3 px-3 sm:py-4 sm:px-5 text-[#5C494E] align-top break-words">
                          {row.consideration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#D4AF7A]/50 bg-white px-5 py-4">
                <Info className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#5C494E]">
                  These are general planning considerations, not guaranteed durations or recovery
                  times. Ask your clinician for a personalised treatment and travel schedule.
                </p>
              </div>
            </section>

            {/* Section 08: Meet the Clinical Team at AI SKIN */}
            <section id="clinical-team" className="scroll-mt-28">
              <div className="rounded-2xl bg-[#451A23] p-7 sm:p-10 text-[#FCF5F2] shadow-md">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                  08 · Clinical Transparency
                </span>
                <h2 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-[#FCF5F2]">
                  Meet the Clinical Team <span className="italic text-[#F7C1C1]">at AI SKIN</span>
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#FCF5F2]/85">
                  Choosing an aesthetic clinic includes understanding the qualifications and
                  relevant experience of the professionals who will assess and perform your
                  treatment. Before proceeding, patients should enquire about:
                </p>

                <ul className="mt-5 space-y-2.5">
                  {TEAM_ENQUIRY_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm text-[#FCF5F2]/90"
                    >
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-5 border-t border-[#F7C1C1]/15 font-sans text-xs sm:text-sm leading-relaxed text-[#F7C1C1]">
                  At AI SKIN, patients can discuss their treatment goals and concerns during a
                  consultation and obtain guidance on appropriate next steps.
                </p>
              </div>
            </section>

            {/* Section 09: Aftercare and Follow-Up for Overseas Aesthetic Patients */}
            <section id="aftercare-followup" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  09 · Continuity of Care
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Aftercare and Follow-Up for{' '}
                <span className="italic text-[#702D35]">Overseas Aesthetic Patients</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                Aesthetic care extends beyond the procedure itself. Following the clinician&apos;s
                instructions and making arrangements for recommended reviews are important parts of
                treatment.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {AFTERCARE_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className={`rounded-2xl border p-6 shadow-sm ${
                      card.urgent
                        ? 'border-[#702D35]/35 bg-[#FAF0ED]'
                        : 'border-[#702D35]/15 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {card.urgent && (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-[#702D35]" />
                      )}
                      <h3 className="font-serif text-xl text-[#292123] leading-snug">
                        {card.title}
                      </h3>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {card.paragraphs.map((p) => (
                        <p
                          key={p}
                          className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#5C494E]"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Why Discuss Your Requirements with AI SKIN + Clinic Interior (Image 3 of 3) */}
            <section id="why-aiskin" className="scroll-mt-28">
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Why Discuss Your Skin, Hair and Aesthetic Requirements{' '}
                <span className="italic text-[#702D35]">with AI SKIN?</span>
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#5C494E]">
                Selecting an aesthetic clinic involves evaluating its service suitability, the
                treating professional&apos;s qualifications and the clarity of the recommended care
                plan. Patients considering AI SKIN can enquire about:
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl border border-[#702D35]/15 bg-white p-6 sm:p-8 shadow-sm">
                <div className="md:col-span-7 space-y-3">
                  <ul className="space-y-2.5">
                    {WHY_DISCUSS_POINTS.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#292123]/85"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-3 border-t border-[#702D35]/10 font-sans text-xs leading-relaxed text-[#702D35]">
                    A consultation is the appropriate starting point for discussing your concerns
                    and understanding which treatments, if any, may be suitable for you.
                  </p>
                </div>

                {/* Image 3 of 3 */}
                <div className="md:col-span-5">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#F3E5E2]">
                    <img
                      src={CLINIC_IMAGERY.clinicInterior}
                      alt="AI SKIN clinic interior and consultation reception"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 10: NRI FAQs (1–10) */}
            <section id="nri-faqs" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  10 · Frequently Asked Questions
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Frequently Asked Questions About Skin, Hair and Aesthetic Treatments{' '}
                <span className="italic text-[#702D35]">for Overseas Patients</span>
              </h2>

              <div className="mt-6 space-y-3">
                {NRI_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-[#702D35]/15 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-[#FAF0ED]/60 transition-colors"
                      >
                        <h3 className="font-serif text-base sm:text-lg text-[#292123]">
                          {faq.q}
                        </h3>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#702D35] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-1 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E] border-t border-[#702D35]/10">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Plan Your Consultation Summary Box */}
            <section id="plan-consultation" className="scroll-mt-28">
              <div className="rounded-2xl border border-[#702D35]/20 bg-[#FAF0ED] p-6 sm:p-8">
                <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.3rem)] leading-tight text-[#292123]">
                  Plan Your Skin, Hair and Aesthetic Consultation{' '}
                  <span className="italic text-[#702D35]">at AI SKIN</span>
                </h2>
                <div className="mt-4 space-y-3 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                  <p>
                    If you are planning a visit to India and would like to explore skin, hair or
                    aesthetic care, begin with an individual consultation to understand your
                    concerns, available options and treatment requirements.
                  </p>
                  <p>
                    At AI SKIN, you can enquire about skin, hair, laser and aesthetic services and
                    discuss the appropriate next steps following a clinical assessment.
                  </p>
                  <p>
                    When making an enquiry, share your treatment history, concerns and travel
                    schedule to help plan your appointment.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-white p-5 border border-[#702D35]/10 font-sans text-xs sm:text-[13px]">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                      Clinic
                    </span>
                    <strong className="text-[#292123]">
                      AI SKIN – Skin, Hair &amp; Aesthetic Clinic
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                      Phone Number
                    </span>
                    <a
                      href={`tel:${CLINIC_INFO.phoneHref}`}
                      className="font-semibold text-[#292123] hover:text-[#702D35]"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div className="sm:col-span-2 flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#702D35]">
                        Address
                      </span>
                      <span className="text-[#5C494E]">
                        {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <MagneticButton
                    onClick={() => handleConsultRequest('NRI / Overseas Patient Consultation')}
                    variant="primary"
                    className="px-7 py-3.5 text-xs uppercase tracking-[0.18em]"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book a Consultation</span>
                  </MagneticButton>
                </div>
              </div>
            </section>

            {/* Medical Disclaimer */}
            <section
              aria-label="Medical Disclaimer"
              className="rounded-2xl border border-[#702D35]/15 bg-white p-6 sm:p-7"
            >
              <h2 className="font-serif text-lg text-[#292123]">Medical Disclaimer</h2>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#5C494E]">
                The information in this article is intended for general educational purposes and is
                not a substitute for individual medical advice, diagnosis or treatment. Aesthetic
                and dermatological procedures may involve risks, and suitability, costs, expected
                outcomes and recovery periods vary between individuals. Consult an appropriately
                qualified medical professional before undertaking any procedure.
              </p>
            </section>
          </main>
        </div>
      </div>

    </div>
  );
};

export default ServicesPage;
