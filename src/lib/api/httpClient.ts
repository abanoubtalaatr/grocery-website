import { env } from '@/config/env'
import { getStoredToken } from '@/lib/auth/authTokenStorage'

/**
 * `fetch` wrapper for authenticated calls. Paths are relative to the API base, e.g. `/api/user`.
 */
export function apiFetch(path: string, init: RequestInit = {}) {
  const url = path.startsWith('http')
    ? path
    : `${env.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`

  const headers = new Headers(init.headers)
  const token = getStoredToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json')
  }
  if (init.body && !headers.has('Content-Type') && typeof init.body === 'string') {
    headers.set('Content-Type', 'application/json')
  }

  return fetch(url, { ...init, headers })
}
