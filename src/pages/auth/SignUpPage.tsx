import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { EnvelopeIcon, LockIcon, PhoneIcon, UserIcon } from '@/components/ui/FormIcons'
import { TextField } from '@/components/ui/TextField'
import { Button } from '@/components/ui/Button'
import { paths } from '@/constants/paths'
import { registerAccount } from '@/lib/api/authApi'
import { ApiError } from '@/lib/api/apiError'
import { toastApiError } from '@/lib/api/toastApiError'
import { signUpFormSchema } from '@/lib/validation/authSchemas'
import { toastFirstZodIssue } from '@/lib/validation/toastZodError'

export function SignUpPage() {
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const username = String(fd.get('username') ?? '').trim()
    const email = String(fd.get('email') ?? '').trim()
    const phone = String(fd.get('phone') ?? '').trim()
    const password = String(fd.get('password') ?? '')
    const password_confirmation = String(fd.get('password_confirmation') ?? '')

    const parsed = signUpFormSchema.safeParse({
      username,
      email,
      phone,
      password,
      password_confirmation,
      agree,
    })
    if (!parsed.success) {
      toastFirstZodIssue(parsed.error)
      return
    }

    const d = parsed.data
    setBusy(true)
    try {
      await registerAccount({
        username: d.username,
        email: d.email,
        phone: d.phone,
        password: d.password,
        password_confirmation: d.password_confirmation,
        agree_terms: 1,
      })
      toast.success('Account created successfully.')
      navigate(paths.home, { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        toastApiError(err, 'Could not create account')
      } else {
        toast.error('Something went wrong. Check your network and try again.')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="bg-grocery-50/40 flex w-full">
      <aside
        className="relative min-h-56 w-full overflow-hidden bg-[#2a7cb0] md:min-h-full md:w-[50%] md:max-w-md"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: 'rgba(0,0,0,0.1)',
            backgroundImage: "url('/patterns/veg-line-tile.svg')",
            backgroundSize: '120px 120px',
            backgroundRepeat: 'repeat',
          }}
        />
        <div className="from-grocery-900/5 absolute inset-0 bg-gradient-to-b to-black/0" />
        <div className="relative z-10 flex h-full min-h-56 items-center justify-center p-8 md:min-h-0" />
      </aside>
      <main className="flex w-full flex-1 flex-col gap-4 px-6 py-6">
        <div className="text-grocery-900 mt-10 text-center">
          <h1 className="mb-3 text-xl font-semibold">Create your Account</h1>
          <p className="text-grocery-500 mb-30 mt-1 text-sm">Just a few things to get started</p>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <TextField
            name="username"
            autoComplete="username"
            required
            label="Username"
            startAdornment={<UserIcon />}
          />
          <TextField
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            label="Email"
            startAdornment={<EnvelopeIcon />}
          />
          <TextField
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            label="Phone number"
            startAdornment={<PhoneIcon />}
          />
          <TextField
            name="password"
            type="password"
            autoComplete="new-password"
            required
            label="Password"
            startAdornment={<LockIcon />}
          />
          <TextField
            name="password_confirmation"
            type="password"
            autoComplete="new-password"
            required
            label="Confirm password"
            startAdornment={<LockIcon />}
          />
          <label className="text-grocery-600 flex cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="text-grocery-900 mt-0.5 h-4 w-4 rounded border-grocery-300"
              required
            />
            I agree to the terms and conditions
          </label>
          <Button type="submit" disabled={!agree} loading={busy}>
            Sign up
          </Button>
          <p className="text-grocery-500 pb-10 text-center text-sm">
            Already have an account?{' '}
            <Link className="text-grocery-900 font-medium underline" to={paths.login}>
              Login
            </Link>
          </p>
        </form>
      </main>
    </div>
  )
}
