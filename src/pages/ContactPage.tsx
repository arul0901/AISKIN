import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ChevronDown,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SEOHead } from '../components/ui/SEOHead'
import { InstagramIcon } from '../components/ui/InstagramIcon'
import { MaskedHeading } from '../components/ui/MaskedHeading'
import { CLINIC_INFO, CONTACT_FAQS } from '../data/clinicInfo'
import { ALL_TREATMENTS } from '../data/treatments'

interface FormState {
  fullName: string
  phone: string
  email: string
  treatment: string
  preferredDate: string
  message: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedTreatment = searchParams.get('treatment') ?? ''

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment,
    preferredDate: '',
    message: '',
    consent: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'backend-unconfigured' | 'submitted' | 'error'
  >('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const [openFaqId, setOpenFaqId] = useState<string | null>(CONTACT_FAQS[0].id)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please provide a valid phone number.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please provide a valid email address.'
    }
    if (!form.treatment.trim()) {
      next.treatment = 'Please select or specify an area of interest.'
    }
    if (!form.consent) {
      next.consent = 'Please confirm consent for consultation contact.'
    }
    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    if (!CLINIC_INFO.consultationEndpoint) {
      setSubmitState('backend-unconfigured')
      setSubmitMessage(
        'Your consultation details are validated and ready, however online form submission is not yet connected to a live clinic scheduling backend. Please connect VITE_CONSULTATION_ENDPOINT or contact the clinic directly once verified contact details are published.'
      )
      return
    }

    try {
      setSubmitState('submitting')
      const res = await fetch(CLINIC_INFO.consultationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        throw new Error('Request failed')
      }
      setSubmitState('submitted')
      setSubmitMessage(
        'Your consultation request has been received. Our clinic coordinator will follow up with you shortly.'
      )
    } catch {
      setSubmitState('error')
      setSubmitMessage(
        'We could not transmit your request right now. Please try again or reach the clinic directly.'
      )
    }
  }

  const todayIso = new Date().toISOString().split('T')[0]

  return (
    <>
      <SEOHead
        title="Contact & Book Consultation | AISkin – Aesthetics & Anti-Aging"
        description="Request a private aesthetic consultation at AISkin. View clinic location details, opening hours, and frequently asked questions."
        canonicalPath="/contact"
      />

      {/* Header Banner */}
      <section className="bg-[#FCF5F2] pt-32 pb-12 md:pt-38 md:pb-16 border-b border-[#702D35]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-3">
            Private Appointments
          </p>
          <MaskedHeading
            as="h1"
            immediate
            lines={['Request a Consultation']}
            className="text-4xl sm:text-6xl text-[#292123]"
          />
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#292123]/75">
            Share your aesthetic goals and preferred date. Every treatment plan begins
            with a confidential, clinician-led assessment.
          </p>
        </div>
      </section>

      {/* Main Split Layout: Left Clinic Info / Right Consultation Form */}
      <section className="bg-[#FCF5F2] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Side: Clinic Contact Information & Location */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-2xl border border-[#702D35]/15 bg-white p-7 space-y-6">
                <h2 className="font-[family-name:var(--font-display)] text-3xl text-[#292123]">
                  Clinic Details
                </h2>

                <div className="space-y-4 text-sm text-[#292123]/80">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-4 w-4 text-[#702D35] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#292123]">Location</p>
                      <p className="text-xs leading-relaxed text-[#292123]/70">
                        {CLINIC_INFO.addressLine1}
                        <br />
                        {CLINIC_INFO.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-4 w-4 text-[#702D35] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="font-medium text-[#292123]">Phone</p>
                      <a
                        href={`tel:${CLINIC_INFO.phoneHref}`}
                        className="block text-xs text-[#702D35] hover:underline"
                      >
                        {CLINIC_INFO.phoneDisplay}{' '}
                        <span className="text-[#292123]/55">(Main)</span>
                      </a>
                      <a
                        href={`tel:${CLINIC_INFO.secondaryPhoneHref}`}
                        className="block text-xs text-[#702D35] hover:underline"
                      >
                        {CLINIC_INFO.secondaryPhoneDisplay}{' '}
                        <span className="text-[#292123]/55">(Secondary)</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <InstagramIcon className="h-4 w-4 text-[#702D35] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#292123]">Instagram</p>
                      <a
                        href={CLINIC_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#702D35] hover:underline"
                      >
                        {CLINIC_INFO.instagramHandle}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-4 w-4 text-[#702D35] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#292123]">Email</p>
                      <p className="text-xs text-[#292123]/70">
                        {CLINIC_INFO.emailDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="h-4 w-4 text-[#702D35] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#292123]">Opening Hours</p>
                      <ul className="mt-1 space-y-1 text-xs text-[#292123]/70">
                        {CLINIC_INFO.openingHours.map((slot) => (
                          <li key={slot.days}>
                            <span className="font-medium">{slot.days}:</span>{' '}
                            {slot.hours}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Click-to-call & WhatsApp Consultation Actions */}
                <div className="pt-4 border-t border-[#702D35]/12 flex flex-wrap gap-3">
                  {CLINIC_INFO.phoneHref ? (
                    <a
                      href={`tel:${CLINIC_INFO.phoneHref}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#702D35] hover:bg-[#702D35] hover:text-[#FCF5F2] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Clinic</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#702D35]/25 px-5 py-2.5 text-xs text-[#292123]/60">
                      <Phone className="h-3.5 w-3.5" />
                      <span>Direct Call Pending Number</span>
                    </span>
                  )}

                  {CLINIC_INFO.whatsappNumber ? (
                    <a
                      href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Consultation</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#702D35]/10 px-5 py-2.5 text-xs text-[#702D35]">
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Pending Clinic Number</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Google Maps Location Placeholder */}
              <div className="rounded-2xl border border-[#702D35]/15 bg-white p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35]">
                  Google Maps Location
                </p>
                <div className="aspect-[16/10] w-full rounded-xl bg-[#FCF5F2] border border-dashed border-[#702D35]/30 flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-6 w-6 text-[#702D35]/60 mb-2" />
                  <p className="text-xs font-medium text-[#292123]">
                    {CLINIC_INFO.mapsQueryPlaceholder}
                  </p>
                  <p className="mt-1 text-[11px] text-[#292123]/60">
                    Interactive map embed will display here once verified clinic
                    coordinates are provided.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Consultation Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#702D35]/15 bg-white p-7 sm:p-10 space-y-6"
              >
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-3xl text-[#292123]">
                    Book Your Consultation
                  </h2>
                  <p className="mt-1 text-xs text-[#292123]/65">
                    Fields marked with * are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, fullName: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#702D35]" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                      placeholder="+XX XXX XXX XXXX"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#702D35]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#702D35]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                    >
                      Preferred Appointment Date
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayIso}
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, preferredDate: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="treatment"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                  >
                    Interested Treatment *
                  </label>
                  <select
                    id="treatment"
                    name="treatment"
                    value={form.treatment}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, treatment: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.treatment)}
                    className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select a treatment or general consultation</option>
                    <option value="General Aesthetic Consultation">
                      General Aesthetic Consultation (Clinician Guided)
                    </option>
                    {preselectedTreatment &&
                      !ALL_TREATMENTS.some((t) => t.name === preselectedTreatment) && (
                        <option value={preselectedTreatment}>
                          {preselectedTreatment}
                        </option>
                      )}
                    {ALL_TREATMENTS.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  {errors.treatment && (
                    <p className="mt-1.5 text-xs text-[#702D35]" role="alert">
                      {errors.treatment}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#292123]/80 mb-2"
                  >
                    Message &amp; Goals
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#702D35]/25 bg-[#FCF5F2]/50 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                    placeholder="Share any questions, skin concerns, or preferred time of day..."
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, consent: e.target.checked }))
                      }
                      className="mt-1 h-4 w-4 rounded border-[#702D35]/40 accent-[#702D35]"
                    />
                    <span className="text-xs leading-relaxed text-[#292123]/75">
                      I consent to AISkin contacting me regarding this consultation
                      inquiry and understand that treatment suitability requires an
                      in-person medical assessment. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 text-xs text-[#702D35]" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Submission Feedback */}
                {submitState === 'backend-unconfigured' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[#702D35]/25 bg-[#FCF5F2] p-4 text-xs leading-relaxed text-[#292123]"
                  >
                    <Info className="h-4 w-4 text-[#702D35] shrink-0 mt-0.5" />
                    <p>{submitMessage}</p>
                  </div>
                )}

                {submitState === 'submitted' && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#702D35]/25 bg-[#FCF5F2] p-4 text-xs leading-relaxed text-[#292123]"
                  >
                    {submitMessage}
                  </div>
                )}

                {submitState === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-[#702D35] bg-[#702D35]/5 p-4 text-xs leading-relaxed text-[#702D35]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <p>{submitMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#702D35] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FCF5F2] transition-colors hover:bg-[#451A23] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitState === 'submitting'
                      ? 'Sending...'
                      : 'Request Consultation'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-white py-16 md:py-24 border-t border-[#702D35]/10">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2">
              Patient Guidance
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-[#292123]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#702D35]/15 border-t border-b border-[#702D35]/15">
            {CONTACT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#702D35] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-[#292123]/75">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}



