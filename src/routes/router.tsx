import { createBrowserRouter, Navigate } from 'react-router-dom'
import { paths } from '@/constants/paths'
import { OnboardingPage } from '@/pages/onboarding/OnboardingPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { SignUpPage } from '@/pages/auth/SignUpPage'
import { SplashPage } from '@/pages/splash/SplashPage'
import { HomePage } from '@/pages/home/HomePage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { VerifyOtpPage } from '@/pages/auth/VerifyOtpPage'
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage'
import { CategoriesPage } from '@/pages/category/CategoriesPage'

export const appRouter = createBrowserRouter(
  [
    { path: paths.splash, element: <SplashPage /> },
    { path: paths.onboarding, element: <OnboardingPage /> },
    { path: paths.login, element: <LoginPage /> },
    { path: paths.signUp, element: <SignUpPage /> },
    { path: paths.forgotPassword, element: <ForgotPasswordPage /> },
    { path: paths.verifyOtp, element: <VerifyOtpPage /> },
    { path: paths.resetPassword, element: <ResetPasswordPage /> },
    { path: paths.home, element: <HomePage /> },
    { path: paths.categories, element: <CategoriesPage /> },
    { path: '*', element: <Navigate to={paths.splash} replace /> },
  ],
  { basename: import.meta.env.BASE_URL },
)
