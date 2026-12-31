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
  ShieldCheck,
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
  { id: 'what-is-glutathione', index: '02', label: 'What Is Glutathione' },
  { id: 'pigmentation-science', index: '03', label: 'Pigmentation & Evidence' },
  { id: 'proposed-benefits', index: '04', label: 'Proposed Benefits' },
  { id: 'who-should-consult', index: '05', label: 'Who Should Consult' },
  { id: 'meet-dr-aiswarya', index: '06', label: 'Meet Dr. Aiswarya' },
  { id: 'consultation-steps', index: '07', label: 'Consultation Process' },
  { id: 'possible-risks', index: '08', label: 'Risks & Safety' },
  { id: 'visit-aiskin', index: '09', label: 'Why & Visit AISKIN' },
  { id: 'service-faqs', index: '10', label: 'FAQs (1–10)' },
] as const;

const PROPOSED_BENEFITS = [
  {
    code: '01',
    title: 'Antioxidant Activity',
    text: 'Glutathione helps protect cells against oxidative stress. Its role in the body’s antioxidant systems is well recognised, although the effect of intravenous supplementation on visible skin appearance remains uncertain.',
  },
  {
    code: '02',
    title: 'Research Into Melanin Production',
    text: 'Some research has examined the possible influence of glutathione on melanin-related processes. However, clinical studies have not established consistent or lasting skin-whitening results.',
  },
  {
    code: '03',
    title: 'Skin Appearance and Pigmentation Concerns',
    text: 'People interested in glutathione skin whitening may also have concerns about uneven skin tone, dark spots or pigmentation. These conditions can have different causes and may require specific dermatological assessment and treatment.',
  },
] as const;

const CONSULT_EVALUATION_POINTS = [
  'Uneven skin tone and visible pigmentation.',
  'Dark spots and sun-related pigmentation.',
  'Existing skin conditions and sensitivities.',
  'Previous aesthetic treatments.',
  'Medical history, allergies and current medication.',
  'Expectations and concerns about cosmetic treatments.',
] as const;

const CONSULTATION_STEPS = [
  {
    step: '01',
    title: 'Skin Concern Assessment',
    text: 'The clinician discusses concerns such as uneven skin tone, pigmentation and dark spots.',
  },
  {
    step: '02',
    title: 'Medical History Review',
    text: 'Relevant health conditions, medication use, allergies and previous treatment experiences are reviewed.',
  },
  {
    step: '03',
    title: 'Treatment Discussion',
    text: 'The clinician explains the available treatment options, supporting evidence, expected limitations and relevant considerations.',
  },
  {
    step: '04',
    title: 'Safety Evaluation',
    text: 'For any proposed injectable procedure, the potential risks, product quality, medical suitability and clinical safeguards must be carefully assessed.',
  },
  {
    step: '05',
    title: 'Individualised Treatment Planning',
    text: 'Suitable options are discussed according to the patient’s skin condition, medical history and expectations. No cosmetic result should be guaranteed.',
  },
] as const;

const POSSIBLE_RISKS = [
  'Allergic reactions and hypersensitivity.',
  'Reactions around the infusion site.',
  'Nausea and other infusion-related symptoms.',
  'Complications associated with intravenous administration.',
  'Risks related to contamination or unsuitable injectable preparations.',
] as const;

const FAQS = [
  {
    q: '1. What is Glutathione Skin Whitening?',
    a: 'Glutathione skin whitening refers to the cosmetic use of glutathione products promoted for their possible effects on skin pigmentation. However, clinical evidence supporting intravenous glutathione for skin whitening remains insufficient.',
  },
  {
    q: '2. Is Glutathione IV effective for skin whitening?',
    a: 'Current clinical evidence does not establish intravenous glutathione as a safe and effective cosmetic skin-whitening treatment. Its effectiveness and long-term safety remain uncertain.',
  },
  {
    q: '3. How does glutathione affect skin pigmentation?',
    a: 'Glutathione has been studied for its possible influence on melanin-related pathways. However, this research does not establish predictable or lasting skin-lightening results in people.',
  },
  {
    q: '4. Can glutathione permanently change natural skin colour?',
    a: 'Permanent changes to natural skin colour have not been established as an outcome of intravenous glutathione therapy.',
  },
  {
    q: '5. What are the proposed skin benefits of glutathione?',
    a: 'Glutathione is discussed for its antioxidant activity and possible relationship with pigmentation pathways. Evidence of consistent cosmetic skin benefits remains limited.',
  },
  {
    q: '6. Is Glutathione IV safe for everyone?',
    a: 'No. Suitability depends on individual medical history, allergies, health conditions and other factors. Intravenous glutathione also has unresolved safety concerns, making medical assessment important.',
  },
  {
    q: '7. What are the possible side effects of Glutathione IV?',
    a: 'Potential concerns include allergic reactions, infusion-related symptoms and complications associated with intravenous administration. Contaminated or unsuitable injectable preparations can also cause serious adverse events.',
  },
  {
    q: '8. Can glutathione help with dark spots and uneven skin tone?',
    a: 'Glutathione has not been established as an effective treatment for all forms of pigmentation. Dark spots and uneven skin tone can have different causes, so a skin assessment is important.',
  },
  {
    q: '9. Where can I enquire about Glutathione Skin Whitening in Old Washermenpet?',
    a: 'You can contact AISKIN Aesthetic & Anti-Aging – Skin and Hair Clinic on Gollavar Agraharam Road, Old Washermanpet, Chennai, for consultation information.',
  },
  {
    q: '10. Who can I consult at AISKIN Aesthetic & Anti-Aging?',
    a: 'You can enquire about a consultation with Dr. Aiswarya, Lead Aesthetic Clinician with over 7 years of clinical aesthetic experience, at AISKIN Aesthetic & Anti-Aging in Old Washermenpet, Chennai.',
  },
] as const;

export default function GlutathioneIvOldWashermanpetPage() {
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
        title="Glutathione Skin Whitening in Old Washermenpet | Glutathione IV in Old Washermanpet"
        description="AISKIN Aesthetic & Anti-Aging offers skin consultations in Old Washermenpet, Chennai. Enquire about Glutathione Skin Whitening and treatment considerations."
        canonicalPath="/services/glutathione-iv-old-washermanpet"
      />

      {/* Architectural Hero Banner (Uses <p> so page has strictly one <h1>) */}
      <section
        aria-label="Glutathione Skin Whitening Consultation Header"
        className="services-hero-section relative min-h-[58svh] lg:min-h-[64svh] flex items-end overflow-hidden bg-[#451A23] text-[#FCF5F2] pt-28 pb-12 sm:pb-16"
      >
        <div
          ref={heroPortraitRef}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={CLINIC_IMAGERY.skinTexture}
            alt="AISKIN aesthetic skin consultation in Old Washermanpet, Chennai"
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
            <span className="text-[#FCF5F2]">Glutathione IV</span>
          </nav>

          <p className="services-hero-fade font-sans text-xs uppercase tracking-[0.26em] text-[#F7C1C1] mb-3">
            Old Washermanpet, Chennai · Skin &amp; Pigmentation Consultation
          </p>

          <div className="overflow-hidden max-w-3xl">
            <p className="services-hero-line font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.04] tracking-[-0.02em] text-[#FCF5F2]">
              Glutathione <span className="italic text-[#F7C1C1]">Skin Whitening</span> &amp;
              Clinical Evidence
            </p>
          </div>

          <div className="services-hero-fade mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('what-is-glutathione')}
              variant="secondary"
              className="px-6 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <span>Read Treatment Guide</span>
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
                Enquire About Skin &amp; Pigmentation Care
              </h3>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#FCF5F2]/80">
                Discuss uneven skin tone, pigmentation concerns, evidence, and suitable
                options with Dr. Aiswarya in Old Washermanpet, Chennai.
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
                onClick={() => handleConsultRequest('Glutathione Skin Consultation')}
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
                Glutathione Skin Whitening in{' '}
                <span className="italic text-[#702D35]">Old Washermenpet</span>
              </h1>

              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                <p>
                  People searching for Glutathione Skin Whitening in Old Washermenpet often
                  want information about skin-brightening treatments, pigmentation concerns
                  and the possible cosmetic applications of glutathione. Glutathione is a
                  naturally occurring antioxidant in the body that helps protect cells
                  against oxidative stress. It has also been studied for its possible
                  influence on melanin production, which contributes to skin pigmentation.
                </p>
                <p>
                  At AISKIN Aesthetic &amp; Anti-Aging – Skin and Hair Clinic, Old
                  Washermenpet, Chennai, patients can enquire about aesthetic skin
                  consultations with Dr. Aiswarya, Lead Aesthetic Clinician with over 7
                  years of clinical aesthetic experience.
                </p>
                <p>
                  Glutathione is promoted in some aesthetic settings for skin whitening.
                  However, current clinical evidence does not establish intravenous
                  glutathione as a safe and effective cosmetic skin-whitening treatment. A
                  professional medical assessment is important to understand its
                  limitations, potential risks and suitable alternatives.
                </p>
              </div>
            </section>

            {/* Section 02: What Is Glutathione Skin Whitening? */}
            <section id="what-is-glutathione" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  02 · Background
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Is Glutathione Skin Whitening?
              </h2>
              <div className="mt-4 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                <p>
                  Glutathione is an antioxidant naturally produced by the human body. It
                  consists of three amino acids: glutamate, cysteine and glycine. It
                  supports cellular antioxidant activity and participates in several
                  biological processes.
                </p>
                <p>
                  In aesthetic medicine, glutathione is discussed for its possible
                  relationship with melanin production and skin pigmentation. It is
                  available in different formulations, and intravenous glutathione is
                  promoted by some providers for cosmetic skin-brightening purposes.
                  However, the available scientific evidence for intravenous glutathione as
                  a skin-whitening treatment is limited. Its effectiveness, long-term
                  safety and durability of cosmetic results have not been established.
                </p>
              </div>
            </section>

            {/* Section 03: Pigmentation & Clinical Evidence */}
            <section id="pigmentation-science" className="scroll-mt-28 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    03 · Pigmentation &amp; Evidence
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  How Does Glutathione Relate to Skin Pigmentation?
                </h2>
                <div className="mt-4 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                  <p>
                    Melanin is the natural pigment responsible for skin, hair and eye
                    colour. Its production is influenced by several factors, including
                    genetics, hormones, sun exposure and certain skin conditions.
                    Glutathione has been studied for its possible influence on biochemical
                    pathways involved in melanin production. Its antioxidant properties
                    have also attracted interest in skin-related research.
                  </p>
                  <p>
                    However, these biological functions do not prove that glutathione IV
                    therapy can reliably lighten skin or permanently change a person&apos;s
                    natural complexion. Understanding the cause of pigmentation is
                    important before considering any aesthetic treatment.
                  </p>
                </div>
              </div>

              <div className="border-l-2 border-[#702D35]/45 pl-5 sm:pl-6 py-1">
                <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                  Is Glutathione IV Effective for Skin Whitening?
                </h3>
                <div className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-[#292123]/80">
                  <p>
                    The effectiveness of intravenous glutathione for cosmetic skin
                    whitening remains uncertain. Available studies are limited, and there
                    is insufficient high-quality evidence to establish reliable, lasting
                    results or long-term safety.
                  </p>
                  <p>
                    The Association of Cutaneous Surgeons of India Task Force has stated
                    that IV glutathione is not recommended for routine aesthetic practice
                    because of limited evidence and unresolved safety concerns. Patients
                    should be cautious about claims promising permanent skin whitening,
                    guaranteed fairness or predictable results after a fixed number of
                    sessions.
                  </p>
                  <p>
                    A medical consultation can help clarify the available evidence and
                    discuss other options suited to individual skin concerns.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 04: Proposed Benefits & Limitations */}
            <section id="proposed-benefits" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  04 · Proposed Benefits &amp; Limitations
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Are the Proposed Benefits of Glutathione for Skin?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                Glutathione is discussed in aesthetic care because of its antioxidant
                properties and possible relationship with pigmentation pathways.
              </p>

              <div className="mt-6 divide-y divide-[#702D35]/12 border-y border-[#702D35]/12">
                {PROPOSED_BENEFITS.map((item) => (
                  <article key={item.code} className="py-4 sm:py-5 flex items-baseline gap-4 sm:gap-6">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#702D35] shrink-0">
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
                  </article>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#702D35]/20 bg-[#FAF0ED] p-4 sm:p-5">
                <Info className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#292123]/85">
                  <strong className="font-semibold text-[#702D35]">Important:</strong>{' '}
                  Glutathione IV should not be considered a proven treatment for permanent
                  skin whitening, pigmentation removal or guaranteed complexion changes.
                </p>
              </div>
            </section>

            {/* Section 05: Who Should Consult */}
            <section id="who-should-consult" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  05 · Suitability &amp; Assessment
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                Who Should Consult a Skin Specialist About Skin Whitening?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                Adults concerned about uneven skin tone, pigmentation or their overall skin
                appearance may benefit from a professional skin assessment. A consultation
                can help evaluate:
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {CONSULT_EVALUATION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-xs sm:text-sm text-[#5C494E] italic">
                The appropriate treatment approach depends on the underlying skin concern,
                individual health factors and clinical assessment.
              </p>
            </section>

            {/* Section 06: Meet Dr. Aiswarya */}
            <section id="meet-dr-aiswarya" className="scroll-mt-28">
              <div className="rounded-3xl bg-[#451A23] text-[#FCF5F2] p-7 sm:p-10 shadow-md">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                  06 · Clinical Leadership
                </span>
                <h2 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-[#FCF5F2]">
                  Meet Dr. Aiswarya at AISKIN Aesthetic &amp; Anti-Aging
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#FCF5F2]/85">
                  Dr. Aiswarya is the Lead Aesthetic Clinician at AISKIN Aesthetic &amp;
                  Anti-Aging, with over 7 years of clinical aesthetic experience. She
                  follows an individualised approach to skin assessment and treatment
                  planning, with dedicated attention to skin concerns, hair concerns and
                  aesthetic goals.
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Individual skin assessment.',
                    'Discussion of aesthetic concerns and expectations.',
                    'Skin and hair care assessment.',
                    'Evidence-informed treatment planning.',
                    'Clear communication about treatment limitations and possible risks.',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#FCF5F2]/90"
                    >
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 font-sans text-xs text-[#F7C1C1]/85">
                  Patients can enquire about an aesthetic consultation with Dr. Aiswarya at
                  AISKIN in Old Washermenpet, Chennai.
                </p>
              </div>
            </section>

            {/* Section 07: What Happens During a Skin Whitening Consultation? */}
            <section id="consultation-steps" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  07 · What to Expect
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Happens During a Skin Whitening Consultation?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                A professional consultation helps assess skin concerns and discuss the
                suitability of different aesthetic approaches.
              </p>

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

            {/* Section 08: Possible Risks of Glutathione IV Therapy */}
            <section id="possible-risks" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#702D35]/50" />
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  08 · Safety Considerations
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                What Are the Possible Risks of Glutathione IV Therapy?
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-[#292123]/80">
                Intravenous glutathione is not risk-free. Potential concerns include:
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                {POSSIBLE_RISKS.map((risk) => (
                  <li key={risk} className="flex items-start gap-2.5">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-[#292123]/85">
                      {risk}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3 rounded-2xl border border-[#702D35]/20 bg-[#FAF0ED] p-5 font-sans text-xs sm:text-sm leading-relaxed text-[#292123]/85">
                <p>
                  The safety of repeated intravenous glutathione use for cosmetic skin
                  whitening has not been adequately established.
                </p>
                <p>
                  The US FDA has reported adverse events associated with compounded
                  injectable glutathione products prepared using unsuitable ingredients.
                  This highlights the importance of appropriate injectable product standards
                  and clinical safeguards.
                </p>
                <p className="font-medium text-[#702D35]">
                  Patients should seek immediate medical attention if they experience
                  serious symptoms such as breathing difficulty, fainting or signs of a
                  severe allergic reaction after an infusion.
                </p>
              </div>
            </section>

            {/* Section 09: Why Consult & Visit AISKIN */}
            <section id="visit-aiskin" className="scroll-mt-28 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#702D35]/50" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                    09 · AISKIN Old Washermenpet
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-[#292123]">
                  Why Consult AISKIN Aesthetic &amp; Anti-Aging in Old Washermenpet?
                </h2>
                <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-[#292123]/80">
                  AISKIN Aesthetic &amp; Anti-Aging is a skin and hair clinic located in
                  Old Washermenpet, Chennai, providing aesthetic consultation and
                  assessment services. Patients can enquire about skin-related concerns and
                  consultation with Dr. Aiswarya, Lead Aesthetic Clinician with over 7
                  years of clinical aesthetic experience.
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-[#702D35]/12 py-4">
                  {[
                    'Individual skin and hair assessment.',
                    'Discussion of aesthetic concerns.',
                    'Review of relevant medical history.',
                    'Explanation of treatment evidence and limitations.',
                    'Discussion of appropriate treatment options.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#292123]/85">
                      <Check className="h-4 w-4 shrink-0 text-[#702D35] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-sans text-sm text-[#5C494E]">
                  For people researching Glutathione Skin Whitening in Old Washermenpet, a
                  professional consultation can provide information about the
                  treatment&apos;s proposed applications, evidence and safety
                  considerations.
                </p>
              </div>

              <div className="rounded-3xl border border-[#702D35]/20 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-xl sm:text-2xl text-[#292123]">
                  Visit AISKIN Aesthetic &amp; Anti-Aging in Old Washermenpet, Chennai
                </h3>
                <p className="mt-2 font-sans text-sm text-[#5C494E]">
                  If you have questions about glutathione, skin pigmentation or aesthetic
                  skin care, contact AISKIN Aesthetic &amp; Anti-Aging for consultation
                  information.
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
                    onClick={() => handleConsultRequest('Glutathione Skin Consultation')}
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
                Frequently Asked Questions About Glutathione Skin Whitening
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
              <h2 className="font-serif text-lg text-[#292123]">Medical Disclaimer</h2>
              <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-[#5C494E]">
                Intravenous glutathione is not an established cosmetic skin-whitening
                treatment. A consultation does not imply that the procedure is recommended
                or available at the clinic.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
