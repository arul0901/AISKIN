import { useEffect } from 'react'
import { CLINIC_INFO } from '../../data/clinicInfo'

interface SEOHeadProps {
  title: string
  description: string
  canonicalPath?: string
}

export function SEOHead({ title, description, canonicalPath = '/' }: SEOHeadProps) {
  useEffect(() => {
    document.title = title

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', description)

    const origin = window.location.origin
    const canonicalUrl = `${origin}${canonicalPath}`
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    const scriptId = 'aiskin-structured-data'
    let jsonLd = document.getElementById(scriptId) as HTMLScriptElement | null
    if (!jsonLd) {
      jsonLd = document.createElement('script')
      jsonLd.id = scriptId
      jsonLd.type = 'application/ld+json'
      document.head.appendChild(jsonLd)
    }

    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: CLINIC_INFO.fullTitle,
      description,
      url: canonicalUrl,
      medicalSpecialty: 'Dermatology',
    })
  }, [title, description, canonicalPath])

  return null
}
