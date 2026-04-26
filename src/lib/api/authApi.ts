import { env } from '@/config/env'
import { ApiError } from '@/lib/api/apiError'
import { extractAccessToken, getErrorMessageFromBody } from '@/lib/auth/parseApiResponse'
import { setStoredToken } from '@/lib/auth/authTokenStorage'

export type LoginRequestBody = {
  /** Email or phone — matches backend `login` field. */
  login: string
  password: string
}

export type LoginResult = { token: string; raw: unknown }

export async function loginWithPassword(body: LoginRequestBody): Promise<LoginResult> {
  const res = await fetch(`${env.apiBaseUrl}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ login: body.login, password: body.password }),
  })

  const raw: unknown = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = getErrorMessageFromBody(
      raw,
      res.status === 401 || res.status === 422
        ? 'Please check your credentials and try again.'
        : 'Could not sign you in. Try again in a moment.',
    )
    throw new ApiError(message, res.status, raw)
  }

  const token = extractAccessToken(raw)
  if (!token) {
    throw new ApiError('Signed in, but the server did not return a token.', res.status, raw)
  }

  setStoredToken(token)
  return { token, raw }
}

export type RegisterRequestBody = {
  username: string
  email: string
  phone: string
  password: string
  password_confirmation: string
  agree_terms: 0 | 1
}

export type RegisterResult = { token: string | null; raw: unknown }

export async function registerAccount(body: RegisterRequestBody): Promise<RegisterResult> {
  const res = await fetch(`${env.apiBaseUrl}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  })

  const raw: unknown = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = getErrorMessageFromBody(
      raw,
      res.status === 422
        ? 'Please check your details and try again.'
        : 'Could not complete registration. Try again in a moment.',
    )
    throw new ApiError(message, res.status, raw)
  }

  const token = extractAccessToken(raw)
  if (token) {
    setStoredToken(token)
  }
  return { token, raw }
}

export type ForgotPasswordBody = {
  identifier: string
}

export async function requestForgotPassword(body: ForgotPasswordBody) {
  const res = await fetch(`${env.apiBaseUrl}/api/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ identifier: body.identifier }),
  })

  const raw: unknown = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = getErrorMessageFromBody(
      raw,
      'Could not send the reset code. Please try again.',
    )
    throw new ApiError(message, res.status, raw)
  }

  return { raw }
}

export type VerifyOtpBody = {
  identifier: string
  otp: string
}

export type VerifyOtpResult = { token: string | null; raw: unknown }

export async function verifyPasswordOtp(body: VerifyOtpBody): Promise<VerifyOtpResult> {
  const res = await fetch(`${env.apiBaseUrl}/api/auth/verify-otp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      identifier: body.identifier,
      otp: body.otp,
    }),
  })

  const raw: unknown = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = getErrorMessageFromBody(
      raw,
      'Invalid or expired code. Please try again.',
    )
    throw new ApiError(message, res.status, raw)
  }

  const token = extractAccessToken(raw)
  if (token) {
    setStoredToken(token)
  }
  return { token, raw }
}

export type ResetPasswordBody = {
  identifier: string
  otp: string
  password: string
  password_confirmation: string
}

export type ResetPasswordResult = { token: string | null; raw: unknown }

export async function resetPasswordWithOtp(
  body: ResetPasswordBody,
): Promise<ResetPasswordResult> {
  const res = await fetch(`${env.apiBaseUrl}/api/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      identifier: body.identifier,
      otp: body.otp,
      password: body.password,
      password_confirmation: body.password_confirmation,
    }),
  })

  const raw: unknown = await res.json().catch(() => ({}))

  if (!res.ok) {
    const message = getErrorMessageFromBody(
      raw,
      res.status === 422
        ? 'Please check your code and password fields.'
        : 'Could not reset password. Try again in a moment.',
    )
    throw new ApiError(message, res.status, raw)
  }

  const token = extractAccessToken(raw)
  if (token) {
    setStoredToken(token)
  }
  return { token, raw }
}
