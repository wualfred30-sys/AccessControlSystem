"use client"

import type React from "react"

import { RefreshCw } from "lucide-react"
import { useState } from "react"

interface FacebookOAuthScreenProps {
  onCancel: () => void
  onLogin: (email: string, password: string) => void
  appName?: string
}

export function FacebookOAuthScreen({ onCancel, onLogin, appName = "Fast Insure" }: FacebookOAuthScreenProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email, password)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Browser Header Bar */}
        <div className="bg-[#f1f3f4] px-4 py-3 flex items-center justify-between border-b border-[#dadce0]">
          <button
            onClick={onCancel}
            className="text-[#1877F2] font-medium text-base hover:opacity-70 transition-opacity"
          >
            Cancel
          </button>
          <div className="flex items-center gap-1.5 text-sm text-[#5f6368]">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
            <span>facebook.com</span>
          </div>
          <button className="p-1 hover:bg-[#dadce0] rounded-full transition-colors">
            <RefreshCw className="w-5 h-5 text-[#5f6368]" />
          </button>
        </div>

        {/* Facebook Header */}
        <div className="bg-[#4267B2] py-3 px-4">
          <svg className="h-6" viewBox="0 0 200 40" fill="white">
            <text x="0" y="30" fontSize="28" fontWeight="300" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif">
              facebook
            </text>
          </svg>
        </div>

        {/* Content */}
        <div className="px-6 py-6 bg-[#f0f2f5]">
          {/* App Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#41a1f3] to-[#1fcaeb] flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">FI</span>
            </div>
          </div>

          <p className="text-center text-[#1c1e21] text-base mb-6">
            Log into your Facebook account to connect to {appName}
          </p>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-0">
            <div className="bg-white border border-[#dddfe2] rounded-t-md overflow-hidden">
              <input
                type="text"
                placeholder="Mobile number or email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 text-base text-[#1c1e21] placeholder-[#8a8d91] outline-none"
              />
            </div>
            <div className="bg-white border border-t-0 border-[#dddfe2] rounded-b-md overflow-hidden">
              <input
                type="password"
                placeholder="Facebook Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 text-base text-[#1c1e21] placeholder-[#8a8d91] outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 py-3.5 rounded-md bg-[#1877F2] text-white font-semibold text-lg hover:bg-[#166fe5] transition-colors"
            >
              Log In
            </button>
          </form>

          {/* Links */}
          <div className="mt-4 space-y-3 text-center">
            <button className="text-[#1877F2] text-sm font-medium hover:opacity-70 transition-opacity">
              Forgot Password?
            </button>
            <div className="text-[#1c1e21] text-sm font-semibold">Create Account</div>
            <button onClick={onCancel} className="text-[#65676b] text-sm hover:opacity-70 transition-opacity">
              Not now
            </button>
            <button className="text-[#1877F2] text-sm hover:opacity-70 transition-opacity block mx-auto">
              Help Center
            </button>
          </div>
        </div>

        {/* Language Footer */}
        <div className="bg-[#f0f2f5] px-6 py-4 border-t border-[#dadde1]">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-[#8a8d91]">
            <span className="text-[#65676b] font-medium">English (US)</span>
            <span>Español</span>
            <span>Français (France)</span>
            <span>中文(简体)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
