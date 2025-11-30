"use client"

import Image from "next/image"

interface LoginScreenProps {
  onFacebookSignIn?: () => void
  onGoogleSignIn?: () => void
  onEmailSignIn?: () => void
}

export function LoginScreen({ onFacebookSignIn, onGoogleSignIn, onEmailSignIn }: LoginScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#f6f6f8] via-white to-[#31b5ef]/10 px-4 py-6">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <Image
            src="/images/logo.png"
            alt="Fast Insure Logo"
            width={280}
            height={140}
            className="h-auto w-64"
            priority
          />
        </div>

        {/* Heading and Subtitle */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#212121] text-center mb-2 leading-tight">
          Get Started with <span className="text-[#31b5ef]">Fast Insure</span>
        </h1>
        <p className="text-base text-[#6D6D6D] text-center mb-8">Choose how you'd like to register</p>

        {/* Social Sign-In Buttons */}
        <div className="w-full space-y-3 mb-6">
          <button
            onClick={onFacebookSignIn}
            className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-[#E5E7EB] bg-white text-[#212121] text-base font-medium hover:bg-[#f6f6f8] transition-colors shadow-sm"
          >
            <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Continue with Facebook
          </button>

          <button
            onClick={onGoogleSignIn}
            className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-[#E5E7EB] bg-white text-[#212121] text-base font-medium hover:bg-[#f6f6f8] transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            onClick={onEmailSignIn}
            className="w-full h-12 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white text-base font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl hover:shadow-[#31b5ef]/40 transition-all active:scale-[0.98]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Continue with Email
          </button>
        </div>

        {/* Terms notice */}
        <p className="text-[#6D6D6D] text-xs text-center max-w-xs">
          By continuing, you agree to our{" "}
          <a href="#" className="text-[#31b5ef] underline hover:opacity-80">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-[#31b5ef] underline hover:opacity-80">
            Privacy Policy
          </a>
        </p>

        {/* Login link for returning users */}
        <p className="text-[#6D6D6D] text-sm text-center mt-8">
          Already have an account?{" "}
          <a href="#" className="text-[#31b5ef] font-medium underline hover:opacity-80 transition-opacity">
            Log In
          </a>
        </p>
      </div>
    </div>
  )
}
