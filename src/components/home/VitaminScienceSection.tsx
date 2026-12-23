import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { MaskedHeading } from '../ui/MaskedHeading'
import { MoleculeViewer3D, type Atom3D, type Bond3D } from './MoleculeViewer3D'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

interface MoleculeEntry {
  id: string
  code: string
  shortLabel: string
  title: string
  subtitle: string
  formulaTag: string
  description: string
  relatedTreatments: string[]
  serviceCategory: string
  atoms: Atom3D[]
  bonds: Bond3D[]
}

const MOLECULES_3D: MoleculeEntry[] = [
  {
    id: 'vitamin-c',
    code: '01',
    shortLabel: 'Vitamin C',
    title: 'Vitamin C (L-Ascorbic Acid)',
    subtitle: 'Antioxidant & Brightening Pathway',
    formulaTag: 'C₆H₈O₆',
    description:
      'Antioxidant vitamin formulations designed to support skin luminosity and oxidative balance, evaluated against your health profile prior to care.',
    relatedTreatments: [
      'Japanese Vitamin Glow Facial',
      'Glutathione IV',
      'Skin Brightening Injection',
    ],
    serviceCategory: 'iv-wellness',
    atoms: [
      { id: 0, el: 'O', x: 18, y: -28, z: 6 },
      { id: 1, el: 'C', x: 56, y: -4, z: -4 },
      { id: 2, el: 'C', x: 42, y: 46, z: -8 },
      { id: 3, el: 'C', x: -14, y: 46, z: 4 },
      { id: 4, el: 'C', x: -30, y: -4, z: 12 },
      { id: 5, el: 'O', x: 102, y: -18, z: -12 },
      { id: 6, el: 'O', x: 74, y: 84, z: -22 },
      { id: 7, el: 'H', x: 106, y: 74, z: -28 },
      { id: 8, el: 'O', x: -46, y: 84, z: 14 },
      { id: 9, el: 'H', x: -32, y: 118, z: 20 },
      { id: 10, el: 'H', x: -46, y: 16, z: 44 },
      { id: 11, el: 'C', x: -72, y: -34, z: -10 },
      { id: 12, el: 'O', x: -94, y: 6, z: -36 },
      { id: 13, el: 'H', x: -122, y: -6, z: -48 },
      { id: 14, el: 'H', x: -96, y: -46, z: 18 },
      { id: 15, el: 'C', x: -58, y: -86, z: -26 },
      { id: 16, el: 'H', x: -26, y: -86, z: -48 },
      { id: 17, el: 'H', x: -46, y: -112, z: -4 },
      { id: 18, el: 'O', x: -96, y: -112, z: -48 },
      { id: 19, el: 'H', x: -82, y: -144, z: -60 },
    ],
    bonds: [
      { a: 0, b: 1 },
      { a: 1, b: 2 },
      { a: 2, b: 3, double: true },
      { a: 3, b: 4 },
      { a: 4, b: 0 },
      { a: 1, b: 5, double: true },
      { a: 2, b: 6 },
      { a: 6, b: 7 },
      { a: 3, b: 8 },
      { a: 8, b: 9 },
      { a: 4, b: 10 },
      { a: 4, b: 11 },
      { a: 11, b: 12 },
      { a: 12, b: 13 },
      { a: 11, b: 14 },
      { a: 11, b: 15 },
      { a: 15, b: 16 },
      { a: 15, b: 17 },
      { a: 15, b: 18 },
      { a: 18, b: 19 },
    ],
  },
  {
    id: 'vitamin-b12',
    code: '02',
    shortLabel: 'Vitamin B₁₂',
    title: 'Vitamin B₁₂ & Regenerative Core',
    subtitle: 'Corrinoid · Cellular Renewal',
    formulaTag: 'C₆₃H₈₈CoN₁₄O₁₄P',
    description:
      'Cobalt-corrinoid cofactor architecture paired with AISkin’s regenerative peptide, polynucleotide, and growth-factor aesthetic protocols.',
    relatedTreatments: ['PDRN', 'Peptide Hair Therapy', 'Exosomes', 'GFC – Face'],
    serviceCategory: 'anti-aging-injectables',
    atoms: [
      { id: 0, el: 'Co', x: 0, y: 0, z: 0 },
      { id: 1, el: 'N', x: 0, y: -44, z: 8 },
      { id: 2, el: 'N', x: 44, y: 0, z: -8 },
      { id: 3, el: 'N', x: 0, y: 44, z: 8 },
      { id: 4, el: 'N', x: -44, y: 0, z: -8 },
      { id: 5, el: 'C', x: -42, y: -42, z: 14 },
      { id: 6, el: 'C', x: 42, y: -42, z: -12 },
      { id: 7, el: 'C', x: 42, y: 42, z: 14 },
      { id: 8, el: 'C', x: -42, y: 42, z: -12 },
      { id: 9, el: 'C', x: -24, y: -76, z: 22 },
      { id: 10, el: 'C', x: 24, y: -76, z: -16 },
      { id: 11, el: 'C', x: 76, y: -24, z: -22 },
      { id: 12, el: 'C', x: 76, y: 24, z: 18 },
      { id: 13, el: 'C', x: 24, y: 76, z: 22 },
      { id: 14, el: 'C', x: -24, y: 76, z: -16 },
      { id: 15, el: 'C', x: -76, y: 24, z: -22 },
      { id: 16, el: 'C', x: -76, y: -24, z: 18 },
      { id: 17, el: 'O', x: 104, y: -44, z: -36 },
      { id: 18, el: 'N', x: -104, y: -44, z: 32 },
      { id: 19, el: 'H', x: -126, y: -56, z: 44 },
      { id: 20, el: 'O', x: 0, y: 0, z: 54 },
    ],
    bonds: [
      { a: 0, b: 1 },
      { a: 0, b: 2 },
      { a: 0, b: 3 },
      { a: 0, b: 4 },
      { a: 0, b: 20 },
      { a: 1, b: 5 },
      { a: 1, b: 6 },
      { a: 2, b: 6 },
      { a: 2, b: 7 },
      { a: 3, b: 7 },
      { a: 3, b: 8 },
      { a: 4, b: 8 },
      { a: 4, b: 5 },
      { a: 5, b: 9 },
      { a: 9, b: 10, double: true },
      { a: 10, b: 6 },
      { a: 6, b: 11 },
      { a: 11, b: 12, double: true },
      { a: 12, b: 7 },
      { a: 7, b: 13 },
      { a: 13, b: 14, double: true },
      { a: 14, b: 8 },
      { a: 8, b: 15 },
      { a: 15, b: 16, double: true },
      { a: 16, b: 5 },
      { a: 11, b: 17, double: true },
      { a: 16, b: 18 },
      { a: 18, b: 19 },
    ],
  },
  {
    id: 'nad-coenzyme',
    code: '03',
    shortLabel: 'NAD+',
    title: 'NAD+ Cellular Coenzyme',
    subtitle: 'Nicotinamide Adenine Dinucleotide',
    formulaTag: 'C₂₁H₂₇N₇O₁₄P₂',
    description:
      'Essential cellular coenzyme protocols administered under physician oversight to complement restorative anti-aging and wellness plans.',
    relatedTreatments: ['NAD+ Injection', 'NCTF'],
    serviceCategory: 'iv-wellness',
    atoms: [
      { id: 0, el: 'N', x: -78, y: 12, z: 14 },
      { id: 1, el: 'C', x: -108, y: -12, z: 6 },
      { id: 2, el: 'C', x: -108, y: -52, z: -12 },
      { id: 3, el: 'C', x: -74, y: -72, z: -22 },
      { id: 4, el: 'C', x: -42, y: -48, z: -14 },
      { id: 5, el: 'C', x: -44, y: -8, z: 4 },
      { id: 6, el: 'C', x: -74, y: -112, z: -38 },
      { id: 7, el: 'O', x: -104, y: -128, z: -48 },
      { id: 8, el: 'N', x: -42, y: -130, z: -42 },
      { id: 9, el: 'O', x: -28, y: 34, z: 24 },
      { id: 10, el: 'P', x: -6, y: 66, z: 14 },
      { id: 11, el: 'O', x: 28, y: 50, z: -8 },
      { id: 12, el: 'P', x: 60, y: 74, z: -18 },
      { id: 13, el: 'O', x: 88, y: 42, z: -6 },
      { id: 14, el: 'N', x: 88, y: 2, z: 14 },
      { id: 15, el: 'C', x: 116, y: -22, z: 22 },
      { id: 16, el: 'N', x: 116, y: -62, z: 8 },
      { id: 17, el: 'C', x: 82, y: -80, z: -14 },
      { id: 18, el: 'C', x: 54, y: -56, z: -20 },
      { id: 19, el: 'N', x: 78, y: -118, z: -28 },
      { id: 20, el: 'H', x: -22, y: -154, z: -50 },
    ],
    bonds: [
      { a: 0, b: 1 },
      { a: 1, b: 2, double: true },
      { a: 2, b: 3 },
      { a: 3, b: 4, double: true },
      { a: 4, b: 5 },
      { a: 5, b: 0, double: true },
      { a: 3, b: 6 },
      { a: 6, b: 7, double: true },
      { a: 6, b: 8 },
      { a: 8, b: 20 },
      { a: 0, b: 9 },
      { a: 9, b: 10 },
      { a: 10, b: 11 },
      { a: 11, b: 12 },
      { a: 12, b: 13 },
      { a: 13, b: 14 },
      { a: 14, b: 15 },
      { a: 15, b: 16, double: true },
      { a: 16, b: 17 },
      { a: 17, b: 18, double: true },
      { a: 18, b: 14 },
      { a: 17, b: 19 },
    ],
  },
  {
    id: 'retinol-vitamin-a',
    code: '04',
    shortLabel: 'Vitamin A',
    title: 'Vitamin A (Retinol) & Hydration',
    subtitle: 'Retinoid Renewal · Hyaluronic Support',
    formulaTag: 'C₂₀H₃₀O',
    description:
      'Clinically calibrated retinoid peels and moisture-binding dermal boosters selected to support barrier suppleness and surface clarity.',
    relatedTreatments: ['Reti Peel', 'Skin Booster', 'Skinvive', 'Hydra Facial'],
    serviceCategory: 'chemical-peels',
    atoms: [
      { id: 0, el: 'C', x: -116, y: -16, z: 16 },
      { id: 1, el: 'C', x: -86, y: -42, z: -8 },
      { id: 2, el: 'C', x: -50, y: -20, z: -12 },
      { id: 3, el: 'C', x: -50, y: 22, z: 8 },
      { id: 4, el: 'C', x: -86, y: 44, z: 24 },
      { id: 5, el: 'C', x: -118, y: 22, z: 32 },
      { id: 6, el: 'C', x: -86, y: -82, z: -20 },
      { id: 7, el: 'C', x: -24, y: 48, z: 28 },
      { id: 8, el: 'C', x: -62, y: 46, z: -28 },
      { id: 9, el: 'C', x: -14, y: -40, z: -22 },
      { id: 10, el: 'C', x: 22, y: -18, z: -8 },
      { id: 11, el: 'C', x: 58, y: -40, z: -18 },
      { id: 12, el: 'C', x: 94, y: -18, z: -4 },
      { id: 13, el: 'C', x: 128, y: -38, z: 8 },
      { id: 14, el: 'O', x: 164, y: -16, z: 18 },
      { id: 15, el: 'H', x: 184, y: -34, z: 26 },
      { id: 16, el: 'C', x: 22, y: 24, z: 8 },
      { id: 17, el: 'C', x: 94, y: 24, z: 12 },
      { id: 18, el: 'H', x: -14, y: -74, z: -36 },
      { id: 19, el: 'H', x: 58, y: -74, z: -32 },
    ],
    bonds: [
      { a: 0, b: 1 },
      { a: 1, b: 2, double: true },
      { a: 2, b: 3 },
      { a: 3, b: 4 },
      { a: 4, b: 5 },
      { a: 5, b: 0 },
      { a: 1, b: 6 },
      { a: 3, b: 7 },
      { a: 3, b: 8 },
      { a: 2, b: 9 },
      { a: 9, b: 10, double: true },
      { a: 10, b: 11 },
      { a: 11, b: 12, double: true },
      { a: 12, b: 13 },
      { a: 13, b: 14 },
      { a: 14, b: 15 },
      { a: 10, b: 16 },
      { a: 12, b: 17 },
      { a: 9, b: 18 },
      { a: 11, b: 19 },
    ],
  },
]

export function VitaminScienceSection() {
  const [activeId, setActiveId] = useState<string>(MOLECULES_3D[0].id)
  const [autoRotate, setAutoRotate] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [resetTrigger, setResetTrigger] = useState(0)
  const [hoveredElement, setHoveredElement] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { prefersReduced } = useReducedMotionPref()

  const active = MOLECULES_3D.find((m) => m.id === activeId) ?? MOLECULES_3D[0]

  const handleSelectMolecule = (id: string) => {
    setActiveId(id)
    setZoomLevel(1)
    setHoveredElement(null)
    setMobileMenuOpen(false)
  }

  return (
    <section className="relative overflow-hidden bg-[#FCF5F2] py-16 lg:py-20 border-t border-[#702D35]/10">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#702D35] mb-2">
              Clinical Formulation Science
            </p>
            <MaskedHeading
              lines={['The Science of', 'AISkin Actives.']}
              className="text-[clamp(2rem,6.5vw,3.75rem)] leading-[1.04] text-[#292123]"
            />
          </div>
          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#292123]/70">
            Drag to rotate, hover atoms to inspect elements, and zoom into each 3D
            molecular structure.
          </p>
        </div>

        {/* Mobile Luxury Custom Dropdown Selector */}
        <div className="relative lg:hidden mb-5 z-30">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-haspopup="listbox"
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#702D35]/25 bg-white px-4 py-3.5 text-left shadow-xs transition-colors hover:border-[#702D35] cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#702D35] font-[family-name:var(--font-editorial)] italic text-sm text-[#FCF5F2]">
                {active.code}
              </span>
              <div className="min-w-0">
                <span className="block truncate font-[family-name:var(--font-display)] text-lg text-[#292123] leading-tight">
                  {active.shortLabel}
                </span>
                <span className="block truncate text-[10px] uppercase tracking-[0.16em] text-[#702D35]/75">
                  {active.subtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="rounded-full bg-[#FCF5F2] border border-[#702D35]/15 px-2.5 py-1 text-[10px] font-medium text-[#702D35]">
                {active.formulaTag}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#702D35] transition-transform duration-300 ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                role="listbox"
                className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#702D35]/20 bg-white shadow-xl divide-y divide-[#702D35]/10"
              >
                {MOLECULES_3D.map((m) => {
                  const isSelected = m.id === active.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectMolecule(m.id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#FCF5F2]'
                          : 'hover:bg-[#FCF5F2]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-[family-name:var(--font-editorial)] italic text-sm ${
                            isSelected ? 'text-[#702D35]' : 'text-[#292123]/45'
                          }`}
                        >
                          {m.code}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block truncate font-[family-name:var(--font-display)] text-base ${
                              isSelected ? 'text-[#702D35]' : 'text-[#292123]'
                            }`}
                          >
                            {m.title}
                          </span>
                          <span className="block truncate text-[10px] uppercase tracking-[0.14em] text-[#292123]/55">
                            {m.formulaTag}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0 text-[#702D35]" />
                      )}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 items-stretch">
          {/* Left: Full-Usage WebGL 3D Pedestal */}
          <div className="lg:flex lg:flex-col">
            <div className="relative h-[380px] sm:h-[460px] lg:h-full lg:min-h-[600px] w-full flex flex-col justify-between border border-[#702D35]/15 bg-gradient-to-b from-[#FAF5F0] to-[#F3E9E2]">
              <div className="relative z-10 flex items-center justify-between px-5 sm:px-6 pt-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#702D35]">
                    {active.formulaTag}
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-lg text-[#292123]">
                    {active.shortLabel}
                  </span>
                </div>

                {/* Zoom, Reset & Orbit Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.18).toFixed(2)))}
                    aria-label="Zoom out"
                    className="border border-[#702D35]/20 p-2 sm:p-1.5 text-[#292123]/75 hover:border-[#702D35] hover:text-[#702D35] transition-colors cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(1.55, +(z + 0.18).toFixed(2)))}
                    aria-label="Zoom in"
                    className="border border-[#702D35]/20 p-2 sm:p-1.5 text-[#292123]/75 hover:border-[#702D35] hover:text-[#702D35] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoomLevel(1)
                      setResetTrigger((r) => r + 1)
                    }}
                    aria-label="Reset 3D view"
                    className="border border-[#702D35]/20 p-2 sm:p-1.5 text-[#292123]/75 hover:border-[#702D35] hover:text-[#702D35] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoRotate((p) => !p)}
                    aria-label={autoRotate ? 'Pause 3D orbit' : 'Resume 3D orbit'}
                    className="inline-flex items-center gap-1.5 border border-[#702D35]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#292123]/75 hover:border-[#702D35] hover:text-[#702D35] transition-colors cursor-pointer"
                  >
                    {autoRotate ? (
                      <>
                        <Pause className="h-3 w-3" />
                        <span>Orbit</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" />
                        <span>Paused</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="absolute inset-0 top-14 bottom-10">
                <MoleculeViewer3D
                  atoms={active.atoms}
                  bonds={active.bonds}
                  autoRotate={autoRotate}
                  prefersReduced={prefersReduced}
                  zoomLevel={zoomLevel}
                  resetTrigger={resetTrigger}
                  onHoverElement={setHoveredElement}
                  ariaLabel={`Interactive 3D molecular model of ${active.title}`}
                />

                {/* Hovered Atom Element Readout */}
                {hoveredElement && (
                  <div className="pointer-events-none absolute top-2 left-6 rounded-full border border-[#702D35]/25 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#702D35] backdrop-blur-xs">
                    {hoveredElement}
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 h-6 w-52 rounded-full bg-[#451A23]/12 blur-md"
                />
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 pb-5 pt-3 border-t border-[#702D35]/10 text-[10px] uppercase tracking-[0.16em] text-[#292123]/60">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#24222C]" /> C
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#B82430]" /> O
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#2D4D7E]" /> N
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#F4F1ED] ring-1 ring-[#292123]/25" /> H
                  </span>
                </div>
                <span>Drag · Double-click to reset</span>
              </div>
            </div>
          </div>

          {/* Mobile Active Summary */}
          <div className="lg:hidden space-y-4 border-t border-b border-[#702D35]/15 py-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#702D35]">
              {active.subtitle}
            </p>
            <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#292123]">
              {active.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#292123]/75">
              {active.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {active.relatedTreatments.map((t) => (
                  <Link
                    key={t}
                    to={`/contact?treatment=${encodeURIComponent(t)}`}
                    className="rounded-full border border-[#702D35]/20 bg-white px-3 py-1 text-[10px] text-[#702D35] hover:bg-[#702D35] hover:text-[#FCF5F2] transition-colors"
                  >
                    {t}
                  </Link>
                ))}
              </div>
              <Link
                to={`/services?category=${active.serviceCategory}`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#702D35]"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Polished Editorial Accordion Index */}
          <div className="hidden lg:flex lg:flex-col lg:justify-between divide-y divide-[#702D35]/15 border-t border-b border-[#702D35]/15">
            {MOLECULES_3D.map((complex) => {
              const isSelected = complex.id === active.id
              return (
                <div
                  key={complex.id}
                  className={`relative transition-colors duration-300 ${
                    isSelected ? 'bg-white/65' : 'hover:bg-white/35'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeMoleculeRail"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#702D35]"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => handleSelectMolecule(complex.id)}
                    aria-expanded={isSelected}
                    className="group w-full text-left py-6 px-5 cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs font-medium tracking-[0.2em] transition-colors ${
                          isSelected
                            ? 'text-[#702D35]'
                            : 'text-[#292123]/40 group-hover:text-[#702D35]/70'
                        }`}
                      >
                        {complex.code}
                      </span>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#292123]/55 mb-1">
                          {complex.subtitle}
                        </span>
                        <h3
                          className={`font-[family-name:var(--font-display)] text-2xl xl:text-[1.8rem] leading-tight transition-colors ${
                            isSelected
                              ? 'text-[#702D35]'
                              : 'text-[#292123] group-hover:text-[#702D35]'
                          }`}
                        >
                          {complex.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`text-xs tracking-[0.12em] transition-colors ${
                          isSelected
                            ? 'text-[#702D35] font-medium'
                            : 'text-[#292123]/45'
                        }`}
                      >
                        {complex.formulaTag}
                      </span>
                      <Plus
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isSelected
                            ? 'rotate-45 text-[#702D35]'
                            : 'text-[#292123]/40 group-hover:text-[#702D35]'
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-7 pl-14 space-y-5">
                          <p className="text-sm leading-relaxed text-[#292123]/75 max-w-xl">
                            {complex.description}
                          </p>

                          <div className="pt-3 border-t border-[#702D35]/10 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                              {complex.relatedTreatments.map((t) => (
                                <Link
                                  key={t}
                                  to={`/contact?treatment=${encodeURIComponent(t)}`}
                                  className="rounded-full border border-[#702D35]/20 bg-[#FCF5F2] px-3.5 py-1 text-[11px] text-[#702D35] transition-colors hover:bg-[#702D35] hover:text-[#FCF5F2]"
                                >
                                  {t}
                                </Link>
                              ))}
                            </div>

                            <Link
                              to={`/services?category=${complex.serviceCategory}`}
                              className="rose-underline inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#702D35] shrink-0"
                            >
                              <span>Explore Protocol</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}






