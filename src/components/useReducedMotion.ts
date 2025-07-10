import { useSyncExternalStore } from 'react'

const query = () => matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(cb: () => void) {
  const m = query()
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => query().matches)
}
