"use client"

import { ArrowLeft, Fingerprint } from "lucide-react"

interface ReviewPaymentProps {
  onBack: () => void
  onConfirm: () => void
  totalAmount: number
  paymentMethod: string
}

export function ReviewPayment({ onBack, onConfirm, totalAmount, paymentMethod }: ReviewPaymentProps) {
  const basePremium = Math.round(totalAmount / 1.12)
  const fees = Math.round(totalAmount * 0.02)
  const taxes = totalAmount - basePremium - fees

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center h-16 px-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="flex-1 text-center font-bold text-[#212121] dark:text-white pr-8">Review Payment</span>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 pb-40">
        {/* Amount Display */}
        <div className="text-center py-8">
          <h2 className="text-5xl font-extrabold text-[#212121] dark:text-white">₱{totalAmount.toLocaleString()}.00</h2>
          <p className="text-[#6D6D6D] mt-2">Paying to Fast Insure</p>
        </div>

        {/* Payment Method */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 mb-4 border border-[#E5E7EB] dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-10 rounded-lg bg-[#f6f6f8] dark:bg-slate-700 border border-[#E5E7EB] dark:border-slate-600 flex items-center justify-center">
                <span className="text-xs font-bold text-[#1a1f71] italic">VISA</span>
              </div>
              <div>
                <p className="font-medium text-[#212121] dark:text-white">{paymentMethod}</p>
                <p className="text-sm text-[#6D6D6D]">Personal Account</p>
              </div>
            </div>
            <button className="text-[#31b5ef] font-semibold text-sm">Change</button>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-[#E5E7EB] dark:border-slate-700">
          <div className="space-y-3">
            <div className="flex justify-between py-2">
              <span className="text-[#6D6D6D]">Subtotal</span>
              <span className="font-medium text-[#212121] dark:text-white">₱{basePremium.toLocaleString()}.00</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#6D6D6D]">Fees</span>
              <span className="font-medium text-[#212121] dark:text-white">₱{fees.toLocaleString()}.00</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#6D6D6D]">Taxes</span>
              <span className="font-medium text-[#212121] dark:text-white">₱{taxes.toLocaleString()}.00</span>
            </div>
            <div className="border-t border-dashed border-[#E5E7EB] dark:border-slate-700 my-2" />
            <div className="flex justify-between py-2">
              <span className="text-[#6D6D6D]">Transaction Date</span>
              <span className="font-medium text-[#212121] dark:text-white">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent dark:from-slate-900 dark:via-slate-900">
        <button
          onClick={onConfirm}
          className="w-full py-4 rounded-full bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3"
        >
          <Fingerprint className="w-6 h-6" />
          Confirm & Pay ₱{totalAmount.toLocaleString()}.00
        </button>
        <p className="text-center text-xs text-[#6D6D6D] mt-3">
          By continuing, you agree to our{" "}
          <a href="#" className="text-[#31b5ef]">
            Terms & Conditions
          </a>
          .
        </p>
      </div>
    </div>
  )
}
