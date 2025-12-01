"use client"

import Image from "next/image"
import { useState } from "react"
import { GoogleOAuthScreen } from "./auth/google-oauth-screen"
import { FacebookOAuthScreen } from "./auth/facebook-oauth-screen"

interface LoginScreenProps {
  onFacebookSignIn?: () => void
  onGoogleSignIn?: () => void
  onEmailSignIn?: () => void
}

export function LoginScreen({ onFacebookSignIn, onGoogleSignIn, onEmailSignIn }: LoginScreenProps) {
  const [showGoogleOAuth, setShowGoogleOAuth] = useState(false)
  const [showFacebookOAuth, setShowFacebookOAuth] = useState(false)

  const handleGoogleClick = () => {
    setShowGoogleOAuth(true)
  }

  const handleFacebookClick = () => {
    setShowFacebookOAuth(true)
  }

  const handleGoogleSelect = (email: string) => {
    setShowGoogleOAuth(false)
    onGoogleSignIn?.()
  }

  const handleFacebookLogin = (email: string, password: string) => {
    setShowFacebookOAuth(false)
    onFacebookSignIn?.()
  }

  return (
    <>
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

          <div className="w-full space-y-3 mb-6">
            {/* Facebook Button */}
            <button
              onClick={handleFacebookClick}
              className="w-full h-14 flex items-center px-4 rounded-xl bg-white border border-[#dadce0] text-[#3c4043] text-base font-medium hover:bg-[#f8f9fa] hover:border-[#d2d2d2] transition-all shadow-sm"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#1877F2"
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
              </div>
              <span className="flex-1 text-center pr-10">Continue with Facebook</span>
            </button>

            {/* Google Button */}
            <button
              onClick={handleGoogleClick}
              className="w-full h-14 flex items-center px-4 rounded-xl bg-white border border-[#dadce0] text-[#3c4043] text-base font-medium hover:bg-[#f8f9fa] hover:border-[#d2d2d2] transition-all shadow-sm"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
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
              </div>
              <span className="flex-1 text-center pr-10">Continue with Google</span>
            </button>

            {/* Email Button */}
            <button
              onClick={onEmailSignIn}
              className="w-full h-14 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white text-base font-semibold shadow-lg shadow-[#31b5ef]/25 hover:shadow-xl hover:shadow-[#31b5ef]/35 transition-all active:scale-[0.98]"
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

          <p className="text-[#6D6D6D] text-sm text-center max-w-xs leading-relaxed">
            By continuing, you agree to our{" "}
            <button className="text-[#31b5ef] font-medium hover:opacity-70 transition-opacity">Terms of Service</button>{" "}
            and{" "}
            <button className="text-[#31b5ef] font-medium hover:opacity-70 transition-opacity">Privacy Policy</button>
          </p>

          <p className="text-[#6D6D6D] text-sm text-center mt-8">
            Already have an account?{" "}
            <button className="text-[#31b5ef] font-semibold hover:opacity-70 transition-opacity">Log In</button>
          </p>
        </div>
      </div>

      {/* OAuth Modals - these are the newest 3rd party screens */}
      {showGoogleOAuth && (
        <GoogleOAuthScreen
          onCancel={() => setShowGoogleOAuth(false)}
          onSelectAccount={handleGoogleSelect}
          onUseAnotherAccount={() => {
            setShowGoogleOAuth(false)
            onGoogleSignIn?.()
          }}
        />
      )}

      {showFacebookOAuth && (
        <FacebookOAuthScreen onCancel={() => setShowFacebookOAuth(false)} onLogin={handleFacebookLogin} />
      )}
    </>
  )
}
