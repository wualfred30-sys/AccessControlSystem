'use client'

import { useState } from 'react'
import { ArrowLeft, Camera, Upload, Check } from 'lucide-react'

interface ManualRegistrationFormProps {
  onSubmit: (data: any) => void
  onBack: () => void
}

export function ManualRegistrationForm({
  onSubmit,
  onBack,
}: ManualRegistrationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    profession: '',
    photo: null as File | null,
    document: null as File | null,
    agreeToPolicy: false,
  })

  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, photo: file }))
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, document: file }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.agreeToPolicy && formData.fullName && formData.dateOfBirth && formData.profession) {
      onSubmit(formData)
    }
  }

  const isFormValid =
    formData.fullName &&
    formData.dateOfBirth &&
    formData.profession &&
    formData.photo &&
    formData.document &&
    formData.agreeToPolicy

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white dark:bg-slate-950">
      <div className="fixed inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#2BBCEE]/8 to-transparent dark:from-[#2BBCEE]/15 dark:to-transparent pointer-events-none"></div>

      <main className="relative z-10 flex flex-col items-center flex-grow">
        <div className="w-full max-w-md">
          {/* Top App Bar */}
          <div className="flex items-center p-4 border-b border-[#E5E7EB] dark:border-slate-800">
            <button
              onClick={onBack}
              className="flex size-12 shrink-0 items-center justify-center text-[#6D6D6D] dark:text-slate-300 hover:bg-[#f6f6f8] dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="flex-1 text-lg font-bold text-[#212121] dark:text-white">
              Create Your Account
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 pt-0">
            {/* Full Name */}
            <label className="flex flex-col pt-4">
              <p className="pb-2 text-sm font-medium text-[#212121] dark:text-slate-200">
                Full Name
              </p>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] p-3 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#2BBCEE] focus:outline-0 focus:ring-2 focus:ring-[#2BBCEE]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 transition-all"
              />
            </label>

            {/* Date of Birth */}
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium text-[#212121] dark:text-slate-200">
                Date of Birth
              </p>
              <div className="relative flex w-full flex-1 items-stretch">
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="h-12 w-full flex-1 resize-none overflow-hidden rounded-l-lg border border-r-0 border-[#E5E7EB] bg-[#f6f6f8] p-3 pr-2 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#2BBCEE] focus:outline-0 focus:ring-2 focus:ring-[#2BBCEE]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 transition-all"
                />
                <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-[#E5E7EB] bg-[#f6f6f8] px-3 text-[#6D6D6D] dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
                  📅
                </div>
              </div>
            </label>

            {/* Profession */}
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium text-[#212121] dark:text-slate-200">
                Profession
              </p>
              <input
                type="text"
                name="profession"
                value={formData.profession}
                onChange={handleInputChange}
                placeholder="Enter your profession"
                className="h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] p-3 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#2BBCEE] focus:outline-0 focus:ring-2 focus:ring-[#2BBCEE]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 transition-all"
              />
            </label>

            {/* Image Upload Area */}
            <label className="flex cursor-pointer flex-col items-center gap-4 rounded-lg border-2 border-dashed border-[#E5E7EB] px-6 py-10 text-center dark:border-slate-700 hover:border-[#2BBCEE] dark:hover:border-[#2BBCEE] hover:bg-[#2BBCEE]/5 dark:hover:bg-[#2BBCEE]/10 transition-all">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              {photoPreview ? (
                <div className="relative w-full">
                  <img
                    src={photoPreview || "/placeholder.svg"}
                    alt="Preview"
                    className="w-20 h-20 rounded-full object-cover mx-auto"
                  />
                  <div className="mt-2 text-center">
                    <p className="text-sm font-medium text-[#212121] dark:text-white">
                      Photo selected ✓
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center rounded-full bg-[#2BBCEE]/10 p-4 text-[#2BBCEE] dark:bg-[#2BBCEE]/20">
                    <Camera className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <p className="text-base font-bold text-[#212121] dark:text-white">
                      Upload a clear picture of yourself
                    </p>
                    <p className="text-xs text-[#6D6D6D] dark:text-slate-400">
                      Tap here to select an image
                    </p>
                  </div>
                </>
              )}
            </label>

            {/* File Upload Button */}
            <label>
              <input
                type="file"
                onChange={handleDocumentChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => document.querySelector('input[type="file"]:last-of-type')?.click()}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#2BBCEE]/10 text-sm font-bold text-[#2BBCEE] dark:bg-[#2BBCEE]/20 hover:bg-[#2BBCEE]/20 dark:hover:bg-[#2BBCEE]/30 transition-all"
              >
                <Upload className="w-5 h-5" />
                <span className="truncate">
                  {formData.document ? formData.document.name : 'Upload Beneficiary Document'}
                </span>
              </button>
            </label>

            {/* Checkbox */}
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="terms"
                name="agreeToPolicy"
                checked={formData.agreeToPolicy}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-[#E5E7EB] text-[#2BBCEE] focus:ring-[#2BBCEE]/50 dark:border-slate-600 dark:bg-slate-900/50 cursor-pointer"
              />
              <label
                htmlFor="terms"
                className="text-sm text-[#6D6D6D] dark:text-slate-300"
              >
                I agree to the{' '}
                <a href="#" className="font-medium text-[#2BBCEE] underline hover:text-[#2BBCEE]/80">
                  Privacy and Policy
                </a>
              </label>
            </div>

            {/* Spacer to push CTA to bottom */}
            <div className="flex-grow"></div>

            {/* CTA Button */}
            <div className="pt-6 pb-4">
              <button
                type="submit"
                disabled={!isFormValid}
                className="h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#2BBCEE] text-sm font-bold text-white shadow-lg shadow-[#2BBCEE]/30 hover:bg-[#20a8d8] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <span className="truncate">Complete Registration</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
