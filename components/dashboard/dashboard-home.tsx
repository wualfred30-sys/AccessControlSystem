"use client"

import { Bell, Menu, User, Shield, Users } from "lucide-react"
import Image from "next/image"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
}

const packages: Package[] = [
  {
    id: "basic",
    name: "Basic",
    price: 500,
    features: ["Accidental Death", "Medical Reimbursement"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 1000,
    features: ["Accidental Death", "Medical Reimbursement", "Hospital Income"],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 2000,
    features: ["Highest coverage limits", "Family Assistance benefit"],
  },
]

interface DashboardHomeProps {
  onMenuClick: () => void
  onPackageSelect: (pkg: Package) => void
  onInsureNow: () => void
  userName: string
}

export function DashboardHome({ onMenuClick, onPackageSelect, onInsureNow, userName }: DashboardHomeProps) {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onMenuClick} className="p-2 lg:hidden">
          <Menu className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <div className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="Fast Insure" width={100} height={32} className="object-contain" />
        </div>
        <button className="p-2 relative">
          <Bell className="w-6 h-6 text-[#212121] dark:text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 space-y-6">
        {/* User Greeting */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#E5E7EB] dark:bg-slate-700 flex items-center justify-center">
            <User className="w-6 h-6 text-[#6D6D6D]" />
          </div>
          <h1 className="text-2xl font-bold text-[#212121] dark:text-white">Hello, {userName || "User"}!</h1>
        </div>

        {/* Insure Now Button */}
        <button
          onClick={onInsureNow}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold text-lg shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl hover:shadow-[#31b5ef]/40 transition-all active:scale-[0.98]"
        >
          INSURE NOW!
        </button>

        {/* Active Policies */}
        <div>
          <h2 className="text-lg font-semibold text-[#212121] dark:text-white mb-3">My Active Policies</h2>
          <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-white/70">Premium Plan</p>
                  <p className="text-xl font-bold">PA-12345678</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#31b5ef]/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#31b5ef]" />
                </div>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-white/70">Coverage</p>
                  <p className="text-lg font-bold">₱2,500,000</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/70">Expires</p>
                  <p className="text-lg font-bold">12 Dec 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Available Packages */}
        <div>
          <h2 className="text-lg font-semibold text-[#212121] dark:text-white mb-3">Available Packages</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex-shrink-0 w-[200px] bg-white dark:bg-slate-800 rounded-2xl p-4 border-2 ${
                  pkg.popular ? "border-[#31b5ef]" : "border-[#E5E7EB] dark:border-slate-700"
                } relative`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-4 bg-[#31b5ef] text-white text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </span>
                )}
                <div className="w-10 h-10 rounded-xl bg-[#31b5ef]/10 flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-[#31b5ef]" />
                </div>
                <h3 className="font-bold text-[#212121] dark:text-white">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 my-2">
                  <span className="text-2xl font-bold text-[#212121] dark:text-white">
                    ₱{pkg.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-[#6D6D6D]">/year</span>
                </div>
                <ul className="space-y-2 mb-4">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-[#6D6D6D]">
                      <svg className="w-4 h-4 text-[#31b5ef]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onPackageSelect(pkg)}
                  className="w-full py-2 rounded-lg border-2 border-[#31b5ef] text-[#31b5ef] font-semibold hover:bg-[#31b5ef] hover:text-white transition-colors"
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Refer & Earn */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-1">Refer & Earn</h3>
              <p className="text-sm text-white/70 mb-3">Invite friends to Fast Insure and get rewards!</p>
              <button className="px-4 py-2 rounded-lg bg-[#31b5ef] text-white font-semibold text-sm hover:bg-[#25c2ed] transition-colors">
                Start Earning
              </button>
            </div>
            <div className="w-16 h-16 opacity-20">
              <Users className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
