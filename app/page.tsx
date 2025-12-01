"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/login-screen"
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

const testRegistrationData: RegistrationData = {
  authProvider: "google",
  email: "test@example.com",
  phone: "+63 912 345 6789",
  password: "password123",
  fullName: "Juan Dela Cruz",
  dateOfBirth: "1990-01-15",
  gender: "male",
  genderOther: "",
  street: "123 Rizal Street",
  barangay: "Barangay San Antonio",
  city: "Makati City",
  province: "Metro Manila",
  zipCode: "1234",
  beneficiaryName: "Maria Dela Cruz",
  beneficiaryRelationship: "Spouse",
  beneficiaryContact: "+63 912 987 6543",
  validIdPhoto: null,
  selfiePhoto: null,
  agreeToPolicy: true,
}

const testPackage: Package = {
  id: "premium",
  name: "Premium",
  price: 1000,
  features: ["Accidental Death", "Medical Reimbursement", "Hospital Income"],
  popular: true,
  coverage: 1000000,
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

  const handleDevNavigate = (step: string) => {
    // Set test data when navigating via dev buttons
    if (step !== "login") {
      setRegistrationData(testRegistrationData)
      setSelectedPackage(testPackage)
      setTransactionId(generateTransactionId())
    }
    setCurrentStep(step as AppStep)
  }

  // Auth handlers
  const handleSocialAuth = (provider: AuthProvider) => {
    setAuthProvider(provider)
    setRegistrationData((prev) => ({
      ...prev,
      authProvider: provider,
    }))
    // Go directly to registration form after OAuth modal completes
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
    fullName: registrationData.fullName || "Juan Dela Cruz",
    dateOfBirth: registrationData.dateOfBirth || "1990-01-15",
    address: registrationData.street
      ? `${registrationData.street}, ${registrationData.barangay}, ${registrationData.city}`
      : "123 Rizal Street, Barangay San Antonio, Makati City",
    phone: registrationData.phone || "+63 912 345 6789",
    email: registrationData.email || "test@example.com",
    beneficiaryName: registrationData.beneficiaryName || "Maria Dela Cruz",
    beneficiaryRelationship: registrationData.beneficiaryRelationship || "Spouse",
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
      {currentStep === "register" && (
        <ManualRegistrationForm
          onSubmit={handleRegistrationSubmit}
          onBack={() => setCurrentStep("login")}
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
      {currentStep === "confirmDetails" && (
        <ConfirmDetails
          onBack={() => setCurrentStep("dashboard")}
          onProceed={handleConfirmDetailsProceed}
          selectedPackage={selectedPackage || testPackage}
          userData={userData}
          onChangePackage={() => setCurrentStep("packageSelection")}
        />
      )}
      {currentStep === "reviewPay" && (
        <ReviewPay
          onBack={() => setCurrentStep("confirmDetails")}
          onProceed={handleReviewPayProceed}
          selectedPackage={selectedPackage || testPackage}
          userData={userData}
        />
      )}

      {/* Payment Flow */}
      {currentStep === "selectPayment" && (
        <SelectPaymentMethod
          onBack={() => setCurrentStep("reviewPay")}
          onSelectMethod={handleSelectPaymentMethod}
          onAddCard={handleAddCard}
          totalAmount={totalAmount || 1120}
        />
      )}
      {currentStep === "cardDetails" && (
        <CardDetails onBack={() => setCurrentStep("selectPayment")} onAddCard={handleCardAdded} />
      )}
      {currentStep === "reviewPayment" && (
        <ReviewPayment
          onBack={() => setCurrentStep("selectPayment")}
          onConfirm={handleConfirmPayment}
          totalAmount={totalAmount || 1120}
          paymentMethod={selectedPaymentMethod}
        />
      )}
      {currentStep === "paymentSuccess" && (
        <PaymentSuccess
          onDone={handlePaymentDone}
          totalAmount={totalAmount || 1120}
          transactionId={transactionId || "TEST-1234-ABCD"}
        />
      )}
      {currentStep === "policyStatus" && <PolicyStatus onReturn={handleReturnToDashboard} />}
    </main>
  )
}
