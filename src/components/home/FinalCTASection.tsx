import { ArrowRight } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { MagneticButton } from '../ui/MagneticButton'

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#702D35] via-[#592129] to-[#451A23] py-24 md:py-32 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full border border-[#F7C1C1]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[38rem] w-[38rem] rounded-full border border-[#F7C1C1]/10"
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1]/85 mb-5">
          Begin Your Care
        </p>

        <MaskedHeading
          lines={['A More Confident You', 'Starts Here.']}
          className="text-4xl sm:text-6xl lg:text-7xl leading-[1.03] text-[#F7C1C1]"
        />

        <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#FCF5F2]/80 font-light">
          Schedule a private consultation with our clinical team to discuss your skin,
          hair, or aesthetic goals in a calm, transparent setting.
        </p>

        <div className="mt-10">
          <MagneticButton to="/contact" variant="secondary">
            <span>Book Your Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
