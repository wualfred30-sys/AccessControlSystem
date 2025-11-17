'use client'

import { ChevronRight, QrCode, Badge, Edit } from 'lucide-react'
import Image from 'next/image'

interface JoinScreenProps {
  onManualRegister: () => void
  onQRCodeRegister: () => void
  onGovernmentIDRegister: () => void
  onLoginClick: () => void
}

export function JoinScreen({
  onManualRegister,
  onQRCodeRegister,
  onGovernmentIDRegister,
  onLoginClick,
}: JoinScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-slate-950">
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#2BBCEE]/8 via-[#2BBCEE]/4 to-transparent dark:from-[#2BBCEE]/15 dark:via-[#2BBCEE]/8"></div>

      <div className="relative flex w-full flex-1 flex-col px-4 pt-10 sm:pt-16">
        <div className="flex w-full max-w-md flex-col items-center self-center">
          {/* Logo and Header Section */}
          <div className="flex flex-col items-center justify-center gap-3 animate-fade-in">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo.png-2PmDMLc6o2SV99qZ8mF5rL3O7f4gyD.png"
              alt="Fast Insure Logo"
              width={240}
              height={120}
              className="h-auto w-48"
              priority
            />
          </div>

          {/* Headline and Sub-headline */}
          <div className="w-full pt-10 text-center sm:pt-12">
            <h2 className="text-[#212121] dark:text-white text-3xl sm:text-4xl font-bold leading-tight pb-2">
              Join <span className="text-[#2BBCEE]">Fast Insure</span>
            </h2>
            <p className="text-[#6D6D6D] dark:text-slate-400 text-base font-normal leading-normal">
              Choose an option to get started
            </p>
          </div>

          {/* Registration Options List */}
          <div className="w-full space-y-3 pt-8">
            {/* Option 1: Scan QR Code */}
            <button
              onClick={onQRCodeRegister}
              className="w-full flex cursor-pointer items-center gap-4 rounded-xl border border-[#E5E7EB] bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:bg-slate-800"
            >
              <div className="flex shrink-0 size-12 items-center justify-center rounded-lg bg-[#2BBCEE]/10 text-[#2BBCEE] dark:bg-[#2BBCEE]/20">
                <QrCode className="w-6 h-6" />
              </div>
              <div className="flex flex-col justify-center text-left">
                <p className="text-[#212121] dark:text-white text-base font-medium leading-normal">
                  Scan QR Code
                </p>
                <p className="text-[#6D6D6D] dark:text-slate-400 text-sm font-normal leading-normal">
                  From one of our partners
                </p>
              </div>
              <div className="ml-auto shrink-0">
                <ChevronRight className="w-5 h-5 text-[#6D6D6D] dark:text-slate-400" />
              </div>
            </button>

            {/* Option 2: Scan Government ID */}
            <button
              onClick={onGovernmentIDRegister}
              className="w-full flex cursor-pointer items-center gap-4 rounded-xl border border-[#E5E7EB] bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:bg-slate-800"
            >
              <div className="flex shrink-0 size-12 items-center justify-center rounded-lg bg-[#2BBCEE]/10 text-[#2BBCEE] dark:bg-[#2BBCEE]/20">
                <Badge className="w-6 h-6" />
              </div>
              <div className="flex flex-col justify-center text-left">
                <p className="text-[#212121] dark:text-white text-base font-medium leading-normal">
                  Scan Government ID
                </p>
                <p className="text-[#6D6D6D] dark:text-slate-400 text-sm font-normal leading-normal">
                  To pre-fill your information automatically
                </p>
              </div>
              <div className="ml-auto shrink-0">
                <ChevronRight className="w-5 h-5 text-[#6D6D6D] dark:text-slate-400" />
              </div>
            </button>

            {/* Option 3: Register Manually */}
            <button
              onClick={onManualRegister}
              className="w-full flex cursor-pointer items-center gap-4 rounded-xl border border-[#E5E7EB] bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:bg-slate-800"
            >
              <div className="flex shrink-0 size-12 items-center justify-center rounded-lg bg-[#2BBCEE]/10 text-[#2BBCEE] dark:bg-[#2BBCEE]/20">
                <Edit className="w-6 h-6" />
              </div>
              <div className="flex flex-col justify-center text-left">
                <p className="text-[#212121] dark:text-white text-base font-medium leading-normal">
                  Register Manually
                </p>
                <p className="text-[#6D6D6D] dark:text-slate-400 text-sm font-normal leading-normal">
                  Fill out the registration form yourself
                </p>
              </div>
              <div className="ml-auto shrink-0">
                <ChevronRight className="w-5 h-5 text-[#6D6D6D] dark:text-slate-400" />
              </div>
            </button>
          </div>

          {/* Footer Login Link */}
          <div className="mt-auto py-8 text-center">
            <p className="text-sm text-[#6D6D6D] dark:text-slate-400">
              Already have an account?{' '}
              <button 
                onClick={onLoginClick}
                className="font-semibold text-[#2BBCEE] hover:underline cursor-pointer bg-none border-none"
              >
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
