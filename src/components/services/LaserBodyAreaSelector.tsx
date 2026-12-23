import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ShieldAlert } from 'lucide-react'
import { LASER_BODY_AREAS } from '../../data/treatments'

const ZONES = [
  { id: 'all', label: 'All Areas' },
  { id: 'facial', label: 'Facial Zones' },
  { id: 'upper-body', label: 'Upper Body' },
  { id: 'lower-body', label: 'Lower Body' },
  { id: 'full', label: 'Full Body' },
] as const

export function LaserBodyAreaSelector() {
  const [selectedZone, setSelectedZone] = useState<string>('all')
  const [selectedAreaId, setSelectedAreaId] = useState<string>(LASER_BODY_AREAS[0].id)

  const filteredAreas =
    selectedZone === 'all'
      ? LASER_BODY_AREAS
      : LASER_BODY_AREAS.filter((a) => a.zone === selectedZone)

  const activeArea =
    LASER_BODY_AREAS.find((a) => a.id === selectedAreaId) ?? filteredAreas[0]

  return (
    <div className="mb-10 rounded-2xl border border-[#702D35]/20 bg-white p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#702D35]/12 pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#702D35]">
            Interactive Body-Area Selector
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[#292123]">
            Customize Your Laser Hair Removal Zone
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => {
                setSelectedZone(zone.id)
                const nextList =
                  zone.id === 'all'
                    ? LASER_BODY_AREAS
                    : LASER_BODY_AREAS.filter((a) => a.zone === zone.id)
                if (nextList.length && !nextList.some((a) => a.id === selectedAreaId)) {
                  setSelectedAreaId(nextList[0].id)
                }
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                selectedZone === zone.id
                  ? 'bg-[#702D35] text-[#FCF5F2]'
                  : 'bg-[#FCF5F2] text-[#292123]/75 hover:bg-[#E8B6BC]/35'
              }`}
            >
              {zone.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        {/* Selectable Body Area Pills */}
        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredAreas.map((area) => {
            const isSelected = area.id === activeArea.id
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedAreaId(area.id)}
                className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#702D35] bg-[#702D35] text-[#FCF5F2]'
                    : 'border-[#702D35]/15 bg-[#FCF5F2]/60 text-[#292123] hover:border-[#702D35]/45'
                }`}
              >
                <span className="block font-[family-name:var(--font-display)] text-lg">
                  {area.name}
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.16em] ${
                    isSelected ? 'text-[#F7C1C1]' : 'text-[#702D35]/70'
                  }`}
                >
                  {area.zone.replace('-', ' ')}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Area Detail Panel */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl bg-[#FCF5F2] border border-[#702D35]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-[family-name:var(--font-display)] text-2xl text-[#702D35]">
                  {activeArea.name}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#702D35]/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#702D35]">
                  <ShieldAlert className="h-3 w-3" />
                  Medical Assessment
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#292123]/80">
                {activeArea.description}
              </p>

              <p className="text-xs leading-relaxed text-[#292123]/65 border-l-2 border-[#E8B6BC] pl-3">
                {activeArea.assessmentNote}
              </p>

              <div className="pt-2">
                <Link
                  to={`/contact?treatment=${encodeURIComponent(
                    `Laser Hair Removal – ${activeArea.name}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#702D35] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FCF5F2] transition-colors hover:bg-[#451A23]"
                >
                  <span>Consult for {activeArea.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
