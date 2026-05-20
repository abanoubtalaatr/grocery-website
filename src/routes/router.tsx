import { Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { paths } from "@/constants/paths";
import { OnboardingPage } from "@/pages/onboarding/OnboardingPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { SignUpPage } from "@/pages/auth/SignUpPage";
import { SplashPage } from "@/pages/splash/SplashPage";
import { HomePage } from "@/pages/home/HomePage";
import { ForgotPasswordPage } from "@/pages/auth/ForgotPasswordPage";
import { VerifyOtpPage } from "@/pages/auth/VerifyOtpPage";
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage";
import { CategoriesPage } from "@/pages/category/CategoriesPage";
import { CartPage } from "@/pages/cart/CartPage";
import { CheckoutPage } from "@/pages/checkout/CheckoutPage";
import { OrderCompletePage } from "@/pages/checkout/OrderCompletePage";
import { ProfileLayout } from "@/pages/profile/ProfileLayout";
import { OrderHistoryPage } from "@/pages/profile/OrderHistoryPage";
import { ProfilePlaceholder } from "@/pages/profile/ProfilePlaceholder";
import { OrderPage } from "@/pages/order/OrderPage";
import { HomeLayout } from "@/pages/home/HomeLayout";
import { AuthLayoutPage } from "@/layouts/AuthLayout";
import { RequireGuest } from "@/components/auth/RequireGuest";
import { DashboardPage } from "@/pages/profile/Dashboard";
import { AdressPage } from "@/pages/addresses/AdressPage";
import SmartListPage from "@/pages/smartList/smartListPage";

export const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        { index: true, element: <Navigate to={paths.home} replace /> },
        { path: paths.home, element: <HomePage /> },
        { path: paths.categories, element: <CategoriesPage /> },
        { path: paths.cart, element: <CartPage /> },
        { path: paths.checkout, element: <CheckoutPage /> },
        { path: paths.orderComplete, element: <OrderCompletePage /> },
        { path: paths.order, element: <OrderPage /> },
      ],
    },
    // Pathless layout: wraps auth screens without adding `/auth` to URLs (absolute child paths stay `/login`, …).
    {
      element: <AuthLayoutPage />,
      children: [
        {
          path: paths.login,
          element: (
            <RequireGuest>
              <LoginPage />
            </RequireGuest>
          ),
        },
        {
          path: paths.signUp,
          element: (
            <RequireGuest>
              <SignUpPage />
            </RequireGuest>
          ),
        },
        {
          path: paths.forgotPassword,
          element: (
            <RequireGuest>
              <ForgotPasswordPage />
            </RequireGuest>
          ),
        },
        {
          path: paths.verifyOtp,
          element: (
            <RequireGuest>
              <VerifyOtpPage />
            </RequireGuest>
          ),
        },
        {
          path: paths.resetPassword,
          element: (
            <RequireGuest>
              <ResetPasswordPage />
            </RequireGuest>
          ),
        },
      ],
    },
    { path: paths.splash, element: <SplashPage /> },
    { path: paths.onboarding, element: <OnboardingPage /> },
    {
      path: paths.profile,
      element: <ProfileLayout />,
      children: [
        { index: true, element: <Navigate to="orders" replace /> },
        {
          path: "dashboard",
          element: (
            <>
            <ProfilePlaceholder
              title="Dashboard"
              description="See recent activity, recommendations, and quick actions for your Grocery+ account."
            />
            <DashboardPage />
            </>
          ),
        },
        {
          path: "personal",
          element: (
            <ProfilePlaceholder
              title="Personal info"
              description="Update your name, email, and phone number."
            />
          ),
        },
        {
          path: "payment",
          element: (
            <ProfilePlaceholder
              title="Payment & Wallet"
              description="Manage saved cards, wallet balance, and billing preferences."
            />
          ),
        },
        { path: "orders", element: <OrderHistoryPage /> },
        {
          path: "lists",
          element: (
            <>
            <ProfilePlaceholder
              title="Smart lists"
                description="Create and manage shopping lists for faster checkout."
              />
              <SmartListPage />
            </>
          ),
        },
        {
          path: "addresses",
          element: (
            <>
            <ProfilePlaceholder
              title="Addresses"
              description="Save home, work, and other delivery addresses."
            />
            <Suspense fallback={<div>Loading...</div>}>
              <AdressPage />
            </Suspense>
            </>
          ),
        },
        {
          path: "security",
          element: (
            <ProfilePlaceholder
              title="Security & login"
              description="Password, two-factor authentication, and active sessions."
            />
          ),
        },
        {
          path: "loyalty",
          element: (
            <ProfilePlaceholder
              title="Loyalty & rewards"
              description="Track points, tiers, and member-only offers."
            />
          ),
        },
        {
          path: "help",
          element: (
            <ProfilePlaceholder
              title="Help & support"
              description="FAQs, contact options, and order help."
            />
          ),
        },
        {
          path: "settings",
          element: (
            <ProfilePlaceholder
              title="Settings"
              description="Notifications, language, and app preferences."
            />
          ),
        },
      ],
    },
    { path: "*", element: <Navigate to={paths.splash} replace /> },
  ],
  { basename: import.meta.env.BASE_URL },
);
