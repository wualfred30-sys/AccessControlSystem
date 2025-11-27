"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/login-screen"
import { SocialAuthForm } from "@/components/social-auth-form"
import { ManualRegistrationForm } from "@/components/manual-registration-form"
import { QRCodeScanner } from "@/components/qr-code-scanner"
import { SuccessScreen } from "@/components/success-screen"

type RegistrationStep = "login" | "socialAuth" | "register" | "qrCode" | "success"
type AuthProvider = "facebook" | "google" | "email"

interface RegistrationData {
  // Auth data
  authProvider: AuthProvider | null
  email: string
  phone: string
  password: string
  // Personal data
  fullName: string
  dateOfBirth: string
  gender: string
  genderOther: string
  // Address data (Philippine standard)
  street: string
  barangay: string
  city: string
  province: string
  zipCode: string
  // Beneficiary data (Philippine standard)
  beneficiaryName: string
  beneficiaryRelationship: string
  beneficiaryContact: string
  // Documents
  validIdPhoto: File | null
  selfiePhoto: File | null
  // Agreement
  agreeToPolicy: boolean
}

const initialRegistrationData: RegistrationData = {
  authProvider: null,
  email: "",
  phone: "",
  password: "",
  fullName: "",
  dateOfBirth: "",
  gender: "",
  genderOther: "",
  street: "",
  barangay: "",
  city: "",
  province: "",
  zipCode: "",
  beneficiaryName: "",
  beneficiaryRelationship: "",
  beneficiaryContact: "",
  validIdPhoto: null,
  selfiePhoto: null,
  agreeToPolicy: false,
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<RegistrationStep>("login")
  const [authProvider, setAuthProvider] = useState<AuthProvider | null>(null)
  const [registrationData, setRegistrationData] = useState<RegistrationData>(initialRegistrationData)

  const handleSocialAuth = (provider: AuthProvider) => {
    setAuthProvider(provider)
    setCurrentStep("socialAuth")
  }

  const handleSocialAuthSubmit = (data: { email?: string; phone?: string; password?: string }) => {
    setRegistrationData((prev) => ({
      ...prev,
      authProvider,
      email: data.email || "",
      phone: data.phone || "",
      password: data.password || "",
    }))
    setCurrentStep("register")
  }

  const handleRegistrationSubmit = (data: Partial<RegistrationData>) => {
    setRegistrationData((prev) => ({ ...prev, ...data }))
    setCurrentStep("qrCode")
  }

  const handleQRComplete = () => {
    setCurrentStep("success")
  }

  const handleSkipQR = () => {
    setCurrentStep("success")
  }

  // Reset and go back to login
  const handleExploreDashboard = () => {
    setCurrentStep("login")
    setAuthProvider(null)
    setRegistrationData(initialRegistrationData)
  }

  return (
    <main className="bg-gradient-to-br from-[#f6f6f8] to-[#f0f0f2] dark:from-slate-950 dark:to-slate-900 min-h-screen">
      {currentStep === "login" && (
        <LoginScreen
          onFacebookSignIn={() => handleSocialAuth("facebook")}
          onGoogleSignIn={() => handleSocialAuth("google")}
          onEmailSignIn={() => handleSocialAuth("email")}
        />
      )}
      {currentStep === "socialAuth" && authProvider && (
        <SocialAuthForm
          provider={authProvider}
          onSubmit={handleSocialAuthSubmit}
          onBack={() => setCurrentStep("login")}
        />
      )}
      {currentStep === "register" && (
        <ManualRegistrationForm
          onSubmit={handleRegistrationSubmit}
          onBack={() => setCurrentStep("socialAuth")}
          initialData={registrationData}
        />
      )}
      {currentStep === "qrCode" && (
        <QRCodeScanner onComplete={handleQRComplete} onSkip={handleSkipQR} onBack={() => setCurrentStep("register")} />
      )}
      {currentStep === "success" && (
        <SuccessScreen onExplore={handleExploreDashboard} registrationData={registrationData} />
      )}
    </main>
  )
}
