"use client"

import type React from "react"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"

type AuthProvider = "facebook" | "google" | "email"

interface SocialAuthFormProps {
  provider: AuthProvider
  onSubmit: (data: { email?: string; phone?: string; password?: string }) => void
  onBack: () => void
}

export function SocialAuthForm({ provider, onSubmit, onBack }: SocialAuthFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Basic validation - just needs some characters
    if (provider === "email" && formData.email.length >= 1 && formData.password.length >= 1) {
      onSubmit({ email: formData.email, password: formData.password })
    } else if (provider === "facebook" && formData.email.length >= 1 && formData.password.length >= 1) {
      onSubmit({ email: formData.email, password: formData.password })
    } else if (provider === "google" && formData.email.length >= 1) {
      onSubmit({ email: formData.email })
    }
  }

  const getProviderConfig = () => {
    switch (provider) {
      case "facebook":
        return {
          title: "Continue with Facebook",
          subtitle: "Enter your Facebook credentials",
          color: "#1877F2",
          icon: (
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          ),
          showPassword: true,
        }
      case "google":
        return {
          title: "Continue with Google",
          subtitle: "Enter your Google email to continue",
          color: "#4285F4",
          icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24">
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
          ),
          showPassword: false,
        }
      case "email":
      default:
        return {
          title: "Continue with Email",
          subtitle: "Create your account with email",
          color: "#32b3ef",
          icon: (
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          ),
          showPassword: true,
        }
    }
  }

  const config = getProviderConfig()

  const isFormValid = () => {
    if (provider === "google") {
      return formData.email.length >= 1
    }
    return formData.email.length >= 1 && formData.password.length >= 1
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#f6f6f8] via-white to-[#32b3ef]/10 px-4 py-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 hover:bg-[#E5E7EB] rounded-lg transition-colors" aria-label="Go back">
          <ArrowLeft className="w-6 h-6 text-[#212121]" />
        </button>
      </div>

      <div className="w-full max-w-md mx-auto flex flex-col items-center flex-1">
        {/* Logo */}
        <div className="mb-6">
          <Image
            src="/images/logo.png"
            alt="Fast Insure Logo"
            width={200}
            height={100}
            className="h-auto w-48"
            priority
          />
        </div>

        {/* Provider Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
          style={{ backgroundColor: config.color }}
        >
          {config.icon}
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-[#212121] text-center mb-2">{config.title}</h1>
        <p className="text-base text-[#6D6D6D] text-center mb-8">{config.subtitle}</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#212121] mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 transition-all"
            />
          </div>

          {config.showPassword && (
            <div>
              <label className="block text-sm font-medium text-[#212121] mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 transition-all"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={!isFormValid()}
            className="w-full h-12 mt-6 flex items-center justify-center rounded-lg bg-[#32b3ef] text-white text-base font-bold hover:bg-[#2ca3db] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}
