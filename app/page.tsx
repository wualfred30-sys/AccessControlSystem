'use client'

import { useState } from 'react'
import { JoinScreen } from '@/components/join-screen'
import { ManualRegistrationForm } from '@/components/manual-registration-form'
import { QRCodeScanner } from '@/components/qr-code-scanner'
import { IDScanner } from '@/components/id-scanner'
import { SuccessScreen } from '@/components/success-screen'
import { LoginScreen } from '@/components/login-screen'
import { EnterCodeManually } from '@/components/enter-code-manually'

type RegistrationStep = 'login' | 'join' | 'manual' | 'qr' | 'id' | 'success' | 'enterCode'

interface RegistrationData {
  fullName: string
  dateOfBirth: string
  profession: string
  photo: File | null
  document: File | null
  agreeToPolicy: boolean
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<RegistrationStep>('join')
  const [registrationData, setRegistrationData] = useState<RegistrationData>({
    fullName: '',
    dateOfBirth: '',
    profession: '',
    photo: null,
    document: null,
    agreeToPolicy: false,
  })

  const handleLoginStart = () => {
    setCurrentStep('login')
  }

  const handleEmailSignIn = () => {
    setCurrentStep('enterCode')
  }

  const handleCodeSubmit = (code: string) => {
    console.log('Code submitted:', code)
    setCurrentStep('join')
  }

  const handleManualRegistration = () => {
    setCurrentStep('manual')
  }

  const handleQRCodeRegistration = () => {
    setCurrentStep('qr')
  }

  const handleGovernmentIDRegistration = () => {
    setCurrentStep('id')
  }

  const handleBack = () => {
    setCurrentStep('join')
  }

  const handleRegistrationSubmit = (data: RegistrationData) => {
    setRegistrationData(data)
    setCurrentStep('success')
  }

  const handleQRCodeComplete = () => {
    setCurrentStep('success')
  }

  const handleIDScanComplete = () => {
    setCurrentStep('success')
  }

  const handleExploreDashboard = () => {
    // Navigate to dashboard or reset
    setCurrentStep('join')
    setRegistrationData({
      fullName: '',
      dateOfBirth: '',
      profession: '',
      photo: null,
      document: null,
      agreeToPolicy: false,
    })
  }

  return (
    <main className="bg-gradient-to-br from-[#f6f6f8] to-[#f0f0f2] dark:from-slate-950 dark:to-slate-900 min-h-screen">
      {currentStep === 'login' && (
        <LoginScreen 
          onEmailSignIn={handleEmailSignIn}
          onBack={() => setCurrentStep('join')}
        />
      )}
      {currentStep === 'enterCode' && (
        <EnterCodeManually
          onSubmitCode={handleCodeSubmit}
          onBack={() => setCurrentStep('login')}
        />
      )}
      {currentStep === 'join' && (
        <JoinScreen
          onManualRegister={handleManualRegistration}
          onQRCodeRegister={handleQRCodeRegistration}
          onGovernmentIDRegister={handleGovernmentIDRegistration}
          onLoginClick={handleLoginStart}
        />
      )}
      {currentStep === 'manual' && (
        <ManualRegistrationForm
          onSubmit={handleRegistrationSubmit}
          onBack={handleBack}
        />
      )}
      {currentStep === 'qr' && (
        <QRCodeScanner
          onComplete={handleQRCodeComplete}
          onBack={handleBack}
        />
      )}
      {currentStep === 'id' && (
        <IDScanner
          onComplete={handleIDScanComplete}
          onBack={handleBack}
        />
      )}
      {currentStep === 'success' && (
        <SuccessScreen
          onExplore={handleExploreDashboard}
          registrationData={registrationData}
        />
      )}
    </main>
  )
}
