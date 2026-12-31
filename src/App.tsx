import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Layout } from './components/layout/Layout'

const HomePage = lazy(() => import('./pages/HomePage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const GlutathioneIvOldWashermanpetPage = lazy(
  () => import('./pages/services/glutathione-iv-old-washermanpet')
)
const WeightFatLossOldWashermanpetPage = lazy(
  () => import('./pages/services/weight-fat-loss-old-washermanpet')
)
const DoubleChinTreatmentOldWashermanpetPage = lazy(
  () => import('./pages/services/double-chin-treatment-old-washermanpet')
)
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FCF5F2]">
      <div className="h-8 w-8 rounded-full border-2 border-[#702D35]/20 border-t-[#702D35] animate-spin" />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route
              path="/services/glutathione-iv-old-washermanpet"
              element={<GlutathioneIvOldWashermanpetPage />}
            />
            <Route
              path="/services/weight-fat-loss-old-washermanpet"
              element={<WeightFatLossOldWashermanpetPage />}
            />
            <Route
              path="/services/double-chin-treatment-old-washermanpet"
              element={<DoubleChinTreatmentOldWashermanpetPage />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  )
}
