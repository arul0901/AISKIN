import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import { Header } from './Header'
import { Footer } from './Footer'
import { useLenisScroll } from '../../hooks/useLenisScroll'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()
  useLenisScroll()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-[#FCF5F2] text-[#292123]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#451A23] focus:px-5 focus:py-2.5 focus:text-xs focus:text-[#FCF5F2]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {/* Mobile Sticky Consultation Bar */}
      {pathname !== '/contact' && (
        <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-[#451A23]/95 backdrop-blur-md border-t border-[#F7C1C1]/20 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <Link
            to="/contact"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F7C1C1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#292123] shadow-sm"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book a Consultation</span>
          </Link>
        </div>
      )}
    </div>
  )
}

