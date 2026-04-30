/** API origin without trailing slash. Set `VITE_API_BASE_URL` in `.env` / `.env.local`. */
const DEFAULT_API_BASE = 'https://grocery.newcinderella.online'

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, '')
}

export const env = {
  apiBaseUrl: stripTrailingSlash(
    import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE,
  ),
  /**
   * Backend Google OAuth entry endpoint (expects POST in this app).
   * Override with `VITE_GOOGLE_LOGIN_URL` when needed.
   */
  googleLoginUrl: stripTrailingSlash(
    import.meta.env.VITE_GOOGLE_LOGIN_URL || `${DEFAULT_API_BASE}/api/auth/google`,
  ),
} as const
