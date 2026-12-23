import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

interface MagneticButtonProps {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'outline-light' | 'outline-dark'
  className?: string
  ariaLabel?: string
}

const VARIANT_CLASSES = {
  primary:
    'bg-[#702D35] text-[#FCF5F2] border border-[#702D35] hover:bg-[#451A23] hover:border-[#451A23]',
  secondary:
    'bg-[#F7C1C1] text-[#292123] border border-[#F7C1C1] hover:bg-[#E8B6BC] hover:border-[#E8B6BC]',
  'outline-light':
    'bg-transparent text-[#FCF5F2] border border-[#F7C1C1]/60 hover:bg-[#F7C1C1]/10 hover:border-[#F7C1C1]',
  'outline-dark':
    'bg-transparent text-[#702D35] border border-[#702D35]/40 hover:bg-[#702D35] hover:text-[#FCF5F2]',
} as const

export function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const { allowHeavyMotion } = useReducedMotionPref()

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowHeavyMotion || disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const baseClasses = `inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.12em] uppercase transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={allowHeavyMotion ? { x: offset.x, y: offset.y } : undefined}
      transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={baseClasses} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : href ? (
        <a href={href} className={baseClasses} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  )
}
