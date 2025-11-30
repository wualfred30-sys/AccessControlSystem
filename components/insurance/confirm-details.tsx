"use client"

import { useState } from "react"
import { ArrowLeft, Pencil, Plus, X } from "lucide-react"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
  coverage?: number
}

interface Beneficiary {
  name: string
  relationship: string
}

interface UserData {
  fullName: string
  dateOfBirth: string
  address: string
  phone: string
  email: string
}

interface ConfirmDetailsProps {
  onBack: () => void
  onProceed: () => void
  selectedPackage: Package
  userData: UserData
  onChangePackage: () => void
}

export function ConfirmDetails({ onBack, onProceed, selectedPackage, userData, onChangePackage }: ConfirmDetailsProps) {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([{ name: "", relationship: "" }])

  const addBeneficiary = () => {
    setBeneficiaries([...beneficiaries, { name: "", relationship: "" }])
  }

  const removeBeneficiary = (index: number) => {
    if (beneficiaries.length > 1) {
      setBeneficiaries(beneficiaries.filter((_, i) => i !== index))
    }
  }

  const updateBeneficiary = (index: number, field: keyof Beneficiary, value: string) => {
    const updated = [...beneficiaries]
    updated[index][field] = value
    setBeneficiaries(updated)
  }

  // Coverage amounts based on package
  const coverageAmounts = {
    basic: { death: 500000, medical: 10000 },
    premium: { death: 1000000, medical: 20000 },
    elite: { death: 2000000, medical: 50000 },
  }

  const coverage = coverageAmounts[selectedPackage.id as keyof typeof coverageAmounts] || coverageAmounts.basic

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="flex-1 text-center font-bold text-[#212121] dark:text-white pr-8">Fast Insure</span>
      </header>

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 py-4">
        <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
        <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
        <span className="w-2 h-2 rounded-full bg-[#31b5ef]" />
        <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
        <span className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-32">
        <h1 className="text-2xl font-bold text-[#212121] dark:text-white mb-1">Confirm Your PA Details</h1>
        <p className="text-[#6D6D6D] mb-6">Review & Edit Your Information</p>

        {/* Personal Information */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 mb-4 border border-[#E5E7EB] dark:border-slate-700">
          <h3 className="font-semibold text-[#212121] dark:text-white mb-4">Your Personal Information</h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-[#6D6D6D] mb-1 block">Full Name</label>
              <div className="flex items-center justify-between p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl">
                <span className="text-[#212121] dark:text-white">{userData.fullName || "Juan dela Cruz"}</span>
                <Pencil className="w-4 h-4 text-[#6D6D6D]" />
              </div>
            </div>

            <div>
              <label className="text-sm text-[#6D6D6D] mb-1 block">Date of Birth</label>
              <div className="flex items-center justify-between p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl">
                <span className="text-[#212121] dark:text-white">
                  {userData.dateOfBirth
                    ? new Date(userData.dateOfBirth).toLocaleDateString("en-US", {
                        month: "long",
                        day: "2-digit",
                        year: "numeric",
                      })
                    : "January 01, 1990"}
                </span>
                <Pencil className="w-4 h-4 text-[#6D6D6D]" />
              </div>
            </div>

            <div>
              <label className="text-sm text-[#6D6D6D] mb-1 block">Address</label>
              <div className="flex items-center justify-between p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl">
                <span className="text-[#212121] dark:text-white">
                  {userData.address || "123 Maligaya St, Quezon City"}
                </span>
                <Pencil className="w-4 h-4 text-[#6D6D6D]" />
              </div>
            </div>

            <div>
              <label className="text-sm text-[#6D6D6D] mb-1 block">Contact Number</label>
              <div className="flex items-center justify-between p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl">
                <span className="text-[#212121] dark:text-white">{userData.phone || "+63 917 123 4567"}</span>
                <Pencil className="w-4 h-4 text-[#6D6D6D]" />
              </div>
            </div>

            <div>
              <label className="text-sm text-[#6D6D6D] mb-1 block">Email</label>
              <div className="flex items-center justify-between p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl">
                <span className="text-[#212121] dark:text-white">{userData.email || "juan.delacruz@email.com"}</span>
                <Pencil className="w-4 h-4 text-[#6D6D6D]" />
              </div>
            </div>
          </div>
        </div>

        {/* Beneficiary Details */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 mb-4 border border-[#E5E7EB] dark:border-slate-700">
          <h3 className="font-semibold text-[#212121] dark:text-white mb-4">Beneficiary Details</h3>

          {beneficiaries.map((beneficiary, index) => (
            <div key={index} className="space-y-3 mb-4">
              {index > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#6D6D6D]">Beneficiary {index + 1}</span>
                  <button onClick={() => removeBeneficiary(index)} className="p-1 text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div>
                <label className="text-sm text-[#6D6D6D] mb-1 block">Beneficiary Name</label>
                <input
                  type="text"
                  value={beneficiary.name}
                  onChange={(e) => updateBeneficiary(index, "name", e.target.value)}
                  placeholder="Enter full name"
                  className="w-full p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl text-[#212121] dark:text-white placeholder:text-[#6D6D6D] border-0 focus:ring-2 focus:ring-[#31b5ef]"
                />
              </div>
              <div>
                <label className="text-sm text-[#6D6D6D] mb-1 block">Relationship</label>
                <input
                  type="text"
                  value={beneficiary.relationship}
                  onChange={(e) => updateBeneficiary(index, "relationship", e.target.value)}
                  placeholder="e.g., Spouse, Parent, Child"
                  className="w-full p-3 bg-[#f6f6f8] dark:bg-slate-700 rounded-xl text-[#212121] dark:text-white placeholder:text-[#6D6D6D] border-0 focus:ring-2 focus:ring-[#31b5ef]"
                />
              </div>
            </div>
          ))}

          <button
            onClick={addBeneficiary}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed border-[#31b5ef] text-[#31b5ef] font-medium hover:bg-[#31b5ef]/5 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Another Beneficiary
          </button>
        </div>

        {/* Selected Package */}
        <div className="bg-[#f6f6f8] dark:bg-slate-800 rounded-2xl p-5 border border-[#E5E7EB] dark:border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#212121] dark:text-white">Selected PA Package</h3>
            <button onClick={onChangePackage} className="text-[#31b5ef] font-medium text-sm">
              Change
            </button>
          </div>
          <p className="text-lg font-bold text-[#212121] dark:text-white mb-3">Package {selectedPackage.name}</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6D6D6D]">Accidental Death & Disablement</span>
              <span className="font-semibold text-[#212121] dark:text-white">₱{coverage.death.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6D6D6D]">Medical Reimbursement</span>
              <span className="font-semibold text-[#212121] dark:text-white">₱{coverage.medical.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-[#E5E7EB] dark:border-slate-800">
        <button
          onClick={onProceed}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Proceed to Summary
        </button>
      </div>
    </div>
  )
}
