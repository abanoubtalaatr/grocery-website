/** API origin without trailing slash. Set `VITE_API_BASE_URL` in `.env` / `.env.local`. */
const DEFAULT_API_BASE = 'https://grocery.newcinderella.online'

function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, '')
}

export const env = {
  apiBaseUrl: stripTrailingSlash(
    import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE,
  ),
} as const
