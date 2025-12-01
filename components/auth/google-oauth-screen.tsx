"use client"

import { X } from "lucide-react"

interface GoogleOAuthScreenProps {
  onCancel: () => void
  onSelectAccount: (email: string) => void
  onUseAnotherAccount: () => void
  appName?: string
}

export function GoogleOAuthScreen({
  onCancel,
  onSelectAccount,
  onUseAnotherAccount,
  appName = "Fast Insure",
}: GoogleOAuthScreenProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Browser Header Bar */}
        <div className="bg-[#f1f3f4] px-4 py-3 flex items-center justify-between border-b border-[#dadce0]">
          <button
            onClick={onCancel}
            className="text-[#1a73e8] font-medium text-base hover:opacity-70 transition-opacity"
          >
            Cancel
          </button>
          <div className="flex items-center gap-1.5 text-sm text-[#5f6368]">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
            <span>accounts.google.com</span>
          </div>
          <button onClick={onCancel} className="p-1 hover:bg-[#dadce0] rounded-full transition-colors">
            <X className="w-5 h-5 text-[#5f6368]" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {/* Google Logo */}
          <div className="flex justify-center mb-6">
            <svg className="w-20 h-20" viewBox="0 0 48 48">
              <path
                fill="#4285F4"
                d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"
              />
              <path
                fill="#34A853"
                d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"
              />
              <path
                fill="#FBBC05"
                d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"
              />
              <path
                fill="#EA4335"
                d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-normal text-[#202124] text-center mb-2">Choose an account</h1>
          <p className="text-sm text-[#5f6368] text-center mb-6">
            to continue to <span className="text-[#1a73e8]">{appName}</span>
          </p>

          {/* Account List */}
          <div className="border-t border-b border-[#dadce0] divide-y divide-[#dadce0]">
            {/* Existing Account */}
            <button
              onClick={() => onSelectAccount("jsmith.mobbin1@gmail.com")}
              className="w-full flex items-center gap-4 px-3 py-4 hover:bg-[#f8f9fa] transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-medium text-lg">
                J
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#202124] text-sm">John Smith</p>
                <p className="text-sm text-[#5f6368] truncate">jsmith.mobbin1@gmail.com</p>
              </div>
              <span className="text-xs text-[#5f6368]">Signed out</span>
            </button>

            {/* Use Another Account */}
            <button
              onClick={onUseAnotherAccount}
              className="w-full flex items-center gap-4 px-3 py-4 hover:bg-[#f8f9fa] transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <span className="font-medium text-[#202124] text-sm">Use another account</span>
            </button>
          </div>

          {/* Privacy Notice */}
          <p className="text-xs text-[#5f6368] mt-6 leading-relaxed">
            To continue, Google will share your name, email address, language preference, and profile picture with{" "}
            {appName}. Before using this app, you can review {appName}'s{" "}
            <button className="text-[#1a73e8] hover:opacity-70 transition-opacity">privacy policy</button> and{" "}
            <button className="text-[#1a73e8] hover:opacity-70 transition-opacity">terms of service</button>.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#dadce0] flex items-center justify-between">
          <select className="text-sm text-[#5f6368] bg-transparent border-none cursor-pointer">
            <option>English (United States)</option>
          </select>
          <div className="flex gap-6">
            <button className="text-xs text-[#5f6368] hover:text-[#202124] transition-colors">Help</button>
            <button className="text-xs text-[#5f6368] hover:text-[#202124] transition-colors">Privacy</button>
            <button className="text-xs text-[#5f6368] hover:text-[#202124] transition-colors">Terms</button>
          </div>
        </div>
      </div>
    </div>
  )
}
