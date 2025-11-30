"use client"

import { Check } from "lucide-react"

interface PaymentSuccessProps {
  onDone: () => void
  totalAmount: number
  transactionId: string
}

export function PaymentSuccess({ onDone, totalAmount, transactionId }: PaymentSuccessProps) {
  const now = new Date()
  const date = now.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {/* Success Icon */}
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-500/10">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
            <Check className="w-8 h-8 text-green-500" strokeWidth={3} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-[#212121] dark:text-white text-center mb-3">Payment Successful</h1>
        <p className="text-[#6D6D6D] text-center mb-8 max-w-xs">
          Your payment of ₱{totalAmount.toLocaleString()}.00 to Fast Insure has been successfully processed.
        </p>

        {/* Transaction Details */}
        <div className="w-full max-w-sm bg-white dark:bg-slate-800 rounded-2xl p-4 border border-[#E5E7EB] dark:border-slate-700">
          <div className="flex justify-between py-2 border-b border-[#E5E7EB] dark:border-slate-700">
            <span className="text-[#6D6D6D]">Transaction ID</span>
            <span className="font-medium text-[#212121] dark:text-white">{transactionId}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#E5E7EB] dark:border-slate-700">
            <span className="text-[#6D6D6D]">Date</span>
            <span className="font-medium text-[#212121] dark:text-white">{date}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#6D6D6D]">Time</span>
            <span className="font-medium text-[#212121] dark:text-white">{time}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4">
        <button
          onClick={onDone}
          className="w-full py-4 rounded-full bg-green-500 text-white font-bold hover:bg-green-600 transition-all active:scale-[0.98]"
        >
          Done
        </button>
      </div>
    </div>
  )
}
