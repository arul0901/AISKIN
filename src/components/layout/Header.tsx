import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { BrandLogo } from '../ui/BrandLogo'

export const SERVICE_NAV_ITEMS = [
  {
    label: 'Glutathione Skin Whitening',
    to: '/services/glutathione-iv-old-washermanpet',
  },
  {
    label: 'Weight / Fat Loss Centres',
    to: '/services/weight-fat-loss-old-washermanpet',
  },
  {
    label: 'Double Chin Treatment',
    to: '/services/double-chin-treatment-old-washermanpet',
  },
] as const

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
] as const

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const hasDarkHero =
    pathname === '/' || pathname.startsWith('/services') || pathname === '/about'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const isDarkBar = scrolled || hasDarkHero

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#451A23]/95 backdrop-blur-md border-b border-[#F7C1C1]/15 py-3 shadow-sm'
            : hasDarkHero
              ? 'bg-gradient-to-b from-[#451A23]/70 to-transparent py-4 md:py-5'
              : 'bg-[#FCF5F2]/95 backdrop-blur-md border-b border-[#702D35]/10 py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Logo */}
          <div className={isDarkBar ? 'text-[#FCF5F2]' : 'text-[#292123]'}>
            <BrandLogo size="sm" showTextLabel />
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-10"
          >
            {NAV_LINKS.map((item) => {
              const isServices = 'hasDropdown' in item && item.hasDropdown
              const isActive = isServices
                ? pathname.startsWith('/services')
                : pathname === item.to
              const textColor = isDarkBar
                ? 'text-[#FCF5F2]/90 hover:text-[#F7C1C1]'
                : 'text-[#292123]/85 hover:text-[#702D35]'

              if (isServices) {
                return (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      data-active={isActive}
                      className={`rose-underline inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer ${textColor}`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full pt-3 w-72 z-50"
                        >
                          <div className="rounded-2xl border border-[#702D35]/15 bg-[#FCF5F2] p-2 shadow-[0_22px_45px_-15px_rgba(69,26,35,0.28)] max-h-[68vh] overflow-y-auto">
                            <p className="px-3 pt-1.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#702D35]/75 border-b border-[#702D35]/10 mb-1">
                              Service Pages
                            </p>
                            {SERVICE_NAV_ITEMS.map((service) => {
                              const isCurrent = pathname === service.to
                              return (
                                <Link
                                  key={service.to}
                                  to={service.to}
                                  role="menuitem"
                                  onClick={() => setServicesOpen(false)}
                                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs transition-colors ${
                                    isCurrent
                                      ? 'bg-[#702D35] text-[#FCF5F2] font-medium'
                                      : 'text-[#292123] hover:bg-[#FAF0ED] hover:text-[#702D35]'
                                  }`}
                                >
                                  <span>{service.label}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                                </Link>
                              )
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={isActive}
                  className={`rose-underline whitespace-nowrap text-xs font-medium tracking-[0.16em] uppercase transition-colors ${textColor}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Consultation CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={`hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 ${
                isDarkBar
                  ? 'bg-[#F7C1C1] text-[#292123] hover:bg-[#FCF5F2]'
                  : 'bg-[#702D35] text-[#FCF5F2] hover:bg-[#451A23]'
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`inline-flex lg:hidden items-center justify-center rounded-full p-2.5 transition-colors ${
                isDarkBar
                  ? 'text-[#FCF5F2] hover:bg-[#FCF5F2]/10'
                  : 'text-[#292123] hover:bg-[#702D35]/10'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Animated Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#451A23] text-[#FCF5F2] flex flex-col pt-24 pb-8 px-6 overflow-y-auto lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex-1 space-y-5">
              {NAV_LINKS.map((item, idx) => {
                const isServices = 'hasDropdown' in item && item.hasDropdown
                if (isServices) {
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * idx }}
                      className="border-b border-[#F7C1C1]/15 pb-4"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        aria-expanded={mobileServicesOpen}
                        className="flex w-full items-center justify-between font-[family-name:var(--font-display)] text-3xl text-[#FCF5F2] cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-[#F7C1C1] transition-transform duration-200 ${
                            mobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="mt-3 space-y-2 pl-3 border-l border-[#F7C1C1]/25">
                          {SERVICE_NAV_ITEMS.map((service) => (
                            <Link
                              key={service.to}
                              to={service.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between py-1.5 text-sm text-[#F7C1C1] hover:text-[#FCF5F2]"
                            >
                              <span>{service.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )
                }

                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * idx }}
                    className="border-b border-[#F7C1C1]/15 pb-4"
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block font-[family-name:var(--font-display)] text-3xl text-[#FCF5F2]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            <div className="mt-8 pt-4 border-t border-[#F7C1C1]/15">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F7C1C1] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#292123]"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
