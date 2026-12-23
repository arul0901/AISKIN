import { useEffect, useState } from 'react'

export function useReducedMotionPref() {
  const [prefersReduced, setPrefersReduced] = useState(false)
  const [isMobileOrLowPower, setIsMobileOrLowPower] = useState(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileQuery = window.matchMedia('(max-width: 767px)')

    const update = () => {
      setPrefersReduced(motionQuery.matches)
      const lowCores =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4
      setIsMobileOrLowPower(mobileQuery.matches || lowCores)
    }

    update()
    motionQuery.addEventListener('change', update)
    mobileQuery.addEventListener('change', update)
    return () => {
      motionQuery.removeEventListener('change', update)
      mobileQuery.removeEventListener('change', update)
    }
  }, [])

  return {
    prefersReduced,
    isMobileOrLowPower,
    allowHeavyMotion: !prefersReduced && !isMobileOrLowPower,
  }
}
