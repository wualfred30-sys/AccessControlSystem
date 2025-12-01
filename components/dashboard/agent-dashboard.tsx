"use client"

import { Bell, ArrowLeft, Share2, Copy, Clock } from "lucide-react"

interface AgentDashboardProps {
  onBack: () => void
  userName?: string
}

export function AgentDashboard({ onBack, userName = "User" }: AgentDashboardProps) {
  const handleCopyLink = () => {
    navigator.clipboard.writeText("fastinsure.ph/refer/YourID")
  }

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: "Fast Insure Referral",
        text: "Join Fast Insure using my referral link!",
        url: "https://fastinsure.ph/refer/YourID",
      })
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#f8f9fa] w-full max-w-md mx-auto overflow-hidden">
      {/* Header - matching reference: back arrow, centered title, bell */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121]" />
        </button>
        <span className="font-semibold text-[#212121] text-base">Fast Insure</span>
        <button className="p-2 -mr-2">
          <Bell className="w-6 h-6 text-[#212121]" />
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 space-y-4">
        {/* Title Section */}
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-[#212121]">My Agent Dashboard</h1>
          <p className="text-[#6D6D6D] text-base">Welcome, {userName}!</p>
        </div>

        {/* Your Referral Link Card - Dark navy gradient */}
        <div className="bg-gradient-to-br from-[#1a3a5c] via-[#1e4266] to-[#0d2137] rounded-2xl p-5 relative overflow-hidden">
          {/* Subtle wave pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
              <path d="M0,100 Q100,50 200,100 T400,100 L400,200 L0,200 Z" fill="rgba(49,181,239,0.3)" />
              <path d="M0,120 Q100,80 200,120 T400,120 L400,200 L0,200 Z" fill="rgba(49,181,239,0.2)" />
            </svg>
          </div>

          <div className="relative z-10">
            <h3 className="font-semibold text-white text-base mb-1">Your Referral Link</h3>
            <p className="text-white/50 text-sm mb-4">fastinsure.ph/refer/YourID</p>

            {/* Two buttons side by side */}
            <div className="flex gap-3">
              <button
                onClick={handleShareLink}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#31b5ef] hover:bg-[#25c2ed] transition-colors font-semibold text-sm text-white"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Link</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#31b5ef] hover:bg-[#25c2ed] transition-colors font-semibold text-sm text-white"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* Your Earnings Summary Card - Dark navy gradient */}
        <div className="bg-gradient-to-br from-[#1a3a5c] via-[#1e4266] to-[#0d2137] rounded-2xl p-5 relative overflow-hidden">
          {/* Subtle wave pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
              <path d="M0,100 Q100,50 200,100 T400,100 L400,200 L0,200 Z" fill="rgba(49,181,239,0.3)" />
            </svg>
          </div>

          <div className="relative z-10">
            <h3 className="font-semibold text-white text-base mb-4">Your Earnings Summary</h3>

            {/* Earnings row */}
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-white/50 text-sm mb-1">Total Earnings:</p>
                <p className="text-3xl font-bold text-white">₱12,500</p>
              </div>
              <div className="text-right">
                <p className="text-white/50 text-sm mb-1">Pending Earnings:</p>
                <p className="text-xl font-semibold text-white">₱1,250</p>
              </div>
            </div>

            {/* Transaction history button - ghost style */}
            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors text-white/80 text-sm font-medium">
              <Clock className="w-4 h-4" />
              <span>View Transaction History</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
          <h3 className="font-semibold text-[#212121] text-base mb-4">My Agent Network</h3>

          {/* Agent Tiers - with colored node icons and vertical connector line */}
          <div className="relative">
            {/* Vertical connector line - blue */}
            <div className="absolute left-[18px] top-6 bottom-6 w-0.5 bg-[#31b5ef]" />

            {/* Tier 1 - Orange icon */}
            <div className="flex items-center gap-4 py-3 relative">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center z-10 shadow-md">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#212121] text-[15px]">Tier 1 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱50 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121]">15</span>
            </div>

            {/* Tier 2 - Blue icon */}
            <div className="flex items-center gap-4 py-3 relative">
              <div className="w-10 h-10 rounded-full bg-[#31b5ef] flex items-center justify-center z-10 shadow-md">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#212121] text-[15px]">Tier 2 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱25 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121]">42</span>
            </div>

            {/* Tier 3 - Brown/Amber icon */}
            <div className="flex items-center gap-4 py-3 relative">
              <div className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center z-10 shadow-md">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#212121] text-[15px]">Tier 3 Agents</p>
                <p className="text-sm text-[#6D6D6D]">₱10 / sale</p>
              </div>
              <span className="text-2xl font-bold text-[#212121]">89</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
