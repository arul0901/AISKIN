import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from '../ui/BrandLogo'
import { SERVICE_CATEGORIES, ALL_TREATMENTS } from '../../data/treatments'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasMegaMenu: true },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
] as const

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null)

  const hasDarkHero = pathname === '/' || pathname === '/services' || pathname === '/about'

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
    setMegaMenuOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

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
        onMouseLeave={() => setMegaMenuOpen(false)}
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
              const isActive = pathname === item.to
              const textColor = isDarkBar
                ? 'text-[#FCF5F2]/90 hover:text-[#F7C1C1]'
                : 'text-[#292123]/85 hover:text-[#702D35]'

              if ('hasMegaMenu' in item && item.hasMegaMenu) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                  >
                    <Link
                      to={item.to}
                      data-active={isActive}
                      className={`rose-underline inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium tracking-[0.16em] uppercase transition-colors ${textColor}`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          megaMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </Link>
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

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#451A23] text-[#FCF5F2] border-t border-b border-[#F7C1C1]/20 shadow-2xl"
            >
              <div className="mx-auto max-w-7xl px-8 lg:px-12 py-9">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-3 border-r border-[#F7C1C1]/15 pr-6 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#F7C1C1]">
                        Clinical Directory
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#FCF5F2]">
                        Personalized Aesthetic Care
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#FCF5F2]/75">
                        Explore our nine specialized treatment categories, each guided by
                        medical assessment and 7 years of clinical experience.
                      </p>
                    </div>
                    <Link
                      to="/services"
                      onClick={() => setMegaMenuOpen(false)}
                      className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#F7C1C1] hover:text-[#FCF5F2]"
                    >
                      <span>View All Treatments</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-5">
                    {SERVICE_CATEGORIES.map((category) => {
                      const count = ALL_TREATMENTS.filter(
                        (t) => t.categoryId === category.id
                      ).length
                      return (
                        <Link
                          key={category.id}
                          to={`/services?category=${category.id}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className="group block rounded-lg p-2.5 -m-2.5 transition-colors hover:bg-[#702D35]/45"
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="text-[10px] tracking-[0.2em] uppercase text-[#F7C1C1]/80">
                              {category.code}.
                            </span>
                            <span className="text-[10px] text-[#FCF5F2]/50">
                              {count} treatments
                            </span>
                          </div>
                          <p className="mt-1 font-[family-name:var(--font-display)] text-lg text-[#FCF5F2] group-hover:text-[#F7C1C1] transition-colors">
                            {category.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#FCF5F2]/65 line-clamp-1">
                            {category.tagline}
                          </p>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
                if ('hasMegaMenu' in item && item.hasMegaMenu) {
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * idx }}
                      className="border-b border-[#F7C1C1]/15 pb-4"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          to="/services"
                          onClick={() => setMobileMenuOpen(false)}
                          className="font-[family-name:var(--font-display)] text-3xl text-[#FCF5F2]"
                        >
                          Services
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCategory((prev) =>
                              prev === 'all' ? null : 'all'
                            )
                          }
                          aria-label="Toggle treatment categories"
                          className="rounded-full border border-[#F7C1C1]/30 p-2 text-[#F7C1C1]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              expandedMobileCategory === 'all' ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {expandedMobileCategory === 'all' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-2.5 pl-2 border-l border-[#F7C1C1]/25">
                              {SERVICE_CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.id}
                                  to={`/services?category=${cat.id}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block py-1 text-sm text-[#FCF5F2]/80 hover:text-[#F7C1C1]"
                                >
                                  <span className="text-[#F7C1C1] mr-2 text-xs">
                                    {cat.code}.
                                  </span>
                                  {cat.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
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


