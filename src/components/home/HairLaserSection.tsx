import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const HAIR_LASER_SERVICES = [
  {
    code: '01',
    title: 'PRP Hair Treatment',
    description:
      'A platelet-rich plasma treatment option for selected hair thinning and hair-loss concerns.',
    to: '/services?category=hair-scalp',
  },
  {
    code: '02',
    title: 'GFC Hair Treatment',
    description:
      'A growth factor concentrate-based approach to personalised hair restoration care.',
    to: '/services?category=hair-scalp',
  },
  {
    code: '03',
    title: 'Laser Hair Removal',
    description:
      'Laser-based treatment designed to reduce unwanted hair growth across selected body areas.',
    to: '/services?category=laser-hair-removal',
  },
  {
    code: '04',
    title: 'Hair Microneedling',
    description:
      'A scalp-focused procedure incorporated into selected hair treatment protocols.',
    to: '/services?category=hair-scalp',
  },
  {
    code: '05',
    title: 'Hair Mesotherapy',
    description:
      'A scalp treatment involving selected formulations based on individual hair-care needs.',
    to: '/services?category=hair-scalp',
  },
  {
    code: '06',
    title: 'Exosome Hair Treatment',
    description:
      'An advanced hair treatment approach involving exosome-based formulations.',
    to: '/services?category=hair-scalp',
  },
] as const

export function HairLaserSection() {
  return (
    <section className="bg-[#451A23] text-[#FCF5F2] py-16 md:py-24 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-7 bg-[#F7C1C1]/60" />
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#F7C1C1]">
                Hair &amp; Laser Care
              </p>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[#FCF5F2]">
              Advanced Hair Treatments &amp;{' '}
              <span className="font-[family-name:var(--font-editorial)] italic text-[#F7C1C1]">
                Laser Hair Removal in Old Washermanpet
              </span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start md:self-end rounded-full border border-[#F7C1C1]/35 px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F7C1C1] hover:bg-[#F7C1C1] hover:text-[#292123] transition-colors shrink-0"
          >
            <span>Explore Services</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {HAIR_LASER_SERVICES.map((item) => (
            <Link
              key={item.code}
              to={item.to}
              className="group w-[80vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none rounded-2xl border border-[#F7C1C1]/18 bg-[#2A1217]/55 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-[#F7C1C1]/45 hover:bg-[#702D35]/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#F7C1C1]/85">
                  {item.code}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#F7C1C1]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F7C1C1]" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#FCF5F2] group-hover:text-[#F7C1C1] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#FCF5F2]/75 font-light">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}