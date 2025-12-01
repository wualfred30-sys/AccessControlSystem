"use client"

import { Bell, Menu, User, Shield, Plus, Users } from "lucide-react"

interface Package {
  id: string
  name: string
  price: number
  features: { icon: "shield" | "plus" | "users"; text: string }[]
  popular?: boolean
  dark?: boolean
}

const packages: Package[] = [
  {
    id: "basic",
    name: "Basic",
    price: 500,
    features: [
      { icon: "shield", text: "Accidental Death & Disability" },
      { icon: "plus", text: "Medical Reimbursement" },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 1000,
    features: [
      { icon: "shield", text: "Higher limits on Basic coverage" },
      { icon: "plus", text: "Hospital Income benefit" },
    ],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 2000,
    features: [
      { icon: "shield", text: "Highest coverage limits" },
      { icon: "users", text: "Family Assistance benefit" },
    ],
    dark: true,
  },
]

interface DashboardHomeProps {
  onMenuClick: () => void
  onPackageSelect: (pkg: Package) => void
  onInsureNow: () => void
  userName: string
}

export function DashboardHome({ onMenuClick, onPackageSelect, onInsureNow, userName }: DashboardHomeProps) {
  const FeatureIcon = ({ type }: { type: "shield" | "plus" | "users" }) => {
    switch (type) {
      case "shield":
        return <Shield className="w-4 h-4 text-[#31b5ef] flex-shrink-0" />
      case "plus":
        return <Plus className="w-4 h-4 text-[#31b5ef] flex-shrink-0" />
      case "users":
        return <Users className="w-4 h-4 text-[#31b5ef] flex-shrink-0" />
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white w-full max-w-md mx-auto overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-white/80 backdrop-blur-sm border-b border-[#E5E7EB]">
        <button onClick={onMenuClick} className="p-2 -ml-2">
          <Menu className="w-6 h-6 text-[#212121]" />
        </button>
        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#41a1f3] to-[#1fcaeb] text-lg">
          Fast Insure
        </span>
        <button className="p-2 -mr-2 relative">
          <Bell className="w-6 h-6 text-[#212121]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 space-y-6">
        {/* User Greeting */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#E5E7EB] flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-[#6D6D6D]" />
          </div>
          <h1 className="text-xl font-bold text-[#212121]">Hello, {userName || "User"}!</h1>
        </div>

        <button
          onClick={onInsureNow}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold text-lg shadow-lg shadow-[#31b5ef]/25 hover:shadow-xl hover:shadow-[#31b5ef]/35 transition-all active:scale-[0.98]"
        >
          INSURE NOW!
        </button>

        {/* Active Policies */}
        <div>
          <h2 className="text-base font-semibold text-[#212121] mb-3">My Active Policies</h2>
          <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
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
                <div className="w-12 h-12 rounded-full bg-[#31b5ef]/30 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#31b5ef]" />
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm text-white/70">Coverage</p>
                  <p className="text-2xl font-bold">₱2,500,000</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/70">Expires</p>
                  <p className="text-base font-semibold">12 Dec 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#212121] mb-3">Available Packages</h2>

          <div className="space-y-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`w-full rounded-2xl p-5 relative ${
                  pkg.dark
                    ? "bg-gradient-to-br from-[#2d3748] to-[#1a202c] text-white"
                    : pkg.popular
                      ? "bg-white border-2 border-[#31b5ef]"
                      : "bg-white border border-[#E5E7EB]"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-[#31b5ef] to-[#1fcaeb] text-white text-xs font-bold px-3 py-1 rounded-md">
                    MOST POPULAR
                  </span>
                )}

                <h3 className={`text-lg font-bold mb-1 ${pkg.dark ? "text-[#31b5ef]" : "text-[#31b5ef]"}`}>
                  {pkg.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className={`text-3xl font-bold ${pkg.dark ? "text-white" : "text-[#212121]"}`}>
                    ₱{pkg.price.toLocaleString()}
                  </span>
                  <span className={`text-sm ${pkg.dark ? "text-white/60" : "text-[#6D6D6D]"}`}>/ year</span>
                </div>

                <ul className="space-y-3 mb-5">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      {pkg.dark ? (
                        <div className="text-[#31b5ef]">
                          <FeatureIcon type={feature.icon} />
                        </div>
                      ) : (
                        <FeatureIcon type={feature.icon} />
                      )}
                      <span className={`text-sm ${pkg.dark ? "text-white/80" : "text-[#6D6D6D]"}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onPackageSelect(pkg)}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    pkg.dark
                      ? "bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white hover:shadow-lg hover:shadow-[#31b5ef]/25"
                      : pkg.popular
                        ? "bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white hover:shadow-lg hover:shadow-[#31b5ef]/25"
                        : "bg-[#e8f4fc] text-[#31b5ef] hover:bg-[#d1ebf9]"
                  }`}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Refer & Earn */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="absolute right-4 bottom-4 opacity-20">
            <Users className="w-20 h-20" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">Refer & Earn</h3>
            <p className="text-sm text-white/70 mb-3">Invite friends to Fast Insure and get rewards!</p>
            <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#31b5ef] to-[#1fcaeb] text-white font-semibold text-sm hover:shadow-lg transition-shadow">
              Start Earning
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
