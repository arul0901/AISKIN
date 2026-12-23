import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Clock, Mail } from 'lucide-react'
import { InstagramIcon } from '../ui/InstagramIcon'
import { BrandLogo } from '../ui/BrandLogo'
import { CLINIC_INFO } from '../../data/clinicInfo'
import { SERVICE_CATEGORIES } from '../../data/treatments'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#451A23] text-[#FCF5F2] border-t border-[#F7C1C1]/15 pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo size="lg" showTextLabel />
            <p className="max-w-sm text-sm leading-relaxed text-[#FCF5F2]/75">
              With {CLINIC_INFO.experienceYears} years of experience in aesthetics and
              anti-aging care, AISkin blends clinical rigor, warm hospitality, and
              accessible pricing around your unique goals.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7C1C1]/45 px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F7C1C1] transition-colors hover:bg-[#F7C1C1] hover:text-[#292123]"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-[family-name:var(--font-display)] text-xl text-[#F7C1C1]">
              Clinic
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FCF5F2]/80">
              <li>
                <Link to="/" className="rose-underline hover:text-[#F7C1C1]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="rose-underline hover:text-[#F7C1C1]">
                  Services Directory
                </Link>
              </li>
              <li>
                <Link to="/about" className="rose-underline hover:text-[#F7C1C1]">
                  About AISkin
                </Link>
              </li>
              <li>
                <Link to="/contact" className="rose-underline hover:text-[#F7C1C1]">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatment Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[family-name:var(--font-display)] text-xl text-[#F7C1C1]">
              Treatments
            </h3>
            <ul className="space-y-2 text-sm text-[#FCF5F2]/80">
              {SERVICE_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/services?category=${cat.id}`}
                    className="rose-underline hover:text-[#F7C1C1]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="text-xs uppercase tracking-[0.16em] text-[#F7C1C1] hover:underline"
                >
                  Explore all 9 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinic Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[family-name:var(--font-display)] text-xl text-[#F7C1C1]">
              Visit &amp; Connect
            </h3>
            <ul className="space-y-3.5 text-xs leading-relaxed text-[#FCF5F2]/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                <div className="space-y-1">
                  <a
                    href={`tel:${CLINIC_INFO.phoneHref}`}
                    className="block hover:text-[#F7C1C1] transition-colors"
                  >
                    {CLINIC_INFO.phoneDisplay} <span className="text-[10px] opacity-60">(Main)</span>
                  </a>
                  <a
                    href={`tel:${CLINIC_INFO.secondaryPhoneHref}`}
                    className="block hover:text-[#F7C1C1] transition-colors"
                  >
                    {CLINIC_INFO.secondaryPhoneDisplay} <span className="text-[10px] opacity-60">(Secondary)</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#F7C1C1]" />
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rose-underline hover:text-[#F7C1C1] transition-colors"
                >
                  {CLINIC_INFO.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#F7C1C1]" />
                <span>{CLINIC_INFO.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#F7C1C1] mt-0.5" />
                <span>
                  {CLINIC_INFO.openingHours[0].days}: {CLINIC_INFO.openingHours[0].hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Clinical Note */}
        <div className="mt-14 pt-8 border-t border-[#F7C1C1]/15 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-[#FCF5F2]/60">
          <p>
            © {year} {CLINIC_INFO.fullTitle}. All rights reserved.
          </p>
          <p className="max-w-xl md:text-right">
            All aesthetic and medical treatments require an individualized clinical
            assessment prior to care. Information on this site is for educational
            purposes and pending final clinical review.
          </p>
        </div>
      </div>
    </footer>
  )
}



