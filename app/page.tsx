"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/login-screen"
import { SocialAuthForm } from "@/components/social-auth-form"
import { ManualRegistrationForm } from "@/components/manual-registration-form"
import { QRCodeScanner } from "@/components/qr-code-scanner"
import { Dashboard } from "@/components/dashboard"
import { PackageSelection } from "@/components/insurance/package-selection"
import { ConfirmDetails } from "@/components/insurance/confirm-details"
import { ReviewPay } from "@/components/insurance/review-pay"
import { SelectPaymentMethod } from "@/components/payment/select-payment-method"
import { CardDetails } from "@/components/payment/card-details"
import { ReviewPayment } from "@/components/payment/review-payment"
import { PaymentSuccess } from "@/components/payment/payment-success"
import { PolicyStatus } from "@/components/payment/policy-status"

type AppStep =
  | "login"
  | "socialAuth"
  | "register"
  | "qrCode"
  | "dashboard"
  | "packageSelection"
  | "confirmDetails"
  | "reviewPay"
  | "selectPayment"
  | "cardDetails"
  | "reviewPayment"
  | "paymentSuccess"
  | "policyStatus"

type AuthProvider = "facebook" | "google" | "email"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
  coverage?: number
}

interface RegistrationData {
  authProvider: AuthProvider | null
  email: string
  phone: string
  password: string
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
  const [currentStep, setCurrentStep] = useState<AppStep>("login")
  const [authProvider, setAuthProvider] = useState<AuthProvider | null>(null)
  const [registrationData, setRegistrationData] = useState<RegistrationData>(initialRegistrationData)
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("Visa **** 1234")
  const [transactionId, setTransactionId] = useState<string>("")

  // Calculate total amount based on selected package
  const totalAmount = selectedPackage ? Math.round(selectedPackage.price * 1.12) : 0

  // Generate transaction ID
  const generateTransactionId = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let result = ""
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
    result += "-"
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
    result += "-"
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length))
    return result
  }

  // Auth handlers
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
    setCurrentStep("dashboard")
  }

  const handleSkipQR = () => {
    setCurrentStep("dashboard")
  }

  // Dashboard handlers
  const handlePackageSelect = (pkg: Package) => {
    setSelectedPackage(pkg)
    setCurrentStep("confirmDetails")
  }

  const handleLogout = () => {
    setCurrentStep("login")
    setAuthProvider(null)
    setRegistrationData(initialRegistrationData)
    setSelectedPackage(null)
  }

  // Insurance flow handlers
  const handleConfirmDetailsProceed = () => {
    setCurrentStep("reviewPay")
  }

  const handleReviewPayProceed = () => {
    setCurrentStep("selectPayment")
  }

  // Payment flow handlers
  const handleSelectPaymentMethod = (method: { id: string; label: string; sublabel: string }) => {
    setSelectedPaymentMethod(`${method.label} ${method.sublabel}`)
    setCurrentStep("reviewPayment")
  }

  const handleAddCard = () => {
    setCurrentStep("cardDetails")
  }

  const handleCardAdded = () => {
    setSelectedPaymentMethod("Visa **** NEW")
    setCurrentStep("reviewPayment")
  }

  const handleConfirmPayment = () => {
    setTransactionId(generateTransactionId())
    setCurrentStep("paymentSuccess")
  }

  const handlePaymentDone = () => {
    setCurrentStep("policyStatus")
  }

  const handleReturnToDashboard = () => {
    setSelectedPackage(null)
    setCurrentStep("dashboard")
  }

  // Build user data for display
  const userData = {
    fullName: registrationData.fullName,
    dateOfBirth: registrationData.dateOfBirth,
    address: `${registrationData.street}, ${registrationData.barangay}, ${registrationData.city}`,
    phone: registrationData.phone,
    email: registrationData.email,
    beneficiaryName: registrationData.beneficiaryName,
    beneficiaryRelationship: registrationData.beneficiaryRelationship,
  }

  return (
    <main className="bg-gradient-to-br from-[#f6f6f8] to-[#f0f0f2] dark:from-slate-950 dark:to-slate-900 min-h-screen">
      {/* Auth Flow */}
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

      {/* Dashboard */}
      {currentStep === "dashboard" && (
        <Dashboard
          userName={registrationData.fullName.split(" ")[0] || "User"}
          onPackageSelect={handlePackageSelect}
          onLogout={handleLogout}
        />
      )}

      {/* Insurance Flow */}
      {currentStep === "packageSelection" && (
        <PackageSelection onBack={() => setCurrentStep("dashboard")} onSelect={handlePackageSelect} />
      )}
      {currentStep === "confirmDetails" && selectedPackage && (
        <ConfirmDetails
          onBack={() => setCurrentStep("dashboard")}
          onProceed={handleConfirmDetailsProceed}
          selectedPackage={selectedPackage}
          userData={userData}
          onChangePackage={() => setCurrentStep("packageSelection")}
        />
      )}
      {currentStep === "reviewPay" && selectedPackage && (
        <ReviewPay
          onBack={() => setCurrentStep("confirmDetails")}
          onProceed={handleReviewPayProceed}
          selectedPackage={selectedPackage}
          userData={userData}
        />
      )}

      {/* Payment Flow */}
      {currentStep === "selectPayment" && (
        <SelectPaymentMethod
          onBack={() => setCurrentStep("reviewPay")}
          onSelectMethod={handleSelectPaymentMethod}
          onAddCard={handleAddCard}
          totalAmount={totalAmount}
        />
      )}
      {currentStep === "cardDetails" && (
        <CardDetails onBack={() => setCurrentStep("selectPayment")} onAddCard={handleCardAdded} />
      )}
      {currentStep === "reviewPayment" && (
        <ReviewPayment
          onBack={() => setCurrentStep("selectPayment")}
          onConfirm={handleConfirmPayment}
          totalAmount={totalAmount}
          paymentMethod={selectedPaymentMethod}
        />
      )}
      {currentStep === "paymentSuccess" && (
        <PaymentSuccess onDone={handlePaymentDone} totalAmount={totalAmount} transactionId={transactionId} />
      )}
      {currentStep === "policyStatus" && <PolicyStatus onReturn={handleReturnToDashboard} />}
    </main>
  )
}
