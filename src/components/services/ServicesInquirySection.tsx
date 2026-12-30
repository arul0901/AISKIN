import { useEffect, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { ALL_TREATMENTS } from '../../data/treatments'

interface ServicesInquirySectionProps {
  preselectedTreatment: string
}

export function ServicesInquirySection({
  preselectedTreatment,
}: ServicesInquirySectionProps) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment,
    preferredDate: '',
    message: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'backend-unconfigured' | 'submitted' | 'error'
  >('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((f) => ({ ...f, treatment: preselectedTreatment }))
    }
  }, [preselectedTreatment])

  const validate = () => {
    const next: Record<string, string> = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.treatment.trim()) {
      next.treatment = 'Please select a treatment of interest.'
    }
    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    if (!CLINIC_INFO.consultationEndpoint) {
      setSubmitState('backend-unconfigured')
      setSubmitMessage(
        'Your consultation request is validated and ready, however online form submission is not yet connected to a live clinic scheduling backend. Please reach our clinic directly via phone or WhatsApp below.'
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
      if (!res.ok) throw new Error('Request failed')
      setSubmitState('submitted')
      setSubmitMessage(
        'Your consultation request has been received. Our clinic coordinator will follow up with you shortly.'
      )
    } catch {
      setSubmitState('error')
      setSubmitMessage(
        'We could not transmit your request right now. Please try again or reach the clinic via phone or WhatsApp.'
      )
    }
  }

  const todayIso = new Date().toISOString().split('T')[0]

  return (
    <section
      id="services-inquiry"
      className="bg-[#FCF5F2] py-18 md:py-24 border-t border-[#702D35]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column (Below form on mobile): Dark Brand Contact Info */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex">
            <div className="w-full rounded-3xl bg-[#451A23] text-[#FCF5F2] p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#F7C1C1]">
                    Clinic Concierge
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#FCF5F2]">
                    Visit &amp; Connect
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#FCF5F2]/80">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#F7C1C1] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <a
                        href={`tel:${CLINIC_INFO.phoneHref}`}
                        className="block hover:text-[#F7C1C1]"
                      >
                        {CLINIC_INFO.phoneDisplay} (Main)
                      </a>
                      <a
                        href={`tel:${CLINIC_INFO.secondaryPhoneHref}`}
                        className="block hover:text-[#F7C1C1]"
                      >
                        {CLINIC_INFO.secondaryPhoneDisplay} (Secondary)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#F7C1C1] shrink-0 mt-1" />
                    <span>
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#F7C1C1] shrink-0 mt-1" />
                    <div>
                      {CLINIC_INFO.openingHours.map((slot) => (
                        <p key={slot.days}>
                          {slot.days}: {slot.hours}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#F7C1C1]/15 space-y-4">
                <p className="text-xs leading-relaxed text-[#FCF5F2]/70">
                  All aesthetic and laser procedures require an in-person clinical
                  assessment to confirm individual suitability.
                </p>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F7C1C1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#292123] hover:bg-[#FCF5F2] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (First on mobile): Consultation Enquiry Form */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#702D35]/15 bg-white p-6 sm:p-10 space-y-5"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2">
                  Consultation Enquiry
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[#292123] leading-[1.06]">
                  Let’s Find the Right <br />
                  <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[#702D35]">
                    Care for You.
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="srv-fullName"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="srv-fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, fullName: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                    placeholder="Your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#702D35]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="srv-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="srv-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#702D35]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="srv-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="srv-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#702D35]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="srv-date"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                  >
                    Preferred Appointment Date
                  </label>
                  <input
                    id="srv-date"
                    type="date"
                    min={todayIso}
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, preferredDate: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="srv-treatment"
                  className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                >
                  Treatment of Interest *
                </label>
                <select
                  id="srv-treatment"
                  value={form.treatment}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, treatment: e.target.value }))
                  }
                  className="w-full min-h-[48px] rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                >
                  <option value="">Select a treatment or general consultation</option>
                  <option value="General Aesthetic Consultation">
                    General Aesthetic Consultation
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
                  <p className="mt-1 text-xs text-[#702D35]" role="alert">
                    {errors.treatment}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="srv-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#292123]/75 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="srv-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#702D35]/20 bg-[#FCF5F2]/45 px-4 py-3 text-base sm:text-sm text-[#292123] focus:border-[#702D35] focus:bg-white focus:outline-none"
                  placeholder="Share your goals or preferred visit timing..."
                />
              </div>

              {submitState === 'backend-unconfigured' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#702D35]/25 bg-[#FCF5F2] p-3.5 text-xs text-[#292123]"
                >
                  <Info className="h-4 w-4 text-[#702D35] shrink-0 mt-0.5" />
                  <p>{submitMessage}</p>
                </div>
              )}

              {submitState === 'submitted' && (
                <div
                  role="status"
                  className="rounded-xl border border-[#702D35]/25 bg-[#FCF5F2] p-3.5 text-xs text-[#292123]"
                >
                  {submitMessage}
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-[#702D35] bg-[#702D35]/5 p-3.5 text-xs text-[#702D35]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p>{submitMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#702D35] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF5F2] hover:bg-[#451A23] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {submitState === 'submitting' ? 'Submitting...' : 'Submit Request'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
