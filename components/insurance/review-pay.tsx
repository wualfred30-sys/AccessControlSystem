"use client"

import { ArrowLeft } from "lucide-react"
import Image from "next/image"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
}

interface UserData {
  fullName: string
  dateOfBirth: string
  beneficiaryName?: string
  beneficiaryRelationship?: string
}

interface ReviewPayProps {
  onBack: () => void
  onProceed: () => void
  selectedPackage: Package
  userData: UserData
}

export function ReviewPay({ onBack, onProceed, selectedPackage, userData }: ReviewPayProps) {
  const coverageAmounts = {
    basic: 500000,
    premium: 1000000,
    elite: 2000000,
  }

  const coverage = coverageAmounts[selectedPackage.id as keyof typeof coverageAmounts] || 500000
  const basePremium = selectedPackage.price
  const taxesFees = Math.round(basePremium * 0.12)
  const total = basePremium + taxesFees

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white flex flex-col">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white border-b border-[#E5E7EB]">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121]" />
        </button>
        <div className="flex-1 flex justify-center pr-8">
          <Image src="/images/logo.png" alt="Fast Insure" width={80} height={30} className="object-contain" />
        </div>
      </header>

      <div className="flex justify-center gap-2 py-4">
        <span className="w-2.5 h-2.5 rounded-full bg-[#31b5ef]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#31b5ef]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#31b5ef]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-4 pb-32">
        <h1 className="text-2xl font-bold text-[#212121] mb-1">Review & Pay</h1>
        <p className="text-[#31b5ef] text-sm mb-6">Your Policy Summary</p>

        {/* Policy Details */}
        <div className="bg-white rounded-2xl p-5 mb-4 border border-[#E5E7EB]">
          <h3 className="font-semibold text-[#212121] mb-4">Policy Details Overview</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Chosen Package</span>
              <span className="font-semibold text-[#212121]">{selectedPackage.name} Secure</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Key Coverage Highlights</span>
              <span className="font-semibold text-[#212121]">PHP {coverage.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Policy Term</span>
              <span className="font-semibold text-[#212121]">1 Year</span>
            </div>
          </div>
        </div>

        {/* Applicant Info */}
        <div className="bg-white rounded-2xl p-5 mb-4 border border-[#E5E7EB]">
          <h3 className="font-semibold text-[#212121] mb-4">Applicant & Beneficiary Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Full Name</span>
              <span className="font-semibold text-[#212121]">{userData.fullName || "Juan Dela Cruz"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Date of Birth</span>
              <span className="font-semibold text-[#212121]">
                {userData.dateOfBirth
                  ? new Date(userData.dateOfBirth).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })
                  : "Jan 01, 1990"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6D6D6D] text-sm">Beneficiary</span>
              <span className="font-semibold text-[#212121]">
                {userData.beneficiaryName || "Maria Dela Cruz"} ({userData.beneficiaryRelationship || "spouse"})
              </span>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2744] rounded-2xl p-5 text-white">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Base Premium</span>
              <span className="font-medium">PHP {basePremium.toLocaleString()}.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70 text-sm">Taxes & Fees</span>
              <span className="font-medium">PHP {taxesFees.toLocaleString()}.00</span>
            </div>
            <div className="border-t border-white/20 my-3" />
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Due</span>
              <span className="text-2xl font-bold text-[#31b5ef]">PHP {total.toLocaleString()}.00</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 mt-4">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 w-5 h-5 rounded border-[#E5E7EB] text-[#31b5ef] focus:ring-[#31b5ef]"
          />
          <label htmlFor="terms" className="text-sm text-[#6D6D6D]">
            I agree to the{" "}
            <a href="#" className="text-[#31b5ef] font-medium hover:opacity-70 transition-opacity">
              Disclaimer/Terms & Conditions
            </a>
            .
          </label>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-sm border-t border-[#E5E7EB]">
        <button
          onClick={onProceed}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/25 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  )
}
