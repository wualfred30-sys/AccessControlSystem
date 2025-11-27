"use client"

import type React from "react"
import { useState, useRef } from "react"
import { ArrowLeft, Camera, Upload, Calendar, ChevronDown, User } from "lucide-react"

interface RegistrationData {
  fullName: string
  dateOfBirth: string
  gender: string
  genderOther: string
  street: string
  barangay: string
  city: string
  province: string
  zipCode: string
  beneficiaryName: string
  beneficiaryRelationship: string
  beneficiaryContact: string
  validIdPhoto: File | null
  selfiePhoto: File | null
  agreeToPolicy: boolean
}

interface ManualRegistrationFormProps {
  onSubmit: (data: Partial<RegistrationData>) => void
  onBack: () => void
  initialData?: Partial<RegistrationData>
}

export function ManualRegistrationForm({ onSubmit, onBack, initialData }: ManualRegistrationFormProps) {
  const [formData, setFormData] = useState<RegistrationData>({
    fullName: initialData?.fullName || "",
    dateOfBirth: initialData?.dateOfBirth || "",
    gender: initialData?.gender || "",
    genderOther: initialData?.genderOther || "",
    street: initialData?.street || "",
    barangay: initialData?.barangay || "",
    city: initialData?.city || "",
    province: initialData?.province || "",
    zipCode: initialData?.zipCode || "",
    beneficiaryName: initialData?.beneficiaryName || "",
    beneficiaryRelationship: initialData?.beneficiaryRelationship || "",
    beneficiaryContact: initialData?.beneficiaryContact || "",
    validIdPhoto: null,
    selfiePhoto: null,
    agreeToPolicy: false,
  })

  const [validIdPreview, setValidIdPreview] = useState<string | null>(null)
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null)
  const [showIdCamera, setShowIdCamera] = useState(false)
  const [showSelfieCamera, setShowSelfieCamera] = useState(false)

  const validIdInputRef = useRef<HTMLInputElement>(null)
  const selfieInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleValidIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, validIdPhoto: file }))
      const reader = new FileReader()
      reader.onloadend = () => setValidIdPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleSelfieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, selfiePhoto: file }))
      const reader = new FileReader()
      reader.onloadend = () => setSelfiePreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  // Basic camera functionality
  const startCamera = async (type: "id" | "selfie") => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: type === "selfie" ? "user" : "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
      }
      if (type === "id") setShowIdCamera(true)
      else setShowSelfieCamera(true)
    } catch (err) {
      console.error("Camera access denied:", err)
    }
  }

  const capturePhoto = (type: "id" | "selfie") => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      canvasRef.current.width = videoRef.current.videoWidth
      canvasRef.current.height = videoRef.current.videoHeight
      context?.drawImage(videoRef.current, 0, 0)

      canvasRef.current.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], `${type}-capture.jpg`, { type: "image/jpeg" })
          const url = URL.createObjectURL(blob)

          if (type === "id") {
            setFormData((prev) => ({ ...prev, validIdPhoto: file }))
            setValidIdPreview(url)
            setShowIdCamera(false)
          } else {
            setFormData((prev) => ({ ...prev, selfiePhoto: file }))
            setSelfiePreview(url)
            setShowSelfieCamera(false)
          }

          // Stop camera
          const stream = videoRef.current?.srcObject as MediaStream
          stream?.getTracks().forEach((track) => track.stop())
        }
      }, "image/jpeg")
    }
  }

  const closeCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream
    stream?.getTracks().forEach((track) => track.stop())
    setShowIdCamera(false)
    setShowSelfieCamera(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid) {
      onSubmit(formData)
    }
  }

  const isFormValid =
    formData.fullName &&
    formData.dateOfBirth &&
    formData.gender &&
    (formData.gender !== "other" || formData.genderOther) &&
    formData.street &&
    formData.city &&
    formData.province &&
    formData.zipCode &&
    formData.beneficiaryName &&
    formData.beneficiaryRelationship &&
    formData.validIdPhoto &&
    formData.selfiePhoto &&
    formData.agreeToPolicy

  // Camera Modal
  if (showIdCamera || showSelfieCamera) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 bg-black/80">
          <button onClick={closeCamera} className="text-white p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="text-white font-medium">{showIdCamera ? "Capture Valid ID" : "Take Selfie"}</span>
          <div className="w-10" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <video ref={videoRef} className="max-w-full max-h-full" autoPlay playsInline />
        </div>
        <div className="p-6 flex justify-center">
          <button
            onClick={() => capturePhoto(showIdCamera ? "id" : "selfie")}
            className="w-16 h-16 rounded-full bg-white border-4 border-[#32b3ef] flex items-center justify-center"
          >
            <div className="w-12 h-12 rounded-full bg-[#32b3ef]" />
          </button>
        </div>
        <canvas ref={canvasRef} className="hidden" />
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white dark:bg-slate-950">
      <div className="fixed inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#32b3ef]/8 to-transparent dark:from-[#32b3ef]/15 dark:to-transparent pointer-events-none"></div>

      <main className="relative z-10 flex flex-col items-center flex-grow">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="flex items-center p-4 border-b border-[#E5E7EB] dark:border-slate-800">
            <button
              onClick={onBack}
              className="flex size-12 shrink-0 items-center justify-center text-[#6D6D6D] dark:text-slate-300 hover:bg-[#f6f6f8] dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="flex-1 text-lg font-bold text-[#212121] dark:text-white">Complete Registration</h1>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
            {/* Personal Information Section */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-[#212121] dark:text-white">Personal Information</h2>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Date of Birth
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 pr-10 text-sm text-[#212121] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6D6D6D] pointer-events-none" />
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">Gender</label>
                <div className="relative">
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 pr-10 text-sm text-[#212121] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all appearance-none"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6D6D6D] pointer-events-none" />
                </div>
                {formData.gender === "other" && (
                  <input
                    type="text"
                    name="genderOther"
                    value={formData.genderOther}
                    onChange={handleInputChange}
                    placeholder="Please specify"
                    className="mt-2 h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                  />
                )}
              </div>
            </div>

            {/* Address Section (Philippine Standard) */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7EB] dark:border-slate-700">
              <h2 className="text-base font-bold text-[#212121] dark:text-white">Address</h2>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Street / House No. / Building
                </label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                  placeholder="Enter street address"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">Barangay</label>
                <input
                  type="text"
                  name="barangay"
                  value={formData.barangay}
                  onChange={handleInputChange}
                  placeholder="Enter barangay"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                    City / Municipality
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                    className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">Province</label>
                  <input
                    type="text"
                    name="province"
                    value={formData.province}
                    onChange={handleInputChange}
                    placeholder="Enter province"
                    className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">ZIP Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  placeholder="Enter ZIP code"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Beneficiary Section (Philippine Standard) */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7EB] dark:border-slate-700">
              <h2 className="text-base font-bold text-[#212121] dark:text-white">Beneficiary Information</h2>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Beneficiary Full Name
                </label>
                <input
                  type="text"
                  name="beneficiaryName"
                  value={formData.beneficiaryName}
                  onChange={handleInputChange}
                  placeholder="Enter beneficiary's full name"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Relationship
                </label>
                <div className="relative">
                  <select
                    name="beneficiaryRelationship"
                    value={formData.beneficiaryRelationship}
                    onChange={handleInputChange}
                    className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 pr-10 text-sm text-[#212121] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all appearance-none"
                  >
                    <option value="">Select relationship</option>
                    <option value="spouse">Spouse</option>
                    <option value="parent">Parent</option>
                    <option value="child">Child</option>
                    <option value="sibling">Sibling</option>
                    <option value="other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6D6D6D] pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Contact Number
                </label>
                <input
                  type="tel"
                  name="beneficiaryContact"
                  value={formData.beneficiaryContact}
                  onChange={handleInputChange}
                  placeholder="e.g., 09XX XXX XXXX"
                  className="h-12 w-full rounded-lg border border-[#E5E7EB] bg-[#f6f6f8] px-4 text-sm text-[#212121] placeholder:text-[#6D6D6D] focus:border-[#32b3ef] focus:outline-0 focus:ring-2 focus:ring-[#32b3ef]/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* ID Verification Section */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7EB] dark:border-slate-700">
              <h2 className="text-base font-bold text-[#212121] dark:text-white">ID Verification</h2>

              {/* Valid ID Upload */}
              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Valid Government ID
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleValidIdChange}
                  className="hidden"
                  ref={validIdInputRef}
                />

                {validIdPreview ? (
                  <div className="relative rounded-lg border border-[#E5E7EB] overflow-hidden">
                    <img
                      src={validIdPreview || "/placeholder.svg"}
                      alt="ID Preview"
                      className="w-full h-40 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setValidIdPreview(null)
                        setFormData((prev) => ({ ...prev, validIdPhoto: null }))
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
                    >
                      <ArrowLeft className="w-4 h-4 rotate-45" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera("id")}
                      className="flex-1 h-12 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E5E7EB] text-[#6D6D6D] hover:border-[#32b3ef] hover:text-[#32b3ef] transition-all"
                    >
                      <Camera className="w-5 h-5" />
                      <span>Take Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => validIdInputRef.current?.click()}
                      className="flex-1 h-12 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E5E7EB] text-[#6D6D6D] hover:border-[#32b3ef] hover:text-[#32b3ef] transition-all"
                    >
                      <Upload className="w-5 h-5" />
                      <span>Upload</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Selfie Upload */}
              <div>
                <label className="block text-sm font-medium text-[#212121] dark:text-slate-200 mb-2">
                  Selfie Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSelfieChange}
                  className="hidden"
                  ref={selfieInputRef}
                />

                {selfiePreview ? (
                  <div className="relative rounded-lg border border-[#E5E7EB] overflow-hidden">
                    <img
                      src={selfiePreview || "/placeholder.svg"}
                      alt="Selfie Preview"
                      className="w-full h-40 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSelfiePreview(null)
                        setFormData((prev) => ({ ...prev, selfiePhoto: null }))
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
                    >
                      <ArrowLeft className="w-4 h-4 rotate-45" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera("selfie")}
                      className="flex-1 h-12 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E5E7EB] text-[#6D6D6D] hover:border-[#32b3ef] hover:text-[#32b3ef] transition-all"
                    >
                      <User className="w-5 h-5" />
                      <span>Take Selfie</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => selfieInputRef.current?.click()}
                      className="flex-1 h-12 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#E5E7EB] text-[#6D6D6D] hover:border-[#32b3ef] hover:text-[#32b3ef] transition-all"
                    >
                      <Upload className="w-5 h-5" />
                      <span>Upload</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Agreement Checkbox */}
            <div className="flex items-start gap-3 pt-4">
              <input
                type="checkbox"
                name="agreeToPolicy"
                checked={formData.agreeToPolicy}
                onChange={handleInputChange}
                className="mt-1 h-4 w-4 rounded border-[#E5E7EB] text-[#32b3ef] focus:ring-[#32b3ef]/50 cursor-pointer"
              />
              <p className="text-sm text-[#6D6D6D] dark:text-slate-400">
                I agree to the{" "}
                <a href="#" className="font-medium text-[#32b3ef] underline hover:text-[#32b3ef]/80">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="#" className="font-medium text-[#32b3ef] underline hover:text-[#32b3ef]/80">
                  Terms of Service
                </a>
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid}
              className="h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#32b3ef] text-sm font-bold text-white shadow-lg shadow-[#32b3ef]/30 hover:bg-[#2ca3db] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Complete Registration
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
