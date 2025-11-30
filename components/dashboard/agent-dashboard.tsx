"use client"

import { Bell, ArrowLeft, Share2, Copy, Clock, User } from "lucide-react"

interface AgentDashboardProps {
  onMenuClick: () => void
  onBack: () => void
}

export function AgentDashboard({ onMenuClick, onBack }: AgentDashboardProps) {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="font-bold text-[#212121] dark:text-white">Fast Insure</span>
        <button className="p-2 relative">
          <Bell className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 space-y-5">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-[#212121] dark:text-white">My Agent Dashboard</h1>
          <p className="text-[#6D6D6D]">Welcome, Jessica!</p>
        </div>

        {/* Referral Link Card */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <pattern id="waves" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M0 10 Q5 0, 10 10 T 20 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#waves)" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="font-semibold mb-1">Your Referral Link</h3>
            <p className="text-white/70 text-sm mb-4">fastinsure.ph/refer/YourID</p>
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#31b5ef] hover:bg-[#25c2ed] transition-colors font-semibold">
                <Share2 className="w-5 h-5" />
                Share Link
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3aaaf1] hover:bg-[#41a1f3] transition-colors font-semibold">
                <Copy className="w-5 h-5" />
                Copy Link
              </button>
            </div>
          </div>
        </div>

        {/* Earnings Summary */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-semibold mb-4">Your Earnings Summary</h3>
            <div className="flex justify-between mb-4">
              <div>
                <p className="text-sm text-white/70">Total Earnings:</p>
                <p className="text-3xl font-bold">₱12,500</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-white/70">Pending Earnings:</p>
                <p className="text-xl font-bold text-white/90">₱1,250</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
              <Clock className="w-5 h-5" />
              View Transaction History
            </button>
          </div>
        </div>

        {/* Agent Network */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-[#E5E7EB] dark:border-slate-700">
          <h3 className="font-semibold text-[#212121] dark:text-white mb-4">My Agent Network</h3>
          <div className="space-y-4">
            {/* Tier 1 */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-orange-500" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-[#31b5ef]" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#212121] dark:text-white">Tier 1 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱50 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121] dark:text-white">15</span>
            </div>

            {/* Tier 2 */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-500" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-[#31b5ef]" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#212121] dark:text-white">Tier 2 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱25 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121] dark:text-white">42</span>
            </div>

            {/* Tier 3 */}
            <div className="flex items-center gap-4">
              <div>
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-amber-700" />
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#212121] dark:text-white">Tier 3 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱10 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121] dark:text-white">89</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
