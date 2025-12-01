"use client"

import { useState } from "react"
import { ArrowLeft, ChevronRight, Plus, CreditCard, Smartphone } from "lucide-react"

interface PaymentMethod {
  id: string
  type: "apple" | "gcash" | "visa" | "mastercard"
  label: string
  sublabel: string
  isDefault?: boolean
}

const savedMethods: PaymentMethod[] = [
  { id: "gcash", type: "gcash", label: "GCash", sublabel: "Default", isDefault: true },
  { id: "visa", type: "visa", label: "Visa", sublabel: "•••• 1234" },
  { id: "mastercard", type: "mastercard", label: "Mastercard", sublabel: "•••• 5678" },
]

interface SelectPaymentMethodProps {
  onBack: () => void
  onSelectMethod: (method: PaymentMethod) => void
  onAddCard: () => void
  totalAmount: number
}

export function SelectPaymentMethod({ onBack, onSelectMethod, onAddCard, totalAmount }: SelectPaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>("gcash")

  const getMethodIcon = (type: PaymentMethod["type"]) => {
    switch (type) {
      case "gcash":
        return (
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
        )
      case "visa":
        return (
          <div className="w-10 h-10 rounded-lg bg-[#1a1f71] flex items-center justify-center">
            <span className="text-white text-xs font-bold italic">VISA</span>
          </div>
        )
      case "mastercard":
        return (
          <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] flex items-center justify-center">
            <div className="flex">
              <div className="w-3 h-3 rounded-full bg-red-500 -mr-1" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
            </div>
          </div>
        )
      default:
        return (
          <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-gray-600" />
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="flex-1 text-center font-bold text-[#212121] dark:text-white pr-8">Select Payment Method</span>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 pb-32">
        {/* Saved Methods */}
        <h3 className="text-sm font-semibold uppercase text-[#6D6D6D] tracking-wider mb-3">Saved Methods</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-[#E5E7EB] dark:border-slate-700">
          {savedMethods.map((method, index) => (
            <div key={method.id}>
              <button
                onClick={() => setSelectedMethod(method.id)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[#f6f6f8] dark:hover:bg-slate-700 transition-colors"
              >
                {getMethodIcon(method.type)}
                <div className="flex-1 text-left">
                  <p className="font-medium text-[#212121] dark:text-white">{method.label}</p>
                  <p className="text-sm text-[#6D6D6D]">{method.sublabel}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    selectedMethod === method.id ? "border-[#31b5ef] bg-[#31b5ef]" : "border-[#E5E7EB]"
                  }`}
                >
                  {selectedMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                </div>
              </button>
              {index < savedMethods.length - 1 && (
                <div className="border-b border-[#E5E7EB] dark:border-slate-700 mx-4" />
              )}
            </div>
          ))}
        </div>

        {/* Other Options */}
        <h3 className="text-sm font-semibold uppercase text-[#6D6D6D] tracking-wider mb-3 mt-6">Other Options</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-[#E5E7EB] dark:border-slate-700">
          <button
            onClick={onAddCard}
            className="w-full flex items-center gap-4 p-4 hover:bg-[#f6f6f8] dark:hover:bg-slate-700 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[#f6f6f8] dark:bg-slate-700 flex items-center justify-center">
              <Plus className="w-5 h-5 text-[#212121] dark:text-white" />
            </div>
            <span className="flex-1 text-left font-medium text-[#212121] dark:text-white">Add new method</span>
            <ChevronRight className="w-5 h-5 text-[#6D6D6D]" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-[#E5E7EB] dark:border-slate-800">
        <button
          onClick={() => {
            const method = savedMethods.find((m) => m.id === selectedMethod)
            if (method) onSelectMethod(method)
          }}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Pay ₱{totalAmount.toLocaleString()}.00
        </button>
      </div>
    </div>
  )
}
