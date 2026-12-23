import { SEOHead } from '../components/ui/SEOHead'
import { HeroSection } from '../components/home/HeroSection'
import { AboutPreviewSection } from '../components/home/AboutPreviewSection'
import { SkincareStorySection } from '../components/home/SkincareStorySection'
import { BentoServicesSection } from '../components/home/BentoServicesSection'
import { VitaminScienceSection } from '../components/home/VitaminScienceSection'
import { FeaturedTreatmentsCarousel } from '../components/home/FeaturedTreatmentsCarousel'
import { BrandValuesSection } from '../components/home/BrandValuesSection'
import { PatientJourneySection } from '../components/home/PatientJourneySection'
import { WhyChooseSection } from '../components/home/WhyChooseSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { InstagramGallerySection } from '../components/home/InstagramGallerySection'
import { FinalCTASection } from '../components/home/FinalCTASection'

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="AISkin – Aesthetics & Anti-Aging | Personalized Medical Aesthetic Care"
        description="With 7 years of experience, AISkin offers personalized skin rejuvenation, hair restoration, injectables, laser treatments, and wellness care in a warm, welcoming clinic."
        canonicalPath="/"
      />
      <HeroSection />
      <AboutPreviewSection />
      <SkincareStorySection />
      <BentoServicesSection />
      <VitaminScienceSection />
      <FeaturedTreatmentsCarousel />
      <BrandValuesSection />
      <PatientJourneySection />
      <WhyChooseSection />
      <TestimonialsSection />
      <InstagramGallerySection />
      <FinalCTASection />
    </>
  )
}
