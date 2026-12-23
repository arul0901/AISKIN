import { Link } from 'react-router-dom'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showTextLabel?: boolean
}

const SIZE_CLASSES = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12 md:h-14 md:w-14',
  lg: 'h-16 w-16 md:h-20 md:w-20',
} as const

export function BrandLogo({ size = 'md', className = '', showTextLabel = false }: BrandLogoProps) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#F7C1C1] rounded-full ${className}`}
      aria-label="AISkin – Aesthetics & Anti-Aging Home"
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#702D35] ring-1 ring-[#F7C1C1]/45 transition-transform duration-500 group-hover:scale-[1.03] ${SIZE_CLASSES[size]}`}
      >
        <img
          src="/aiskinlogo.png"
          alt="AISkin Aesthetics & Anti-Aging Logo"
          className="h-full w-full object-cover"
        />
      </span>
      {showTextLabel && (
        <span className="hidden sm:flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-lg tracking-[0.18em] uppercase text-current">
            AISkin
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase opacity-75">
            Aesthetics &amp; Anti-Aging
          </span>
        </span>
      )}
    </Link>
  )
}
