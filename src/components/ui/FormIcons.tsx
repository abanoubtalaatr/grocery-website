import type { SVGProps } from 'react'
import { cn } from '@/lib/cn'

const icon = 'h-5 w-5 shrink-0 stroke-current' as const

export function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={icon} fill="none" strokeWidth={1.5} aria-hidden {...props}>
      <path
        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 20.25a7.5 7.5 0 0 1 15 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EnvelopeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={icon} fill="none" strokeWidth={1.5} aria-hidden {...props}>
      <path
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5A2.25 2.25 0 0 1 2.25 17.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15A2.25 2.25 0 0 0 2.25 6.75m19.5 0-8.1 5.1a1.5 1.5 0 0 1-1.2 0l-8.1-5.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={icon} fill="none" strokeWidth={1.5} aria-hidden {...props}>
      <path
        d="M16.5 10.5V6.75A4.5 4.5 0 0 0 12 2.25a4.5 4.5 0 0 0-4.5 4.5V10.5M12 12.75v1.5m-7.5-1.5h15a1.5 1.5 0 0 1 1.5 1.5V21a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 1.5 21v-5.25a1.5 1.5 0 0 1 1.5-1.5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={icon} fill="none" strokeWidth={1.5} aria-hidden {...props}>
      <path
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Padded viewBox: art runs 0..24; edge-locked paths otherwise clip vs Google’s inset paths.
export function FacebookIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="-0.5 -0.5 25 25"
      className={cn('h-5 w-5 shrink-0 overflow-visible', className)}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      {...props}
    >
      <path
        d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24V15.55H7.08V12.07h3.05V9.42c0-3.02 1.79-4.7 4.54-4.7 1.32 0 2.7.24 2.7.24v2.97H15.1c-1.49 0-1.95.93-1.95 1.88v2.25h3.32l-.53 3.48H13.1V24C18.9 23.1 24 18.1 24 12.07Z"
        fill="#1877F2"
      />
    </svg>
  )
}

export function GoogleIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('h-5 w-5 shrink-0', className)}
      aria-hidden
      {...props}
    >
      <path
        d="M22.56 12.25a11.9 11.9 0 0 0-.1-1.2H12v2.2h5.9a2.6 2.6 0 0 1-1.1 1.7v1.4h1.8c1-1 1.6-2.4 1.6-4.1Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.6 0 4.7-.8 6.2-2.1l-1.8-1.4C15.3 18.8 14 19.1 12 19.1c-2.5 0-4.5-1.4-5.2-3.1H4.5v1.3C5.3 20.1 8.2 22 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.8 12.1a5.5 5.5 0 0 0 0-3.5H4.3v1.1a6.6 6.6 0 0 0 0 5.1l2.3-1.1Z"
        fill="#FBBC05"
      />
      <path
        d="M12 4.2c1.2 0 2.1.2 2.6.6L16.1 2C14.2.7 12 0 12c-3.8 0-6.7 2-8.1 4.1l2.2 1.1a6.1 6.1 0 0 1 1.1-1.1Z"
        fill="#EA4335"
      />
    </svg>
  )
}

export function ChevronRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
      {...props}
    >
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
