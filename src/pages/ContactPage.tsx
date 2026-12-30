import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { SEOHead } from '../components/ui/SEOHead'
import { InstagramIcon } from '../components/ui/InstagramIcon'
import { MaskedHeading } from '../components/ui/MaskedHeading'
import { CLINIC_INFO } from '../data/clinicInfo'
import { ALL_TREATMENTS } from '../data/treatments'

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void
      render: (
        container: HTMLElement,
        params: {
          sitekey: string
          callback?: (token: string) => void
          'expired-callback'?: () => void
          'error-callback'?: () => void
        },
      ) => number
      reset: (widgetId?: number) => void
    }
  }
}

const rawRecaptchaKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY?.trim()
const RECAPTCHA_SITE_KEY =
  rawRecaptchaKey && !rawRecaptchaKey.startsWith('your_')
    ? rawRecaptchaKey
    : '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'

interface FormState {
  fullName: string
  phone: string
  email: string
  treatment: string
  preferredDate: string
  message: string
  recaptchaToken: string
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
    recaptchaToken: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'backend-unconfigured' | 'submitted' | 'error'
  >('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const recaptchaRef = useRef<HTMLDivElement>(null)
  const recaptchaWidgetId = useRef<number | null>(null)

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return
    const renderWidget = () => {
      if (
        !recaptchaRef.current ||
        recaptchaWidgetId.current !== null ||
        !window.grecaptcha?.render
      ) {
        return
      }
      recaptchaWidgetId.current = window.grecaptcha.render(recaptchaRef.current, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => {
          setForm((f) => ({ ...f, recaptchaToken: token }))
          setErrors((prev) => ({ ...prev, recaptchaToken: undefined }))
        },
        'expired-callback': () => {
          setForm((f) => ({ ...f, recaptchaToken: '' }))
        },
        'error-callback': () => {
          setForm((f) => ({ ...f, recaptchaToken: '' }))
        },
      })
    }

    if (window.grecaptcha?.ready) {
      window.grecaptcha.ready(renderWidget)
      return
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="google.com/recaptcha/api.js"]',
    )
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = () => {
        window.grecaptcha?.ready(renderWidget)
      }
      document.head.appendChild(script)
    } else {
      const onLoad = () => window.grecaptcha?.ready(renderWidget)
      existingScript.addEventListener('load', onLoad)
      return () => existingScript.removeEventListener('load', onLoad)
    }
  }, [])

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
    if (!form.recaptchaToken) {
      next.recaptchaToken = 'Please complete the Google reCAPTCHA verification.'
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
      const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string }
      if (!res.ok) {
        throw new Error(data.error || 'Request failed')
      }
      setSubmitState('submitted')
      setSubmitMessage(
        data.message ||
          'Your consultation request has been received. A confirmation email has been sent to you and our clinic team.'
      )
      setForm({
        fullName: '',
        phone: '',
        email: '',
        treatment: preselectedTreatment,
        preferredDate: '',
        message: '',
        recaptchaToken: '',
      })
      if (recaptchaWidgetId.current !== null) {
        window.grecaptcha?.reset(recaptchaWidgetId.current)
      }
    } catch (err) {
      setSubmitState('error')
      setSubmitMessage(
        err instanceof Error && err.message !== 'Request failed'
          ? err.message
          : 'We could not transmit your request right now. Please try again or reach the clinic directly.'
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

      {/* Redesigned Split Editorial Contact Hero with Clinic Entrance Photo */}
      <section className="bg-[#FCF5F2] pt-28 pb-8 sm:pt-32 sm:pb-10 border-b border-[#702D35]/12 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-7 bg-[#702D35]/60" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#702D35]">
                  Private Appointments
                </p>
              </div>
              <MaskedHeading
                as="h1"
                immediate
                lines={['Request a Consultation']}
                className="text-4xl sm:text-5xl lg:text-6xl text-[#292123]"
              />
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#292123]/75">
                Share your aesthetic goals and preferred date. Every treatment plan begins
                with a confidential, clinician-led assessment.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#702D35]/30 bg-white px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#702D35] hover:bg-[#FAF0ED] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Clinic</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -right-2.5 sm:-top-3 sm:-right-3 h-2/3 w-2/3 rounded-2xl border-t border-r border-[#D4AF7A]/60"
                />
                <div className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-2xl bg-[#451A23] shadow-md">
                  <img
                    src="/clinic/clinic-entrance.jpg"
                    alt="AISkin Aesthetics & Anti-Aging clinic entrance in Old Washermanpet, Chennai"
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1217]/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 text-[#FCF5F2]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                      Old Washermanpet, Chennai
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-lg">
                      CMR Tower · Ground Floor
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Layout: Left Clinic Info & Map / Right Consultation Form */}
      <section className="bg-[#FCF5F2] pt-8 sm:pt-10 pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            {/* Left Side: Clinic Contact Information & Live Google Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#702D35]/15 border-t-2 border-t-[#702D35] bg-white p-6 sm:p-8 space-y-6 shadow-sm">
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
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      <a
                        href={`tel:${CLINIC_INFO.secondaryPhoneHref}`}
                        className="block text-xs text-[#702D35] hover:underline"
                      >
                        {CLINIC_INFO.secondaryPhoneDisplay}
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
                      <a
                        href={`mailto:${CLINIC_INFO.emailDisplay}`}
                        className="text-xs text-[#702D35] hover:underline"
                      >
                        {CLINIC_INFO.emailDisplay}
                      </a>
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

                <div className="pt-4 border-t border-[#702D35]/12 flex flex-wrap gap-3">
                  <a
                    href={`tel:${CLINIC_INFO.phoneHref}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#702D35] hover:bg-[#702D35] hover:text-[#FCF5F2] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Clinic</span>
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#702D35] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Consultation</span>
                  </a>
                </div>
              </div>

              {/* Live Google Maps Embed */}
              <div className="rounded-2xl border border-[#702D35]/15 bg-white p-4 sm:p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between gap-2 px-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#702D35]">
                    Clinic Map &amp; Directions
                  </p>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#292123]/55">
                    Old Washermanpet
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl border border-[#702D35]/10 bg-[#FCF5F2]">
                  <iframe
                    title="AISKIN Aesthetic & Anti-Aging – Skin and Hair Clinic, Old Washermanpet"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.6925553287806!2d80.2899247!3d13.1186528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f8e98242153%3A0xc184a9e69103e74a!2sAISKIN%20Aesthetic%20%26%20Anti-Aging%20%E2%80%93%20Skin%20and%20Hair%20Clinic%2C%20Old%20Washermanpet!5e0!3m2!1sen!2sin!4v1798626828856!5m2!1sen!2sin"
                    className="w-full h-[260px] sm:h-[300px] border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: Consultation Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-[#702D35]/15 border-t-2 border-t-[#702D35] bg-white p-6 sm:p-10 space-y-6 shadow-sm"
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

                <div className="space-y-2">
                  <div ref={recaptchaRef} className="overflow-x-auto" />
                  {errors.recaptchaToken && (
                    <p className="text-xs text-[#702D35]" role="alert">
                      {errors.recaptchaToken}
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

    </>
  )
}