"use client"

import { ArrowLeft, Shield, Plus, Users } from "lucide-react"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
  coverage: number
}

const packages: Package[] = [
  {
    id: "basic",
    name: "Basic",
    price: 500,
    coverage: 500000,
    features: ["Accidental Death & Disablement", "Medical Reimbursement"],
  },
  {
    id: "premium",
    name: "Premium",
    price: 1000,
    coverage: 1000000,
    features: ["Higher limits on Basic coverage", "Hospital Income benefit"],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 2000,
    coverage: 2000000,
    features: ["Highest coverage limits", "Family Assistance benefit"],
  },
]

interface PackageSelectionProps {
  onBack: () => void
  onSelect: (pkg: Package) => void
}

export function PackageSelection({ onBack, onSelect }: PackageSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="flex-1 text-center font-bold text-[#212121] dark:text-white pr-8">Fast Insure</span>
      </header>

      {/* Content */}
      <div className="flex-1 p-4">
        <h1 className="text-2xl font-bold text-[#212121] dark:text-white mb-1">Choose Your PA Protection</h1>
        <div className="h-1 w-16 bg-gradient-to-r from-[#41a1f3] to-[#1fcaeb] rounded-full mb-6" />

        <div className="space-y-4">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white dark:bg-slate-800 rounded-2xl p-5 border-2 relative overflow-hidden ${
                pkg.popular
                  ? "border-[#31b5ef]"
                  : pkg.id === "elite"
                    ? "bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] border-transparent text-white"
                    : "border-[#E5E7EB] dark:border-slate-700"
              }`}
            >
              {pkg.popular && (
                <span className="absolute top-4 right-4 bg-[#31b5ef] text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}

              <h3 className={`text-xl font-bold ${pkg.id === "elite" ? "text-white" : "text-[#31b5ef]"}`}>
                {pkg.name}
              </h3>
              <div className="flex items-baseline gap-1 mt-2 mb-4">
                <span
                  className={`text-3xl font-bold ${pkg.id === "elite" ? "text-white" : "text-[#212121] dark:text-white"}`}
                >
                  ₱{pkg.price.toLocaleString()}
                </span>
                <span className={`text-sm ${pkg.id === "elite" ? "text-white/70" : "text-[#6D6D6D]"}`}>/ year</span>
              </div>

              <ul className="space-y-2 mb-4">
                {pkg.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-2 text-sm ${pkg.id === "elite" ? "text-white/90" : "text-[#6D6D6D]"}`}
                  >
                    {idx === 0 ? (
                      <Shield className={`w-4 h-4 ${pkg.id === "elite" ? "text-[#31b5ef]" : "text-[#31b5ef]"}`} />
                    ) : idx === 1 ? (
                      <Plus className={`w-4 h-4 ${pkg.id === "elite" ? "text-[#31b5ef]" : "text-[#31b5ef]"}`} />
                    ) : (
                      <Users className={`w-4 h-4 ${pkg.id === "elite" ? "text-[#31b5ef]" : "text-[#31b5ef]"}`} />
                    )}
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelect(pkg)}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  pkg.popular
                    ? "bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl"
                    : pkg.id === "elite"
                      ? "bg-white/20 text-white hover:bg-white/30"
                      : "border-2 border-[#31b5ef] text-[#31b5ef] hover:bg-[#31b5ef] hover:text-white"
                }`}
              >
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
