"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import { EnterCodeManually } from "./enter-code-manually"

interface QRCodeScannerProps {
  onComplete: () => void
  onSkip?: () => void
  onBack: () => void
}

export function QRCodeScanner({ onComplete, onSkip, onBack }: QRCodeScannerProps) {
  const [scanning, setScanning] = useState(false)
  const [showManualEntry, setShowManualEntry] = useState(false)

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => {
      onComplete()
    }, 2000)
  }

  const handleManualCodeSubmit = (code: string) => {
    console.log("Code submitted:", code)
    onComplete()
  }

  if (showManualEntry) {
    return <EnterCodeManually onSubmitCode={handleManualCodeSubmit} onBack={() => setShowManualEntry(false)} />
  }

  return (
    <div className="relative flex h-screen min-h-screen w-full flex-col bg-slate-950 overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex size-10 items-center justify-center text-white bg-black/20 backdrop-blur-md hover:bg-black/40 rounded-full transition-colors border border-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src="/images/logo.png"
              alt="Fast Insure"
              width={120}
              height={40}
              className="h-8 w-auto brightness-0 invert"
            />
          </div>
        </div>
      </header>

      {/* Camera View */}
      <main className="relative flex-1 flex flex-col items-center justify-center bg-black">
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-0 flex flex-col items-center justify-center w-full h-full pb-32">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            {/* Corner markers */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white rounded-br-lg"></div>

            {scanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#32b3ef] to-transparent animate-scan shadow-[0_0_15px_#32b3ef]"></div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] overflow-hidden">
        <div className="p-6 pb-8 flex flex-col items-center gap-4">
          <div className="w-12 h-1 bg-slate-200 rounded-full mb-2"></div>

          <div className="text-center space-y-2">
            <h2 className="text-[#212121] dark:text-white text-2xl font-bold leading-tight">
              Referral Code (Optional)
            </h2>
            <p className="text-[#6D6D6D] dark:text-slate-400 text-base">
              Scan a QR code or enter a referral code to get benefits
            </p>
          </div>

          <div className="flex flex-col w-full gap-3 max-w-md">
            <button
              onClick={handleScan}
              disabled={scanning}
              className="w-full h-14 flex items-center justify-center rounded-xl bg-[#32b3ef] text-white text-lg font-bold shadow-lg shadow-[#32b3ef]/20 hover:bg-[#2ca3db] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {scanning ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Scanning...
                </span>
              ) : (
                "Scan QR Code"
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowManualEntry(true)}
              className="w-full h-14 flex items-center justify-center rounded-xl border-2 border-[#32b3ef]/20 text-[#32b3ef] text-base font-bold hover:bg-[#32b3ef]/5 active:scale-[0.98] transition-all"
            >
              Enter Code Manually
            </button>

            {/* Skip Button */}
            {onSkip && (
              <button
                type="button"
                onClick={onSkip}
                className="w-full h-12 flex items-center justify-center text-[#6D6D6D] text-base font-medium hover:text-[#212121] transition-colors"
              >
                Skip for now
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
