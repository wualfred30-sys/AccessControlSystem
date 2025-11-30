"use client"

import { Check, Loader2, FileText, CheckSquare, Mail } from "lucide-react"

interface PolicyStatusProps {
  onReturn: () => void
}

export function PolicyStatus({ onReturn }: PolicyStatusProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] via-[#f6f6f8] to-[#31b5ef]/10 dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="py-8 text-center">
        <h1 className="text-xl font-semibold text-[#212121] dark:text-white">Policy Application Status</h1>
      </header>

      {/* Progress Steps */}
      <div className="px-6 mb-12">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          {/* Payment Received */}
          <div className="flex flex-col items-center text-center w-1/3">
            <div className="w-9 h-9 bg-teal-400 rounded-full flex items-center justify-center mb-2">
              <Check className="w-5 h-5 text-white" />
            </div>
            <p className="text-xs font-medium text-[#6D6D6D]">Payment Received</p>
          </div>

          {/* Line */}
          <div className="flex-1 h-0.5 bg-gradient-to-r from-teal-400 to-[#31b5ef]" />

          {/* Processing */}
          <div className="flex flex-col items-center text-center w-1/3">
            <div className="w-9 h-9 bg-[#31b5ef] rounded-full flex items-center justify-center mb-2">
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            </div>
            <p className="text-xs font-bold text-[#31b5ef]">Processing</p>
          </div>

          {/* Line */}
          <div className="flex-1 h-0.5 bg-[#E5E7EB]" />

          {/* Policy Issued */}
          <div className="flex flex-col items-center text-center w-1/3">
            <div className="w-9 h-9 bg-[#E5E7EB] rounded-full flex items-center justify-center mb-2">
              <FileText className="w-5 h-5 text-[#6D6D6D]" />
            </div>
            <p className="text-xs font-medium text-[#6D6D6D]">Policy Issued</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#212121] dark:text-white mb-3">Your Policy is Being Processed!</h2>
          <p className="text-[#6D6D6D]">Estimated completion within 1-2 business days.</p>
        </div>

        {/* What happens next */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-[#E5E7EB] dark:border-slate-700 max-w-sm mx-auto">
          <h3 className="text-lg font-semibold text-[#212121] dark:text-white mb-6">What happens next?</h3>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <CheckSquare className="w-6 h-6 text-[#31b5ef]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#212121] dark:text-white">Verification</h4>
                <p className="text-sm text-[#6D6D6D] mt-1">
                  We'll review your application details to ensure everything is in order.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-[#31b5ef]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#212121] dark:text-white">Policy Issuance</h4>
                <p className="text-sm text-[#6D6D6D] mt-1">
                  Once approved, we will issue your policy and send the documents to your registered email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6">
        <button
          onClick={onReturn}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  )
}
