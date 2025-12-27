"use client"

import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Camera, Loader2, AlertTriangle, Baby, Heart, CheckCircle2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { scanID } from "@/app/actions/scan-id"

const STAFF_PIN = "0514"
const VISITOR_SESSION_KEY = "visitor_session"

function compressImageNative(file: File, maxWidth: number, quality: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      let width = img.width
      let height = img.height

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width)
        width = maxWidth
      }

      const canvas = document.createElement("canvas")
      canvas.width = width
      canvas.height = height

      const ctx = canvas.getContext("2d")
      if (!ctx) {
        reject(new Error("Could not get canvas context"))
        return
      }

      ctx.drawImage(img, 0, 0, width, height)
      const dataUrl = canvas.toDataURL("image/jpeg", quality)
      URL.revokeObjectURL(img.src)
      resolve(dataUrl)
    }

    img.onerror = () => {
      URL.revokeObjectURL(img.src)
      reject(new Error("Failed to load image"))
    }

    img.src = URL.createObjectURL(file)
  })
}

type Dependent = {
  id?: string
  name: string
  age: number
  date_of_birth: string
  type: "minor" | "senior"
  id_photo_url?: string
}

export default function RegisterPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dependentFileInputRef = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [isCompressing, setIsCompressing] = useState(false)
  const [scanProgress, setScanProgress] = useState("")
  const [scanStartTime, setScanStartTime] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [idPhotoFile, setIdPhotoFile] = useState<File | null>(null)
  const [showStaffPinDialog, setShowStaffPinDialog] = useState(false)
  const [staffPin, setStaffPin] = useState("")
  const [staffPinError, setStaffPinError] = useState(false)
  const [idPhotoPreview, setIdPhotoPreview] = useState<string | null>(null)
  const [privacyAgreed, setPrivacyAgreed] = useState(false)
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)

  const [isReturningVisitor, setIsReturningVisitor] = useState(false)
  const [visitCount, setVisitCount] = useState(0)
  const [existingVisitorId, setExistingVisitorId] = useState<string | null>(null)
  const [isMinor, setIsMinor] = useState(false)
  const [isDependent, setIsDependent] = useState(false)
  const [isMerchant, setIsMerchant] = useState(false)
  const [isForeignVisitor, setIsForeignVisitor] = useState(false)
  const [countryOfOrigin, setCountryOfOrigin] = useState("")

  const middleEastCountries = [
    "Afghanistan",
    "Bahrain",
    "Bangladesh",
    "Egypt",
    "India",
    "Iran",
    "Iraq",
    "Israel",
    "Jordan",
    "Kuwait",
    "Lebanon",
    "Oman",
    "Pakistan",
    "Palestine",
    "Qatar",
    "Saudi Arabia",
    "Syria",
    "Turkey",
    "United Arab Emirates",
    "Yemen",
  ]

  const countries = [
    "-- Select Country --",
    ...middleEastCountries,
    "---",
    "Australia",
    "Canada",
    "China",
    "France",
    "Germany",
    "Indonesia",
    "Japan",
    "Malaysia",
    "Singapore",
    "South Korea",
    "United Kingdom",
    "United States",
    "Vietnam",
    "Other",
  ]

  useEffect(() => {
    if (countryOfOrigin && middleEastCountries.includes(countryOfOrigin)) {
      setIsMerchant(true)
    } else if (countryOfOrigin) {
      setIsMerchant(false)
    }
    if (countryOfOrigin !== "-- Select Country --" && countryOfOrigin !== "Other") {
      setIsForeignVisitor(true)
    } else {
      setIsForeignVisitor(false)
    }
  }, [countryOfOrigin])

  const [guardianId, setGuardianId] = useState<string>("")
  const [availableGuardians, setAvailableGuardians] = useState<{ id: string; name: string }[]>([])
  const [invalidIdError, setInvalidIdError] = useState<string | null>(null)

  const [dependents, setDependents] = useState<Dependent[]>([])
  const [showDependentModal, setShowDependentModal] = useState(false)
  const [dependentType, setDependentType] = useState<"minor" | "senior">("minor")
  const [dependentForm, setDependentForm] = useState({
    name: "",
    date_of_birth: "",
    age: "",
  })
  const [dependentIdPhoto, setDependentIdPhoto] = useState<File | null>(null)
  const [dependentIdPreview, setDependentIdPreview] = useState<string | null>(null)
  const [dependentError, setDependentError] = useState<string | null>(null)
  const [isScanningDependent, setIsScanningDependent] = useState(false)
  const [idScanned, setIdScanned] = useState(false)

  const [formData, setFormData] = useState({
    tenant_name: "",
    age: "",
    date_of_birth: "",
    region: "",
    province: "",
    cityMunicipality: "",
    barangay: "",
    street: "",
    contact_number: "",
    email: "",
    agreed: false, // Added for privacy agreement
  })

  const [ocrCity, setOcrCity] = useState<string | undefined>(undefined)
  const [ocrBarangay, setOcrBarangay] = useState<string | undefined>(undefined)

  const isResident = formData.cityMunicipality.toLowerCase().includes("mabalacat")

  const emailRequired = isReturningVisitor && visitCount >= 1
  const phoneRequired = isReturningVisitor && visitCount >= 1

  const isAdult = formData.age && Number.parseInt(formData.age) >= 18 && Number.parseInt(formData.age) < 60 && idScanned

  const canAddDependents = isAdult

  const calculateAgeFromDOB = (dob: string): number | null => {
    try {
      const birthDate = new Date(dob)
      if (isNaN(birthDate.getTime())) return null
      const today = new Date()
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      return age
    } catch {
      return null
    }
  }

  useEffect(() => {
    if (!isScanning || !scanStartTime) return

    const messages = [
      { time: 0, message: "Uploading image..." },
      { time: 1500, message: "Analyzing document..." },
      { time: 3000, message: "Extracting text..." },
      { time: 5000, message: "Please wait, verifying details..." },
      { time: 8000, message: "Almost done..." },
      { time: 12000, message: "Processing large file..." },
    ]

    const timers: NodeJS.Timeout[] = []

    messages.forEach(({ time, message }) => {
      const timer = setTimeout(() => {
        if (isScanning) {
          setScanProgress(message)
        }
      }, time)
      timers.push(timer)
    })

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [isScanning, scanStartTime])

  const isFormValid =
    formData.tenant_name.trim() !== "" &&
    formData.age.trim() !== "" &&
    formData.region.trim() !== "" &&
    formData.province.trim() !== "" &&
    formData.cityMunicipality.trim() !== "" &&
    formData.barangay.trim() !== "" &&
    privacyAgreed &&
    idPhotoFile !== null && // ID photo is now mandatory
    (!emailRequired || formData.email.trim() !== "") &&
    (!phoneRequired || formData.contact_number.trim() !== "") &&
    (!isMinor || guardianId !== "") // Guardian required for minors

  useEffect(() => {
    async function loadGuardians() {
      const supabase = createClient()
      const { data } = await supabase
        .from("tenants")
        .select("id, tenant_name, age")
        .gte("age", 18)
        .order("created_at", { ascending: false })
        .limit(50)

      if (data) {
        setAvailableGuardians(data.map((g) => ({ id: g.id, name: g.tenant_name })))
      }
    }
    loadGuardians()
  }, [])

  const checkReturningVisitor = useCallback(async (name: string, dob: string) => {
    if (!name || name.length < 3) return

    const supabase = createClient()
    const { data, error } = await supabase
      .from("tenants")
      .select("id, tenant_name, email, contact_number, visit_count")
      .ilike("tenant_name", `%${name}%`)
      .limit(1)
      .maybeSingle()

    if (!error && data) {
      setIsReturningVisitor(true)
      setVisitCount(data.visit_count || 1)
      setExistingVisitorId(data.id)

      // Check if contact details are missing
      if (!data.email || !data.contact_number) {
        // They need to fill these in this time
      }
    } else {
      setIsReturningVisitor(false)
      setVisitCount(0)
      setExistingVisitorId(null)
    }
  }, [])

  const handleScanId = async () => {
    fileInputRef.current?.click()
  }

  const handleDependentScan = async () => {
    if (dependentType === "minor") {
      // Minors can use manual entry, but scan is optional
      dependentFileInputRef.current?.click()
    } else {
      // Seniors MUST scan
      dependentFileInputRef.current?.click()
    }
  }

  const handleDependentFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setDependentError(null)

    try {
      setIsScanningDependent(true)
      setDependentIdPreview(URL.createObjectURL(file))

      const compressedBase64 = await compressImageNative(file, 1024, 0.7)
      setDependentIdPhoto(file)

      const result = await scanID(compressedBase64)

      if (!result.success || !result.data?.valid_id) {
        setDependentError("Invalid Document: Please scan a valid government-issued ID.")
        setDependentIdPhoto(null)
        setDependentIdPreview(null)
        return
      }

      if (result.data) {
        const { full_name, calculated_age, date_of_birth } = result.data

        // Validate age based on dependent type
        if (dependentType === "senior") {
          if (calculated_age === null || calculated_age < 60) {
            setDependentError("This person is not a senior (60+). They must register individually.")
            setDependentIdPhoto(null)
            setDependentIdPreview(null)
            return
          }
        }

        setDependentForm({
          name: full_name || "",
          date_of_birth: date_of_birth || "",
          age: calculated_age ? calculated_age.toString() : "",
        })
      }
    } catch (err) {
      console.error("[v0] Dependent Scan Error:", err)
      setDependentError("Failed to scan ID. Please try again.")
    } finally {
      setIsScanningDependent(false)
      if (dependentFileInputRef.current) {
        dependentFileInputRef.current.value = ""
      }
    }
  }

  const handleLocationChange = useCallback(
    (location: {
      region: string
      province: string
      cityMunicipality: string
      barangay: string
    }) => {
      setFormData((prev) => ({
        ...prev,
        region: location.region,
        province: location.province,
        cityMunicipality: location.cityMunicipality,
        barangay: location.barangay,
      }))
    },
    [],
  )

  const handleDependentDOBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dob = e.target.value
    const calculatedAge = calculateAgeFromDOB(dob)

    setDependentForm((prev) => ({
      ...prev,
      date_of_birth: dob,
      age: calculatedAge ? calculatedAge.toString() : "",
    }))

    // Validate age for manual entry (minors only)
    if (dependentType === "minor" && calculatedAge !== null && calculatedAge > 17) {
      setDependentError("This person is 18 or older. They must scan their ID or register individually.")
    } else {
      setDependentError(null)
    }
  }

  const handleAddDependent = () => {
    setDependentError(null)

    // Validation
    if (!dependentForm.name.trim()) {
      setDependentError("Please enter the dependent's name.")
      return
    }

    if (!dependentForm.date_of_birth) {
      setDependentError("Please enter the date of birth.")
      return
    }

    const age = calculateAgeFromDOB(dependentForm.date_of_birth)
    if (age === null) {
      setDependentError("Invalid date of birth.")
      return
    }

    // Type-specific validation
    if (dependentType === "senior") {
      if (age < 60) {
        setDependentError("Seniors must be 60 years or older. Please verify the ID.")
        return
      }
      if (!dependentIdPhoto) {
        setDependentError("ID scan is mandatory for senior dependents.")
        return
      }
    } else {
      // Minor
      if (age > 17) {
        setDependentError("Minors must be 17 years or younger. Older individuals must register separately.")
        return
      }
    }

    // Add to dependents list
    const newDependent: Dependent = {
      name: dependentForm.name,
      age: age,
      date_of_birth: dependentForm.date_of_birth,
      type: dependentType,
    }

    setDependents((prev) => [...prev, newDependent])

    // Reset modal
    setDependentForm({ name: "", date_of_birth: "", age: "" })
    setDependentIdPhoto(null)
    setDependentIdPreview(null)
    setShowDependentModal(false)
  }

  const removeDependent = (index: number) => {
    setDependents((prev) => prev.filter((_, i) => i !== index))
  }

  const openDependentModal = (type: "minor" | "senior") => {
    setDependentType(type)
    setDependentForm({ name: "", date_of_birth: "", age: "" })
    setDependentIdPhoto(null)
    setDependentIdPreview(null)
    setDependentError(null)
    setShowDependentModal(true)
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setInvalidIdError(null)

    try {
      setIsCompressing(true)
      setIdPhotoPreview(URL.createObjectURL(file))

      setScanProgress("Optimizing image...")
      const compressedBase64 = await compressImageNative(file, 1024, 0.7)

      setIdPhotoFile(file)
      setIsCompressing(false)

      setIsScanning(true)
      setScanProgress("Processing image...")

      const result = await scanID(compressedBase64)

      if (!result.success) {
        setInvalidIdError(result.error || "Failed to capture ID photo. Please try again.")
        setIdPhotoFile(null)
        setIdPhotoPreview(null)
        return
      }

      setIdScanned(true)
      setError("ID photo captured. Please fill in your details manually.")
    } catch (err) {
      console.error("[v0] Capture Error:", err)
      setError("Failed to capture ID photo. Please try again.")
    } finally {
      setIsCompressing(false)
      setIsScanning(false)
      setScanProgress("")
      setScanStartTime(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleStaffPinSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (staffPin === STAFF_PIN) {
      setShowStaffPinDialog(false)
      setStaffPin("")
      setStaffPinError(false)
      router.push("/sentry")
    } else {
      setStaffPinError(true)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      let idPhotoUrl = null
      const capturedPhoto = null // Assuming you might have another photo field
      const idFrontUrl = null // Assuming you might have another photo field
      const idBackUrl = null // Assuming you might have another photo field

      if (idPhotoFile) {
        const fileExt = idPhotoFile.name.split(".").pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`

        const { error: uploadError } = await supabase.storage.from("id_photos").upload(fileName, idPhotoFile)

        if (!uploadError) {
          const {
            data: { publicUrl },
          } = supabase.storage.from("id_photos").getPublicUrl(fileName)
          idPhotoUrl = publicUrl
        }
      }

      const addressParts = [
        formData.street,
        formData.barangay,
        formData.cityMunicipality,
        formData.province,
        formData.region,
      ].filter(Boolean)
      const fullAddress = addressParts.join(", ") || null

      if (isReturningVisitor && existingVisitorId) {
        // Update existing visitor
        const { error: updateError } = await supabase
          .from("tenants")
          .update({
            email: formData.email || null,
            contact_number: formData.contact_number || null,
            visit_count: visitCount + 1,
          })
          .eq("id", existingVisitorId)

        if (updateError) throw new Error(updateError.message)

        localStorage.setItem(
          VISITOR_SESSION_KEY,
          JSON.stringify({
            visitor_id: existingVisitorId,
            visitor_name: formData.tenant_name,
          }),
        )

        router.push(`/id/${existingVisitorId}`)
      } else {
        // New registration
        const { data, error: insertError } = await supabase
          .from("tenants")
          .insert([
            {
              tenant_name: formData.tenant_name,
              age: formData.age ? Number.parseInt(formData.age) : null,
              date_of_birth: formData.date_of_birth || null,
              address: fullAddress,
              barangay: formData.barangay || null,
              contact_number: formData.contact_number || null,
              email: formData.email || null,
              is_resident: isResident,
              id_photo_url: idPhotoUrl,
              guardian_id: isMinor && guardianId && guardianId.trim() !== "" ? guardianId : null,
              is_dependent: isDependent,
              visit_count: 1,
              is_merchant: isMerchant,
              country_of_origin: countryOfOrigin && countryOfOrigin.trim() !== "" ? countryOfOrigin : null,
            },
          ])
          .select()
          .single()

        if (insertError) {
          const errorMessage = `Supabase Error: ${insertError.message}`
          alert(errorMessage)
          throw new Error(errorMessage)
        }

        if (dependents.length > 0) {
          const dependentRecords = dependents.map((dep) => ({
            tenant_name: dep.name,
            age: dep.age,
            date_of_birth: dep.date_of_birth,
            address: fullAddress,
            barangay: formData.barangay || null,
            is_resident: isResident,
            guardian_id: data.id,
            is_dependent: true,
            visit_count: 1,
          }))

          const { error: depError } = await supabase.from("tenants").insert(dependentRecords)

          if (depError) {
            console.error("[v0] Failed to register dependents:", depError)
          }
        }

        localStorage.setItem(
          VISITOR_SESSION_KEY,
          JSON.stringify({
            visitor_id: data.id,
            visitor_name: data.tenant_name,
          }),
        )

        router.push(`/id/${data.id}`)
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error occurred"
      setError(errorMsg)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleAgreedChange = useCallback((checked: boolean) => {
    setFormData((prev) => ({ ...prev, agreed: checked }))
  }, [])

  return (
    <main className="min-h-screen bg-background p-4">
      {/* Staff PIN Dialog */}
      <Dialog open={showStaffPinDialog} onOpenChange={setShowStaffPinDialog}>
        <DialogContent className="sm:max-w-sm bg-white border-amber-400 border-2">
          <DialogHeader>
            <DialogTitle className="text-amber-600">Staff Login</DialogTitle>
            <DialogDescription className="text-gray-600">
              Enter the staff PIN to access the Sentry Dashboard
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleStaffPinSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="staff-pin" className="text-gray-700">
                PIN Code
              </Label>
              <Input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter PIN"
                value={staffPin}
                onChange={(e) => {
                  setStaffPin(e.target.value)
                  setStaffPinError(false)
                }}
                className="h-12 text-center text-2xl tracking-widest border-amber-300 focus:border-amber-500"
                maxLength={4}
              />
              {staffPinError && <p className="text-sm text-red-500">Incorrect PIN. Please try again.</p>}
            </div>
            <Button type="submit" className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-white font-semibold">
              Unlock
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Privacy Modal */}
      <Dialog open={showPrivacyModal} onOpenChange={setShowPrivacyModal}>
        <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Data Privacy Policy</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              In accordance with the <strong>Data Privacy Act of 2012 (Republic Act No. 10173)</strong>, we are
              committed to protecting your personal information.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Information We Collect:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Full Name</li>
                <li>Age / Date of Birth</li>
                <li>Address (Region, Province, City, Barangay)</li>
                <li>Contact Number</li>
                <li>Email Address</li>
                <li>Photo ID (Required)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Purpose of Collection:</h4>
              <p>Your data is collected solely for visitor registration and security verification purposes.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Data Security:</h4>
              <p>
                Your information is stored securely and will not be shared with third parties without your consent,
                except as required by law.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Your Rights:</h4>
              <p>You have the right to access, correct, or request deletion of your personal data at any time.</p>
            </div>
          </div>
          <Button onClick={() => setShowPrivacyModal(false)} className="w-full mt-4">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      <Dialog open={showDependentModal} onOpenChange={setShowDependentModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Dependent</DialogTitle>
            <DialogDescription>Select the type of dependent you want to add.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1 p-1 bg-muted rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDependentType("minor")
                  setDependentForm({ name: "", date_of_birth: "", age: "" })
                  setDependentIdPhoto(null)
                  setDependentIdPreview(null)
                  setDependentError(null)
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-md text-sm font-medium transition-all ${
                  dependentType === "minor"
                    ? "bg-background text-blue-600 shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Baby className="h-4 w-4" />
                Minor (17 & below)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDependentType("senior")
                  setDependentForm({ name: "", date_of_birth: "", age: "" })
                  setDependentIdPhoto(null)
                  setDependentIdPreview(null)
                  setDependentError(null)
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-md text-sm font-medium transition-all ${
                  dependentType === "senior"
                    ? "bg-background text-purple-600 shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart className="h-4 w-4" />
                Senior (60+)
              </button>
            </div>

            {/* Hidden file input for dependent */}
            <input
              ref={dependentFileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleDependentFileChange}
              className="hidden"
            />

            {dependentError && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{dependentError}</AlertDescription>
              </Alert>
            )}

            {dependentType === "minor" && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Enter the child's details manually. ID scan is optional for minors.
                </p>

                <div className="space-y-2">
                  <Label>Full Name *</Label>
                  <Input
                    placeholder="Child's full name"
                    value={dependentForm.name}
                    onChange={(e) => setDependentForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Date of Birth *</Label>
                  <Input
                    type="date"
                    value={dependentForm.date_of_birth}
                    onChange={handleDependentDOBChange}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>

                {dependentForm.age && (
                  <div
                    className={`p-3 rounded-lg ${Number(dependentForm.age) <= 17 ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
                  >
                    <p className="text-sm flex items-center gap-2">
                      {Number(dependentForm.age) <= 17 ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span className="text-green-700">Age {dependentForm.age} - Valid minor</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <span className="text-red-700">
                            Age {dependentForm.age} - Adults must register individually
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>
            )}

            {dependentType === "senior" && (
              <div className="space-y-4">
                <div className="text-center p-4 border-2 border-dashed rounded-lg bg-purple-50 border-purple-200">
                  <p className="text-sm text-purple-700 mb-3">Valid Government ID required to verify age (60+)</p>

                  <Button
                    type="button"
                    onClick={handleDependentScan}
                    disabled={isScanningDependent}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    {isScanningDependent ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Scanning...
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 h-4 w-4" />
                        SCAN SENIOR ID
                      </>
                    )}
                  </Button>
                </div>

                {dependentIdPreview && (
                  <img
                    src={dependentIdPreview || "/placeholder.svg"}
                    alt="Senior ID"
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                )}

                {/* Fields only enabled after successful scan */}
                <div className="space-y-2">
                  <Label className={!dependentIdPhoto ? "text-muted-foreground" : ""}>Full Name</Label>
                  <Input
                    placeholder="Auto-filled from ID scan"
                    value={dependentForm.name}
                    disabled={true}
                    className={!dependentIdPhoto ? "bg-muted" : "bg-green-50 border-green-300"}
                  />
                </div>

                <div className="space-y-2">
                  <Label className={!dependentIdPhoto ? "text-muted-foreground" : ""}>Date of Birth</Label>
                  <Input
                    type="date"
                    value={dependentForm.date_of_birth}
                    disabled={true}
                    className={!dependentIdPhoto ? "bg-muted" : "bg-green-50 border-green-300"}
                  />
                  <p className="text-xs text-muted-foreground">{/* Additional text for senior */}</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
