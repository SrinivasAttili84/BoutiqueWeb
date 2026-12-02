import { useSyncExternalStore } from 'react'

/* Current hash route without the leading '#', e.g. '/women'. */
function subscribe(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getSnapshot() {
  return window.location.hash.replace(/^#/, '') || '/'
}

export function useHashPath() {
  return useSyncExternalStore(subscribe, getSnapshot, () => '/')
}
