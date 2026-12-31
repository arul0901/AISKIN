import { SEOHead } from '../components/ui/SEOHead'
import { HeroSection } from '../components/home/HeroSection'
import { AboutPreviewSection } from '../components/home/AboutPreviewSection'
import { SkincareStorySection } from '../components/home/SkincareStorySection'
import { BentoServicesSection } from '../components/home/BentoServicesSection'
import { VitaminScienceSection } from '../components/home/VitaminScienceSection'
import { BrandValuesSection } from '../components/home/BrandValuesSection'
import { PatientJourneySection } from '../components/home/PatientJourneySection'
import { WhyChooseSection } from '../components/home/WhyChooseSection'
import { DoctorSection } from '../components/home/DoctorSection'
import { InstagramGallerySection } from '../components/home/InstagramGallerySection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { FinalCTASection } from '../components/home/FinalCTASection'

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="AISkin – Aesthetics & Anti-Aging | Skin, Hair & Aesthetic Clinic in Old Washermanpet, Chennai"
        description="With 7+ years of clinical aesthetic experience, Dr. Aiswarya at AISKIN offers personalised skin treatments, hair care, and advanced aesthetic procedures in Old Washermanpet, Chennai."
        canonicalPath="/"
      />
      <HeroSection />
      <AboutPreviewSection />
      <SkincareStorySection />
      <WhyChooseSection />
      <BentoServicesSection />
      <VitaminScienceSection />
      <BrandValuesSection />
      <PatientJourneySection />
      <InstagramGallerySection />
      <DoctorSection />
      <TestimonialsSection />
      <FinalCTASection />
    </>
  )
}