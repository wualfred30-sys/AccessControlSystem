'use client'

import { useState } from 'react'
import { X, HelpCircle } from 'lucide-react'

interface IDScannerProps {
  onComplete: () => void
  onBack: () => void
}

export function IDScanner({ onComplete, onBack }: IDScannerProps) {
  const [scanning, setScanning] = useState(false)

  const handleScan = () => {
    setScanning(true)
    // Simulate ID scanning delay
    setTimeout(() => {
      onComplete()
    }, 2000)
  }

  return (
    <div className="relative flex h-screen min-h-screen w-full flex-col bg-gray-900 overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="flex size-10 shrink-0 items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            Scan Your ID
          </h2>
          <button className="flex size-10 shrink-0 items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors">
            <HelpCircle className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-amber-900/30"></div>

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center p-4">
        {/* ID Card Overlay Frame */}
        <div className="relative w-full max-w-sm">
          <div className="aspect-[85.6/54] rounded-2xl border-2 border-dashed border-white/60 bg-white/5 shadow-xl flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl border-4 border-[#2BBCEE] shadow-[0_0_20px_0_rgba(43,188,238,0.3)] opacity-0 transition-opacity duration-300"></div>
            
            {/* Position Text */}
            <div className="absolute -top-16 text-white font-medium text-center text-sm">
              Position your ID within the frame
            </div>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2BBCEE]/10 via-black/40 to-transparent pt-12 pb-8 px-4 z-20">
        <div className="flex flex-col items-center justify-center gap-6 max-w-sm mx-auto">
          <p className="text-white/80 text-sm font-normal leading-normal text-center">
            Hold steady for auto-capture
          </p>
          
          {/* Capture Button */}
          <button
            onClick={handleScan}
            disabled={scanning}
            className="flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex items-center justify-center rounded-full w-[70px] h-[70px] border-2 border-[#2BBCEE]">
              {scanning && (
                <div className="w-4 h-4 rounded-full bg-[#2BBCEE] animate-pulse"></div>
              )}
            </div>
          </button>
        </div>
      </footer>
    </div>
  )
}
