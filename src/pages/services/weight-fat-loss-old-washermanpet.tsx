import { useEffect, useRef, useState, useCallback } from 'react';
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
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SEOHead } from '../../components/ui/SEOHead';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { ServicesMarquee } from '../../components/services/ServicesMarquee';
import { CLINIC_INFO } from '../../data/clinicInfo';
import { CLINIC_IMAGERY } from '../../data/treatments';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

const SIDEBAR_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'what-is-management', index: '02', label: 'Weight vs Fat Loss' },
  { id: 'causes-weight-gain', index: '03', label: 'Causes & Belly Fat' },
  { id: 'body-assessment', index: '04', label: 'Assessment' },
  { id: 'healthy-approaches', index: '05', label: 'Approaches' },
  { id: 'who-benefits', index: '06', label: 'Who Benefits' },
  { id: 'consultation-steps', index: '07', label: 'Consultation Steps' },
  { id: 'rapid-loss-risks', index: '08', label: 'Risks & Maintenance' },
  { id: 'visit-aiskin', index: '09', label: 'AISKIN Old Washermanpet' },
  { id: 'service-faqs', index: '10', label: 'FAQs (1–10)' },
] as const;

const INFLUENCING_FACTORS = [
  'Daily food intake and nutritional habits.',
  'Physical activity and muscle mass.',
  'Sleep quality and stress.',
  'Hormonal and metabolic health.',
  'Family history and genetic factors.',
  'Certain medical conditions and medications.',
] as const;

const WEIGHT_GAIN_CAUSES = [
  {
    code: '01',
    title: 'Eating Habits and Nutrition',
    text: 'Frequent consumption of energy-dense foods, sugary beverages, oversized portions and highly processed meals can contribute to excess energy intake.',
  },
  {
    code: '02',
    title: 'Limited Physical Activity',
    text: 'A sedentary routine and insufficient movement can reduce daily energy expenditure and affect muscle health.',
  },
  {
    code: '03',
    title: 'Hormonal and Metabolic Conditions',
    text: 'Conditions such as hypothyroidism and polycystic ovary syndrome (PCOS) may contribute to weight-related difficulties in some individuals. Medical assessment helps determine whether an underlying condition is involved.',
  },
  {
    code: '04',
    title: 'Sleep and Stress',
    text: 'Inadequate sleep and ongoing stress can influence appetite, food choices and daily activity patterns.',
  },
  {
    code: '05',
    title: 'Medication and Family History',
    text: 'Some medicines may affect body weight. Genetic factors and family history can also influence an individual’s likelihood of developing excess weight. Weight gain should therefore be assessed in its wider health context rather than attributed to one cause alone.',
  },
] as const;

const ABDOMINAL_RISKS = [
  'Type 2 diabetes.',
  'High blood pressure.',
  'Abnormal cholesterol levels.',
  'Fatty liver disease.',
  'Cardiovascular disease.',
  'Certain joint and mobility concerns.',
] as const;

const ASSESSMENT_METHODS = [
  {
    code: '01',
    title: 'Body Mass Index (BMI)',
    text: 'BMI = Weight in kilograms ÷ Height in metres². BMI is a screening measurement. It does not directly measure body fat or distinguish between muscle and fat.',
  },
  {
    code: '02',
    title: 'Waist Circumference',
    text: 'Waist circumference helps assess abdominal fat distribution and can provide additional information about metabolic risk.',
  },
  {
    code: '03',
    title: 'Body Composition',
    text: 'Where appropriate, body-composition measurements may estimate body-fat percentage, lean mass and other components. Results depend on the measurement method and should be interpreted in context.',
  },
  {
    code: '04',
    title: 'Medical History',
    text: 'A healthcare professional may review previous weight changes, medical conditions, medications, family history, sleep and eating habits.',
  },
  {
    code: '05',
    title: 'Laboratory Investigations',
    text: 'Depending on individual risk factors, investigations may include blood glucose, HbA1c, lipid profile or thyroid function tests. Testing should be based on clinical indications.',
  },
] as const;

const NUTRITION_TIPS = [
  'Including vegetables and fruits in daily meals.',
  'Eating adequate protein-rich foods and pulses.',
  'Choosing whole grains and fibre-rich foods.',
  'Managing portion sizes.',
  'Limiting frequent consumption of sugary drinks and highly processed foods.',
  'Maintaining adequate hydration.',
] as const;

const CONSULTATION_STEPS = [
  {
    step: '01',
    title: 'Step 1: Discussing Your Health Goals',
    text: 'The healthcare professional reviews the patient’s concerns, previous weight changes, lifestyle and personal goals.',
  },
  {
    step: '02',
    title: 'Step 2: Reviewing Medical History',
    text: 'Relevant conditions, medication use, family history, sleep patterns and previous treatment experiences are considered.',
  },
  {
    step: '03',
    title: 'Step 3: Assessing Weight and Body Composition',
    text: 'Depending on clinical requirements, the assessment may include BMI, waist circumference and body-composition measurements.',
  },
  {
    step: '04',
    title: 'Step 4: Identifying Relevant Health Factors',
    text: 'Further examination or laboratory investigations may be recommended when symptoms or medical history indicate a need.',
  },
  {
    step: '05',
    title: 'Step 5: Discussing Appropriate Options',
    text: 'The clinician explains relevant lifestyle measures, possible medical interventions or specialist referrals, including their benefits, limitations and risks.',
  },
  {
    step: '06',
    title: 'Step 6: Monitoring Progress',
    text: 'Follow-up assessment can help evaluate changes in weight, waist measurements, health indicators and lifestyle habits over time.',
  },
] as const;

const FAQS = [
  {
    q: '1. What should I look for in a weight loss centre in Old Washermanpet?',
    a: 'Look for a healthcare provider that offers appropriate health assessment, transparent treatment information, qualified medical supervision where required and individualised guidance. Confirm the provider’s actual services before booking.',
  },
  {
    q: '2. What is the difference between weight loss and fat loss?',
    a: 'Weight loss refers to a reduction in total body weight, which may include fat, water and muscle. Fat loss specifically refers to reducing body fat while preserving healthy lean muscle mass as much as possible.',
  },
  {
    q: '3. How is abdominal fat assessed?',
    a: 'Abdominal fat can be assessed using waist circumference and other body-composition measurements where appropriate. These findings help healthcare professionals evaluate potential metabolic health risks.',
  },
  {
    q: '4. Can hormonal conditions contribute to weight gain?',
    a: 'Yes. Conditions such as hypothyroidism and PCOS may contribute to weight-related difficulties in some individuals. A healthcare professional can review symptoms and recommend relevant investigations.',
  },
  {
    q: '5. Does exercise help reduce body fat?',
    a: 'Regular physical activity supports energy balance, cardiovascular health and muscle function. Combining aerobic activity with suitable resistance exercise can support overall body composition.',
  },
  {
    q: '6. Are fat-loss treatments suitable for everyone?',
    a: 'No. Suitability depends on the type of treatment, medical history, health conditions and individual goals. A clinical assessment is important before considering medicines or aesthetic procedures.',
  },
  {
    q: '7. Can abdominal fat be reduced through targeted exercises?',
    a: 'Exercises can strengthen abdominal muscles, but they cannot reliably remove fat from one specific body area. Overall fat reduction involves broader lifestyle and health factors.',
  },
  {
    q: '8. Is rapid weight loss safe?',
    a: 'Rapid weight loss through extreme dieting or unsupervised slimming products can lead to dehydration, nutritional deficiencies and muscle loss. A sustainable approach is generally preferable.',
  },
  {
    q: '9. When should I seek medical advice about unexplained weight gain?',
    a: 'Consider medical assessment if weight gain is persistent, unexplained or accompanied by symptoms such as unusual fatigue, menstrual changes or other health concerns.',
  },
  {
    q: '10. Where can I enquire about weight and fat loss services in Old Washermanpet?',
    a: 'You can contact AISKIN Aesthetic & Anti-Aging – Skin and Hair Clinic, Old Washermanpet, Chennai, to confirm whether weight-management or fat-loss consultations are currently available.',
  },
] as const;

export default function WeightFatLossOldWashermanpetPage() {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);

  const [activeSidebarId, setActiveSidebarId] = useState<string>('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { prefersReduced, allowHeavyMotion } = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-hero-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.services-hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (allowHeavyMotion && heroPortraitRef.current) {
        gsap.to('.services-hero-parallax', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.services-hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReduced, allowHeavyMotion]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SIDEBAR_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSidebarId(id);
          });
        },
        { rootMargin: '-22% 0px -65% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSidebarId(id);
  }, []);

  const handleConsultRequest = useCallback(
    (treatmentName: string) => {
      navigate('/contact', { state: { treatment: treatmentName } });
    },
    [navigate]
  );

  return (
    <div ref={pageRef} className="bg-[#FCF5F2] text-[#292123] overflow-x-clip">
      <SEOHead
        title="Weight / Fat Loss Centres in Old Washermanpet | Weight / Fat Reduction in Old Washermanpet | Injection for Weight Loss in Old Washermanpet"
        description="Find weight and fat loss support in AISKIN Old Washermanpet, with information on body fat evaluation, healthy lifestyle habits and weight management."
        canonicalPath="/services/weight-fat-loss-old-washermanpet"
      />

      {/* Architectural Hero Banner (Uses <p> so page has strictly one <h1>) */}
      <section
        aria-label="Weight and Fat Loss Support Header"
        className="services-hero-section relative min-h-[58svh] lg:min-h-[64svh] flex items-end overflow-hidden bg-[#451A23] text-[#FCF5F2] pt-28 pb-12 sm:pb-16"
      >
        <div
          ref={heroPortraitRef}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={CLINIC_IMAGERY.bodyContouring}
            alt="AISKIN body composition and weight management consultation in Old Washermanpet"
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
            className="services-hero-fade mb-5 flex flex-wrap items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1]/85"
          >
            <Link to="/" className="hover:text-[#FCF5F2] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-[#FCF5F2] transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FCF5F2]">Weight &amp; Fat Loss</span>
          </nav>

          <p className="services-hero-fade font-sans text-xs uppercase tracking-[0.26em] text-[#F7C1C1] mb-3">
            Old Washermanpet, Chennai · Body Composition &amp; Weight Management
          </p>

          <div className="overflow-hidden max-w-3xl">
            <p className="services-hero-line font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.04] tracking-[-0.02em] text-[#FCF5F2]">
              Weight &amp; <span className="italic text-[#F7C1C1]">Fat Loss</span>{' '}
              Guidance &amp; Evaluation
            </p>
          </div>

          <div className="services-hero-fade mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('what-is-management')}
              variant="secondary"
              className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <span>Read Assessment Guide</span>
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

      {/* 2-Column Editorial Layout */}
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
                  Consultation Desk
                </span>
              </div>

              <h3 className="font-serif text-xl leading-snug text-[#FCF5F2]">
                Verify Service Availability
              </h3>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#FCF5F2]/80">
                Contact AISKIN in Old Washermanpet, Chennai to confirm whether
                weight-management or fat-loss consultations are currently available.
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
                onClick={() => handleConsultRequest('Weight / Fat Management Consultation')}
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
                  01 · Clinical Overview
                </span>
              </div>

              <h1 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.015em] text-[#292123]">
                Weight / Fat Loss Centres in{' '}
                <span className="italic text-[#702D35]">Old Washermanpet</span>
              </h1>

              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                <p>
                  Managing excess weight and body fat requires an approach that considers
                  more than diet and exercise alone. Body composition, nutritional habits,
                  physical activity, sleep, hormonal health and underlying medical
                  conditions can all influence weight. People searching for Weight / Fat
                  Loss Centres in Old Washermanpet often want professional guidance for
                  abdominal fat, excess body weight, body-shape concerns and long-term
                  weight management.
                </p>
                <p>
                  A suitable approach begins with understanding the factors contributing
                  to weight gain and assessing individual health requirements. Weight
                  management should focus on sustainable lifestyle changes, appropriate
                  medical guidance and realistic health goals rather than rapid weight
                  reduction.
                </p>
                <p>
                  AISKIN Aesthetic &amp; Anti-Aging – Skin and Hair Clinic, located in Old
                  Washermanpet, Chennai, provides aesthetic consultation services. Contact
                  the clinic to confirm whether weight-management or fat-loss
                  consultations are currently available.
                </p>
              </div>
            </section>

            {/* Section 02: What Is Weight and Fat Management + Difference */}
            <section id="what-is-management" className="scroll-mt-28 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    02 · Weight vs Fat Loss
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  What Is Weight and Fat Management?
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                  Weight management involves maintaining or working towards a body weight
                  that supports overall health. Fat management focuses on understanding
                  body-fat distribution and its relationship with health and body
                  composition. A person&apos;s weight can be influenced by several factors,
                  including:
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                  {INFLUENCING_FACTORS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                      <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-sans text-sm text-[#5C494E]">
                  An effective approach considers these factors together. The objective is
                  not simply to reduce body weight but to support healthier habits and
                  address relevant health risks.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                  What Is the Difference Between Weight Loss and Fat Loss?
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-5 border border-[#702D35]/15 shadow-sm">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#702D35]">
                      Weight Loss
                    </p>
                    <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#292123]/85">
                      Refers to a reduction in total body weight. This may involve changes
                      in body fat, water and muscle mass.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#451A23] p-5 text-[#FCF5F2]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7C1C1]">
                      Fat Loss
                    </p>
                    <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/85">
                      Refers specifically to reducing excess body fat while preserving
                      healthy muscle mass as much as possible.
                    </p>
                  </div>
                </div>
                <p className="mt-4 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                  For example, a rapid reduction on the weighing scale does not
                  necessarily indicate that the same amount of body fat has been lost.
                  Changes in hydration and muscle mass can also affect body weight.
                  Weight-management decisions should therefore consider body composition,
                  waist circumference, physical health and individual progress rather than
                  relying only on weighing-scale measurements.
                </p>
              </div>
            </section>

            {/* Section 03: Causes of Weight Gain & Abdominal Fat */}
            <section id="causes-weight-gain" className="scroll-mt-28 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    03 · Contributing Factors
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  What Causes Weight Gain and Excess Body Fat?
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                  Weight gain is influenced by a combination of biological, behavioural and
                  environmental factors.
                </p>
                <div className="mt-5 divide-y divide-[#702D35]/12 border-y border-[#702D35]/12">
                  {WEIGHT_GAIN_CAUSES.map((cause) => (
                    <article key={cause.code} className="py-4 sm:py-5 flex items-baseline gap-4 sm:gap-6">
                      <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35] shrink-0">
                        {cause.code}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl text-[#292123]">
                          {cause.title}
                        </h3>
                        <p className="mt-1 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                          {cause.text}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                  Why Is Abdominal Fat a Health Concern?
                </h3>
                <p className="mt-2.5 font-sans text-xs sm:text-sm leading-relaxed text-[#292123]/80">
                  Abdominal fat refers to fat stored around the waist and, in some cases,
                  around internal organs. Excess abdominal fat can be associated with an
                  increased risk of metabolic and cardiovascular conditions:
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ABDOMINAL_RISKS.map((risk) => (
                    <div
                      key={risk}
                      className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-[#292123]/85"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#702D35]" />
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                  For Indian adults, waist circumference can provide useful information
                  about central obesity. Commonly used risk thresholds are{' '}
                  <strong className="font-semibold text-[#702D35]">
                    90 cm or more for men and 80 cm or more for women
                  </strong>
                  . A person may have health risks associated with abdominal fat even when
                  their overall body weight does not appear particularly high.
                </p>
              </div>
            </section>

            {/* Section 04: How Is Weight and Body Fat Assessed? */}
            <section id="body-assessment" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  04 · Clinical Evaluation
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                How Is Weight and Body Fat Assessed?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                A proper assessment considers several measurements and health factors
                instead of relying on weight alone.
              </p>
              <div className="mt-5 divide-y divide-[#702D35]/12 border-y border-[#702D35]/12">
                {ASSESSMENT_METHODS.map((item) => (
                  <div key={item.code} className="flex items-start gap-4 py-4 sm:py-5">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35] pt-1 shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl text-[#292123]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-sans text-xs sm:text-sm text-[#5C494E] italic">
                Not every person requires the same investigations. Testing should be based
                on clinical indications.
              </p>
            </section>

            {/* Section 05: Approaches to Healthy Weight and Fat Management */}
            <section id="healthy-approaches" className="scroll-mt-28 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    05 · Management Approaches
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  What Are the Approaches to Healthy Weight and Fat Management?
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                  The appropriate approach depends on the person&apos;s health status,
                  body composition, weight-related risks and personal circumstances.
                </p>
              </div>

<div className="divide-y divide-[#702D35]/12 border-y border-[#702D35]/12">
                {/* 1. Individualised Nutrition */}
                <div className="py-5 space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                    1. Individualised Nutrition
                  </h3>
                  <p className="font-sans text-sm text-[#5C494E]">
                    A balanced eating pattern supports nutritional health and sustainable
                    weight management. Useful dietary considerations include:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                    {NUTRITION_TIPS.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#292123]/85"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-sans text-xs text-[#702D35] italic">
                    Very restrictive diets can lead to nutritional deficiencies and should
                    not be followed without appropriate professional guidance.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="font-serif text-xl text-[#292123]">
                    2. Regular Physical Activity
                  </h3>
                  <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Physical activity supports cardiovascular health, muscle function and
                    overall energy balance. Depending on fitness and medical suitability,
                    a routine may include walking, cycling, strength training and other
                    aerobic activities. Resistance exercise is particularly relevant when
                    the goal includes maintaining muscle mass during fat reduction.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="font-serif text-xl text-[#292123]">
                    3. Sleep and Behavioural Habits
                  </h3>
                  <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Consistent sleep, stress management and regular daily routines can
                    support long-term health. Keeping track of eating patterns, activity
                    levels and progress may also help identify habits that require
                    attention.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="font-serif text-xl text-[#292123]">
                    4. Medical Weight Management
                  </h3>
                  <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Some individuals with overweight or obesity may benefit from medical
                    treatment in addition to lifestyle interventions. Depending on
                    clinical eligibility, a qualified healthcare professional may consider
                    prescription weight-management medicines or referral to an appropriate
                    specialist. Such medicines require individual assessment, discussion
                    of contraindications and side effects, and ongoing medical
                    supervision. They are not suitable for everyone.
                  </p>
                </div>

                <div className="py-5">
                  <h3 className="font-serif text-xl text-[#292123]">
                    5. Body Contouring and Aesthetic Fat Reduction
                  </h3>
                  <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Some individuals are concerned about localised body-fat deposits or
                    body shape rather than overall body weight. Certain aesthetic
                    procedures may be designed to address selected areas of localised fat,
                    depending on the technology and clinical suitability. These procedures
                    are different from medical obesity management and do not replace
                    nutrition, physical activity or treatment of obesity-related health
                    conditions.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 06: Who May Benefit */}
            <section id="who-benefits" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  06 · Suitability
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Who May Benefit From a Weight Management Assessment?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                A professional assessment may be useful for adults who:
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {[
                  'Have concerns about excess body weight.',
                  'Have noticed an increase in waist circumference.',
                  'Experience repeated weight fluctuations.',
                  'Have difficulty maintaining sustainable lifestyle changes.',
                  'Have weight-related concerns alongside diabetes or high blood pressure.',
                  'Have possible hormonal or metabolic concerns.',
                  'Want guidance on body composition and general health.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 07: Consultation Steps */}
            <section id="consultation-steps" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  07 · Consultation Process
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Happens During a Weight Management Consultation?
              </h2>
              <div className="mt-6 space-y-6 border-l border-[#702D35]/20 pl-6 ml-4">
                {CONSULTATION_STEPS.map((item) => (
                  <div key={item.step} className="relative">
                    <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#702D35] font-sans text-[10px] font-semibold text-[#FCF5F2]">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl text-[#292123]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 08: Risks of Rapid Weight Loss & Long-Term Maintenance */}
            <section id="rapid-loss-risks" className="scroll-mt-28 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    08 · Safety &amp; Sustainability
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  What Are the Risks of Rapid Weight Loss?
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                  Rapid weight reduction through extreme dieting, unregulated slimming
                  products or unsupervised medicines can create health risks:
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                  {[
                    'Dehydration.',
                    'Nutritional deficiencies.',
                    'Loss of muscle mass.',
                    'Fatigue and weakness.',
                    'Electrolyte imbalances.',
                    'Gallstones in some circumstances.',
                    'Weight regain after restrictive diets.',
                  ].map((risk) => (
                    <li key={risk} className="flex items-start gap-2.5">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                      <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                        {risk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#451A23] text-[#FCF5F2] p-6 sm:p-8 shadow-md">
                <h3 className="font-serif text-xl sm:text-2xl text-[#FCF5F2]">
                  How Can You Maintain Weight Management Progress?
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Follow a balanced and varied eating pattern.',
                    'Include suitable physical activity in your daily routine.',
                    'Incorporate resistance exercises where appropriate.',
                    'Maintain a regular sleep schedule.',
                    'Monitor waist circumference and other relevant health indicators.',
                    'Avoid unverified slimming products and extreme diets.',
                    'Review progress with a healthcare professional when needed.',
                  ].map((tip) => (
                    <div
                      key={tip}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#FCF5F2]/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-sans text-xs text-[#F7C1C1]/90">
                  Weight management is not a single procedure or short-term target. It is
                  an ongoing process that should adapt to changes in health, routine and
                  individual requirements.
                </p>
              </div>
            </section>

            {/* Section 09: AISKIN in Old Washermanpet */}
            <section id="visit-aiskin" className="scroll-mt-28">
              <div className="rounded-3xl border border-[#702D35]/20 bg-white p-6 sm:p-8 shadow-sm">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#702D35]">
                  09 · Clinic Information
                </span>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#292123]">
                  AISKIN Aesthetic &amp; Anti-Aging in Old Washermanpet
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#5C494E]">
                  AISKIN Aesthetic &amp; Anti-Aging – Skin and Hair Clinic is situated on
                  Gollavar Agraharam Road in Old Washermanpet, Chennai. The clinic&apos;s
                  published information describes its focus on aesthetic skin care,
                  anti-aging and hair restoration. People interested in weight-management
                  or fat-loss services should contact the clinic to verify current service
                  availability and the appropriate consultation arrangements.
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs sm:text-sm text-[#292123]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#702D35] mt-1" />
                    <div>
                      <p className="font-semibold text-[#292123]">
                        AISKIN Aesthetic &amp; Anti-Aging – Skin and Hair Clinic
                      </p>
                      <p className="mt-0.5 text-[#5C494E]">
                        Ground Floor, New No. 160, CMR Tower, Old No. 130, Gollavar
                        Agraharam Road, Old Washermanpet, Chennai, Tamil Nadu – 600021.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <a
                      href={`tel:${CLINIC_INFO.phoneHref}`}
                      className="flex items-center gap-2.5 hover:text-[#702D35] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#702D35]" />
                      <span>{CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${CLINIC_INFO.emailDisplay}`}
                      className="flex items-center gap-2.5 hover:text-[#702D35] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#702D35]" />
                      <span>{CLINIC_INFO.emailDisplay}</span>
                    </a>
                  </div>
                </div>
                <div className="mt-6">
                  <MagneticButton
                    onClick={() => handleConsultRequest('Weight / Fat Management Consultation')}
                    variant="primary"
                    className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
                  >
                    <span>Book a Consultation</span>
                  </MagneticButton>
                </div>
              </div>
            </section>

            {/* Section 10: FAQs (1–10) */}
            <section id="service-faqs" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  10 · Frequently Asked Questions
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Frequently Asked Questions About Weight / Fat Loss Centres in Old
                Washermanpet
              </h2>

              <div className="mt-6 divide-y divide-[#702D35]/12 rounded-3xl border border-[#702D35]/15 bg-white px-5 sm:px-7">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left font-serif text-base sm:text-lg text-[#292123] hover:text-[#702D35] transition-colors cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#702D35] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pr-6 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Medical Disclaimer */}
            <section
              aria-label="Medical Disclaimer"
              className="rounded-2xl border border-[#702D35]/15 bg-[#FAF0ED] p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <Info className="h-4 w-4 shrink-0 text-[#702D35] mt-1" />
                <div>
                  <h2 className="font-serif text-lg text-[#292123]">Medical Disclaimer</h2>
                  <p className="mt-1.5 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                    Weight-management and fat-reduction approaches should be selected
                    according to individual health assessment. No specific amount of
                    weight loss or body-fat reduction can be guaranteed.
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
