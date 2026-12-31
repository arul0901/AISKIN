import { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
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
  { id: 'what-is-reduction', index: '02', label: 'What Is Reduction' },
  { id: 'treatment-options', index: '03', label: 'Treatment Options' },
  { id: 'how-identified', index: '04', label: 'How It Is Assessed' },
  { id: 'who-may-consider', index: '05', label: 'Who May Consider' },
  { id: 'before-procedure', index: '06', label: 'Before a Procedure' },
  { id: 'visit-aiskin', index: '07', label: 'AISKIN Old Washermanpet' },
  { id: 'service-faqs', index: '08', label: 'FAQs (1–10)' },
] as const;

const ASSOCIATED_CAUSES = [
  'Submental fat accumulation beneath the chin.',
  'Reduced skin firmness due to ageing.',
  'Genetic factors and inherited facial structure.',
  'Changes in skin elasticity.',
  'Weight fluctuations.',
  'Natural changes in facial and neck tissues.',
] as const;

const TREATMENT_OPTIONS = [
  {
    code: '01',
    title: 'HIFU-Based Skin Tightening',
    text: 'High-Intensity Focused Ultrasound (HIFU) uses focused ultrasound energy to target selected tissue layers. It may be considered for certain individuals with mild to moderate skin laxity. Its suitability for the under-chin area depends on the device, treatment protocol and clinical assessment. HIFU should not be presented as a guaranteed fat-removal procedure.',
  },
  {
    code: '02',
    title: 'Non-Surgical Face and Neck Lifting',
    text: 'Non-surgical lifting procedures aim to improve the appearance of skin firmness and facial contours without conventional surgery. The expected outcome depends on skin laxity, anatomy and the technique used. These procedures may not address significant under-chin fat deposits.',
  },
  {
    code: '03',
    title: 'Medical Assessment for Submental Fat',
    text: 'When fullness beneath the chin is primarily related to fat, a qualified clinician can discuss suitable options based on the individual’s health and anatomy. Different procedures have different eligibility requirements, risks, recovery periods and expected outcomes.',
  },
  {
    code: '04',
    title: 'Surgical Options',
    text: 'In selected cases, a surgical consultation may be appropriate for people with significant submental fat or loose skin. Surgical procedures require assessment by a suitably qualified surgeon and discussion of potential complications and recovery.',
  },
] as const;

const ASSESSMENT_FACTORS = [
  'The amount and distribution of tissue beneath the chin.',
  'Skin firmness and elasticity.',
  'Jawline and neck anatomy.',
  'Previous aesthetic procedures.',
  'Medical history and current medications.',
  'Individual expectations and treatment preferences.',
] as const;

const WHO_MAY_CONSIDER = [
  'Notice a less defined jawline.',
  'Have persistent fullness beneath the chin.',
  'Experience loose skin around the lower face and neck.',
  'Have under-chin fullness despite maintaining a stable body weight.',
  'Want to understand non-surgical and surgical treatment options.',
] as const;

const BEFORE_PROCEDURE_POINTS = [
  'Ask which specific procedure is being recommended and why.',
  'Confirm whether the procedure targets fat, skin laxity or both.',
  'Discuss expected results and how long they may take to appear.',
  'Ask about discomfort, downtime and aftercare.',
  'Understand possible side effects and complications.',
  'Confirm the clinician’s qualifications and experience with the proposed procedure.',
] as const;

const FAQS = [
  {
    q: '1. What is the best treatment for a double chin?',
    a: 'The appropriate treatment depends on whether the fullness is caused by fat accumulation, loose skin or facial anatomy. A clinical assessment helps identify suitable options.',
  },
  {
    q: '2. Is double chin reduction possible without surgery?',
    a: 'Some non-surgical procedures may improve selected under-chin concerns. Their suitability depends on the cause of fullness, skin condition and treatment technology.',
  },
  {
    q: '3. Can HIFU help improve the appearance of a double chin?',
    a: 'HIFU may help selected individuals with skin laxity. Its effect on under-chin fullness depends on the device and treatment plan. It should not be assumed to remove substantial fat.',
  },
  {
    q: '4. Is a double chin always related to weight gain?',
    a: 'No. Genetics, facial structure, ageing and changes in skin elasticity can also contribute to a double chin.',
  },
  {
    q: '5. How many sessions are required for double chin reduction?',
    a: 'The number of sessions depends on the procedure, individual condition and clinical recommendations. There is no single session count that applies to everyone.',
  },
  {
    q: '6. Is double chin treatment painful?',
    a: 'Comfort levels vary according to the procedure, treatment area and individual sensitivity. Ask the clinician about expected sensations and available comfort measures.',
  },
  {
    q: '7. How long does it take to see results?',
    a: 'The timeline varies by procedure. Some treatments produce gradual changes, while surgical procedures have a recovery period before final results can be assessed.',
  },
  {
    q: '8. Can exercise remove a double chin?',
    a: 'Overall physical activity and weight management may influence body fat, but they cannot selectively remove fat from beneath the chin. Facial structure and skin laxity may also affect its appearance.',
  },
  {
    q: '9. Are double chin reduction procedures suitable for everyone?',
    a: 'No. Medical history, skin condition, anatomy, medications and individual expectations influence eligibility. A qualified clinician must assess suitability.',
  },
  {
    q: '10. Where can I enquire about double chin treatment in Old Washermenpet?',
    a: 'You can contact AISKIN Aesthetic & Anti-Aging in Old Washermanpet, Chennai, to ask about its available face and neck aesthetic procedures and whether they are appropriate for your concern.',
  },
] as const;

export default function DoubleChinTreatmentOldWashermanpetPage() {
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
        title="Double Chin Treatment in Old Washermenpet | Dermatologist in Old Washermenpet"
        description="AISKIN Aesthetic & Anti-Aging in old washermenpet provides aesthetic care for under-chin concerns, with treatment suitability based on clinical assessment."
        canonicalPath="/services/double-chin-treatment-old-washermanpet"
      />

      {/* Architectural Hero Banner (Uses <p> so page has strictly one <h1>) */}
      <section
        aria-label="Double Chin Treatment Consultation Header"
        className="services-hero-section relative min-h-[58svh] lg:min-h-[64svh] flex items-end overflow-hidden bg-[#451A23] text-[#FCF5F2] pt-28 pb-12 sm:pb-16"
      >
        <div
          ref={heroPortraitRef}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={CLINIC_IMAGERY.injectables}
            alt="AISKIN non-surgical face and jawline consultation in Old Washermanpet"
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
            <span className="text-[#FCF5F2]">Double Chin Treatment</span>
          </nav>

          <p className="services-hero-fade font-sans text-xs uppercase tracking-[0.26em] text-[#F7C1C1] mb-3">
            Old Washermanpet, Chennai · Under-Chin &amp; Jawline Assessment
          </p>

          <div className="overflow-hidden max-w-3xl">
            <p className="services-hero-line font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.04] tracking-[-0.02em] text-[#FCF5F2]">
              Double Chin <span className="italic text-[#F7C1C1]">Reduction</span> &amp;
              Clinical Evaluation
            </p>
          </div>

          <div className="services-hero-fade mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('treatment-options')}
              variant="secondary"
              className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <span>Explore Treatment Options</span>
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
                Under-Chin &amp; Jawline Assessment
              </h3>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#FCF5F2]/80">
                Contact AISKIN in Old Washermanpet, Chennai to discuss whether HIFU,
                non-surgical lifting, or other aesthetic procedures suit your concern.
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
                onClick={() => handleConsultRequest('Double Chin Treatment')}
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
                Double Chin Treatment in{' '}
                <span className="italic text-[#702D35]">Old Washermenpet</span>
              </h1>

              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                <p>
                  A double chin can affect the appearance of the jawline and neck, even
                  when a person&apos;s overall body weight is within a healthy range. It
                  may develop due to fat accumulation beneath the chin, changes in skin
                  elasticity, ageing, genetics or facial structure. Double Chin Treatment
                  in Old Washermenpet focuses on assessing these underlying factors and
                  identifying suitable options for improving the appearance of the chin
                  and neck.
                </p>
                <p>
                  At AISKIN Aesthetic &amp; Anti-Aging, aesthetic care includes skin
                  rejuvenation, HIFU, non-surgical face and neck lifting, and collagen
                  stimulation procedures. Individuals concerned about under-chin fullness
                  can contact the clinic to confirm whether a suitable treatment is
                  available following a clinical assessment.
                </p>
              </div>
            </section>

            {/* Section 02: What Is Double Chin Reduction? */}
            <section id="what-is-reduction" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  02 · Understanding Under-Chin Fullness
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Is Double Chin Reduction?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Double chin reduction refers to aesthetic approaches intended to reduce
                the appearance of fullness beneath the chin and improve the visible
                definition between the chin, jawline and neck. The appropriate approach
                depends on the cause of the concern. A double chin may be associated with:
              </p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {ASSOCIATED_CAUSES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-sans text-xs sm:text-sm text-[#5C494E] italic">
                Not every double chin is caused by excess body fat. A clinical assessment
                helps distinguish between fat accumulation, loose skin and anatomical
                factors before considering treatment.
              </p>
            </section>

            {/* Section 03: Available Treatment Options */}
            <section id="treatment-options" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  03 · Available Approaches
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Are the Available Double Chin Treatment Options?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                Treatment selection depends on the individual&apos;s facial anatomy, skin
                condition, medical history and aesthetic goals. Commonly discussed
                approaches include:
              </p>

              <div className="mt-5 divide-y divide-[#702D35]/12 border-y border-[#702D35]/12">
                {TREATMENT_OPTIONS.map((opt) => (
                  <article
                    key={opt.code}
                    className="py-4 sm:py-5 flex items-baseline gap-4 sm:gap-6"
                  >
                    <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35] shrink-0">
                      {opt.code}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl text-[#292123]">
                        {opt.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                        {opt.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 04: How Is the Right Treatment Identified? */}
            <section id="how-identified" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  04 · Personalised Evaluation
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                How Is the Right Double Chin Treatment Identified?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                A personalised assessment is important because the same treatment may not
                suit everyone. A clinician may consider:
              </p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {ASSESSMENT_FACTORS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-sans text-xs sm:text-sm text-[#5C494E]">
                Based on these findings, the clinician can explain whether a non-surgical
                approach is appropriate or whether another specialist opinion is required.
              </p>
            </section>

            {/* Section 05: Who May Consider */}
            <section id="who-may-consider" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  05 · Suitability
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Who May Consider Double Chin Reduction?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                People who are concerned about the appearance of fullness beneath the chin
                may consider an aesthetic consultation. This may include individuals who:
              </p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {WHO_MAY_CONSIDER.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-sans text-xs sm:text-sm text-[#5C494E] italic">
                Treatment suitability cannot be determined by appearance alone. A
                professional assessment is necessary before proceeding.
              </p>
            </section>

            {/* Section 06: What Should You Know Before a Procedure? */}
            <section id="before-procedure" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  06 · Consultation Checklist
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Should You Know Before a Double Chin Procedure?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                Understanding the treatment, its limitations and possible side effects is
                important before making an aesthetic decision. Consider these points
                during your consultation:
              </p>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {BEFORE_PROCEDURE_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-sans text-xs sm:text-sm text-[#702D35]">
                No procedure can guarantee a particular jawline shape or identical results
                for every individual.
              </p>
            </section>

            {/* Section 07: AISKIN Clinic Info Card */}
            <section id="visit-aiskin" className="scroll-mt-28">
              <div className="rounded-3xl border border-[#702D35]/20 bg-white p-6 sm:p-8 shadow-sm">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#702D35]">
                  07 · Clinic Information
                </span>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#292123]">
                  Double Chin Treatment in Old Washermenpet at AISKIN Aesthetic &amp;
                  Anti-Aging
                </h2>
                <div className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-[#5C494E]">
                  <p>
                    AISKIN Aesthetic &amp; Anti-Aging is located in Old Washermanpet,
                    Chennai, and provides aesthetic services focused on skin rejuvenation,
                    anti-ageing and hair restoration. Its published treatment information
                    includes HIFU, non-surgical face and neck lifting, and collagen
                    stimulation.
                  </p>
                  <p>
                    Individuals interested in Double Chin Treatment in Old Washermenpet can
                    contact AISKIN to ask whether its available procedures are suitable
                    for their under-chin concern. Treatment availability, eligibility and
                    expected outcomes should be confirmed directly with the clinic after
                    assessment.
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs sm:text-sm text-[#292123]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#702D35] mt-1" />
                    <div>
                      <p className="font-semibold text-[#292123]">
                        AISKIN Aesthetic &amp; Anti-Aging
                      </p>
                      <p className="mt-0.5 text-[#5C494E]">
                        Ground Floor, New No. 160, CMR Tower, Old No. 130, Gollavar
                        Agraharam Road, Old Washermanpet, Chennai, Tamil Nadu 600021.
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
                    onClick={() => handleConsultRequest('Double Chin Treatment')}
                    variant="primary"
                    className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
                  >
                    <span>Book a Consultation</span>
                  </MagneticButton>
                </div>
              </div>
            </section>

            {/* Section 08: FAQs (1–10) */}
            <section id="service-faqs" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  08 · Frequently Asked Questions
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Frequently Asked Questions About Double Chin Treatment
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
                    This content is for informational purposes only and does not replace
                    professional medical advice. Treatment suitability, risks and results
                    vary by individual. Consult a qualified healthcare professional before
                    undergoing any aesthetic procedure.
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
