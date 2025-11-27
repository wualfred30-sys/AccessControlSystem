"use client"

import { CheckCircle } from "lucide-react"

interface SuccessScreenProps {
  onExplore: () => void
  registrationData?: any
}

export function SuccessScreen({ onExplore, registrationData }: SuccessScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-slate-950 group/design-root">
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#32b3ef]/8 to-transparent dark:from-[#32b3ef]/15 dark:to-transparent pointer-events-none"></div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center p-6 sm:p-8">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-md">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#32b3ef]/10 dark:bg-[#32b3ef]/20">
            <CheckCircle className="w-16 h-16 text-[#32b3ef]" />
          </div>

          {/* Success Message */}
          <div className="mt-8">
            <h1 className="text-3xl font-bold tracking-tight text-[#212121] dark:text-white">
              Registration Successful!
            </h1>
            <p className="mt-3 max-w-sm text-base text-[#6D6D6D] dark:text-slate-400 mx-auto">
              Welcome to Fast Insure. Your account has been created and you're all set to explore your new dashboard and
              manage your insurance policies with ease.
            </p>

            {/* Registration Details (Optional) */}
            {registrationData?.fullName && (
              <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-slate-800">
                <p className="text-sm text-[#6D6D6D] dark:text-slate-400">
                  Registered as:{" "}
                  <span className="font-semibold text-[#212121] dark:text-white">{registrationData.fullName}</span>
                </p>
              </div>
            )}
          </div>

          <div className="w-full mt-12">
            <button
              onClick={onExplore}
              className="w-full rounded-xl bg-[#32b3ef] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#32b3ef]/30 transition-transform duration-200 ease-in-out hover:bg-[#2ca3db] hover:scale-[1.02] active:scale-95"
            >
              Explore Your Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
