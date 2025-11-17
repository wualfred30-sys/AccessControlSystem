'use client'

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { EnterCodeManually } from './enter-code-manually'

interface QRCodeScannerProps {
  onComplete: () => void
  onBack: () => void
}

export function QRCodeScanner({ onComplete, onBack }: QRCodeScannerProps) {
  const [scanning, setScanning] = useState(false)
  const [showManualEntry, setShowManualEntry] = useState(false)

  const handleScan = () => {
    setScanning(true)
    // Simulate scanning delay
    setTimeout(() => {
      onComplete()
    }, 2000)
  }

  const handleManualCodeSubmit = (code: string) => {
    console.log('[v0] Code submitted:', code)
    onComplete()
  }

  if (showManualEntry) {
    return (
      <EnterCodeManually
        onSubmitCode={handleManualCodeSubmit}
        onBack={() => setShowManualEntry(false)}
      />
    )
  }

  return (
    <div className="relative flex h-screen min-h-screen w-full flex-col bg-slate-950 dark:bg-slate-950 group/design-root overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 bg-slate-950 dark:bg-slate-950">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button
            onClick={onBack}
            className="flex size-12 shrink-0 items-center justify-center text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center mr-12">
            Scan QR Code
          </h2>
        </div>
      </header>

      {/* Camera View */}
      <main className="relative flex-1 flex flex-col items-center justify-center bg-black pt-20 pb-40">
        <div className="absolute inset-0 bg-black"></div>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            {/* Corner markers */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#2BBCEE] rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#2BBCEE] rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#2BBCEE] rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#2BBCEE] rounded-br-xl"></div>

            {/* Animated scanning line */}
            {scanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#2BBCEE] to-transparent animate-pulse"></div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-4 pt-6 rounded-t-2xl shadow-lg">
        <h2 className="text-slate-900 dark:text-white tracking-light text-2xl font-bold leading-tight px-4 text-center pb-2">
          Point your camera at the QR code
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal pb-6 px-4 text-center">
          Center the code within the frame to begin
        </p>
        <div className="flex flex-col gap-3 px-4 pb-4">
          <button
            onClick={handleScan}
            disabled={scanning}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-[#2BBCEE] text-white text-lg font-extrabold leading-normal tracking-[0.015em] hover:bg-[#20a8d8] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <span className="truncate">
              {scanning ? 'Scanning...' : 'Scan QR Code'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setShowManualEntry(true)}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-transparent text-[#2BBCEE] text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#2BBCEE]/5 dark:hover:bg-slate-800 transition-all"
          >
            <span className="truncate">Enter Code Manually</span>
          </button>
        </div>
      </footer>
    </div>
  )
}
