'use client'

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

interface EnterCodeManuallyProps {
  onSubmitCode?: (code: string) => void
  onBack?: () => void
}

export function EnterCodeManually({ onSubmitCode, onBack }: EnterCodeManuallyProps) {
  const [code, setCode] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.trim()) {
      onSubmitCode?.(code)
      setCode('')
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-t from-[#2BBCEE]/10 to-[#f6f6f8]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-[#E5E7EB] rounded-lg transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-[#212121]" />
        </button>
        <h2 className="text-lg font-semibold text-[#212121]">
          Enter Your Code
        </h2>
        <div className="w-10" />
      </header>

      {/* Logo Section */}
      <div className="flex justify-center pt-4 pb-8">
        <div className="flex items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2BBCEE]">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1m-16 0H1m15.364 1.636l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold text-[#212121]">FastInsure</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-[32px] font-bold text-[#212121] leading-tight mb-2">
              Enter Your Code Manually
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col">
              <label className="text-base font-medium text-[#212121] mb-2">
                Registration Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter Registration Code"
                className="w-full h-16 px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#212121] placeholder:text-[#6D6D6D] focus:outline-none focus:ring-2 focus:ring-[#2BBCEE] focus:ring-offset-0 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#2BBCEE] text-white font-semibold text-base hover:bg-[#2BBCEE]/90 transition-colors flex items-center justify-center gap-2 mt-8"
            >
              <span>Submit Code</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
