'use client'

import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

interface LoginScreenProps {
  onEmailSignIn?: () => void
  onBack?: () => void
}

export function LoginScreen({ onEmailSignIn, onBack }: LoginScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#f6f6f8] via-white to-[#2BBCEE]/10 px-4 py-6">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute top-6 left-6 p-2 hover:bg-[#E5E7EB] rounded-lg transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-[#212121]" />
        </button>
      )}

      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-12 flex flex-col items-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo.png-2PmDMLc6o2SV99qZ8mF5rL3O7f4gyD.png"
            alt="Fast Insure Logo"
            width={280}
            height={140}
            className="h-auto w-64"
            priority
          />
        </div>

        {/* Heading and Subtitle */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#212121] text-center mb-2 leading-tight">
          Complete Your <span className="text-[#2BBCEE]">Registration</span>
        </h1>
        <p className="text-base text-[#6D6D6D] text-center mb-8">
          Sign in to your Fast Insure account to continue.
        </p>

        {/* Social Sign-In Buttons */}
        <div className="w-full space-y-3 mb-6">
          <button className="w-full h-12 flex items-center justify-center gap-3 rounded-lg border border-[#E5E7EB] bg-white text-[#212121] text-base font-medium hover:bg-[#f6f6f8] transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Sign in with Facebook
          </button>

          <button className="w-full h-12 flex items-center justify-center gap-3 rounded-lg border border-[#E5E7EB] bg-white text-[#212121] text-base font-medium hover:bg-[#f6f6f8] transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <image
                href="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png"
                height="20"
                width="20"
              />
            </svg>
            <span>Sign in with Google</span>
          </button>

          <button
            onClick={onEmailSignIn}
            className="w-full h-12 flex items-center justify-center gap-3 rounded-lg bg-[#2BBCEE] text-white text-base font-medium hover:bg-[#2BBCEE]/90 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Sign in with Email
          </button>
        </div>

        {/* Links */}
        <a href="#" className="text-[#2BBCEE] text-sm font-medium underline mb-4 hover:opacity-80 transition-opacity">
          Forgot Password?
        </a>

        <p className="text-[#6D6D6D] text-sm text-center">
          Don't have an account?{' '}
          <a href="#" className="text-[#2BBCEE] font-medium underline hover:opacity-80 transition-opacity">
            Create Account
          </a>
        </p>
      </div>
    </div>
  )
}
