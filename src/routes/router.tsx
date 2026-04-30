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
import { CartPage } from '@/pages/cart/CartPage'
import { CheckoutPage } from '@/pages/checkout/CheckoutPage'
import { OrderCompletePage } from '@/pages/checkout/OrderCompletePage'
import { ProfileLayout } from '@/pages/profile/ProfileLayout'
import { OrderHistoryPage } from '@/pages/profile/OrderHistoryPage'
import { ProfilePlaceholder } from '@/pages/profile/ProfilePlaceholder'
import { OrderPage } from '@/pages/order/OrderPage'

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
    { path: paths.cart, element: <CartPage /> },
    { path: paths.checkout, element: <CheckoutPage /> },
    { path: paths.orderComplete, element: <OrderCompletePage /> },
    { path: paths.order, element: <OrderPage /> },
    {
      path: paths.profile,
      element: <ProfileLayout />,
      children: [
        { index: true, element: <Navigate to="orders" replace /> },
        {
          path: 'dashboard',
          element: (
            <ProfilePlaceholder
              title="Dashboard"
              description="See recent activity, recommendations, and quick actions for your Grocery+ account."
            />
          ),
        },
        {
          path: 'personal',
          element: (
            <ProfilePlaceholder
              title="Personal info"
              description="Update your name, email, and phone number."
            />
          ),
        },
        {
          path: 'payment',
          element: (
            <ProfilePlaceholder
              title="Payment & Wallet"
              description="Manage saved cards, wallet balance, and billing preferences."
            />
          ),
        },
        { path: 'orders', element: <OrderHistoryPage /> },
        {
          path: 'lists',
          element: (
            <ProfilePlaceholder
              title="Smart lists"
              description="Create and manage shopping lists for faster checkout."
            />
          ),
        },
        {
          path: 'addresses',
          element: (
            <ProfilePlaceholder
              title="Addresses"
              description="Save home, work, and other delivery addresses."
            />
          ),
        },
        {
          path: 'security',
          element: (
            <ProfilePlaceholder
              title="Security & login"
              description="Password, two-factor authentication, and active sessions."
            />
          ),
        },
        {
          path: 'loyalty',
          element: (
            <ProfilePlaceholder
              title="Loyalty & rewards"
              description="Track points, tiers, and member-only offers."
            />
          ),
        },
        {
          path: 'help',
          element: (
            <ProfilePlaceholder
              title="Help & support"
              description="FAQs, contact options, and order help."
            />
          ),
        },
        {
          path: 'settings',
          element: (
            <ProfilePlaceholder
              title="Settings"
              description="Notifications, language, and app preferences."
            />
          ),
        },
      ],
    },
    { path: '*', element: <Navigate to={paths.splash} replace /> },
  ],
  { basename: import.meta.env.BASE_URL },
)
