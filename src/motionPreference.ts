import { useState, useSyncExternalStore } from 'react'

export type MotionMode = 'auto' | 'full' | 'reduced'

const storageKey = 'christmas-motion'
const query = window.matchMedia('(prefers-reduced-motion: reduce)')

function readMode(): MotionMode {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'full' || saved === 'reduced') return saved
  } catch {
    // The preference remains usable when storage is disabled.
  }
  return 'auto'
}

function subscribe(listener: () => void) {
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

export function useMotionPreference() {
  const [mode, setMode] = useState(readMode)
  const systemReduced = useSyncExternalStore(subscribe, () => query.matches)
  function changeMode(preference: MotionMode) {
    setMode(preference)
    try {
      localStorage.setItem(storageKey, preference)
    } catch {
      // The current selection still applies to this visit.
    }
  }
  return {
    mode,
    changeMode,
    systemReduced,
    reduced: mode === 'reduced' || (mode === 'auto' && systemReduced),
  }
}
