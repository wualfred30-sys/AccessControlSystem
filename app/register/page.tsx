"use client"

import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  UserPlus,
  Camera,
  Loader2,
  AlertTriangle,
  Users,
  UserCheck,
  X,
  Baby,
  Heart,
  CheckCircle2,
  Plus,
  Lock,
  Globe,
} from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectSeparator } from "@/components/ui/select"
import { scanID } from "@/app/actions/scan-id"
import { LocationSelector } from "@/components/location-selector"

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
      setScanProgress("Validating ID...")
      setScanStartTime(Date.now()) // Set scan start time for progressive messages
      setScanProgress("Uploading image...") // Initial progressive message

      const result = await scanID(compressedBase64)

      if (!result.success || !result.data?.valid_id) {
        setInvalidIdError(result.error || "Invalid Document: Please scan a valid government-issued ID card.")
        setIdPhotoFile(null)
        setIdPhotoPreview(null)
        // Clear form fields
        setFormData((prev) => ({
          ...prev,
          tenant_name: "",
          age: "",
          date_of_birth: "",
          street: "",
        }))
        setOcrCity(undefined)
        setOcrBarangay(undefined)
        return
      }

      if (result.data) {
        const { full_name, calculated_age, date_of_birth, city_municipality, barangay, raw_address } = result.data

        if (calculated_age !== null && calculated_age <= 17) {
          setIsMinor(true)
        } else {
          setIsMinor(false)
        }

        // Check for senior dependent
        if (calculated_age !== null && calculated_age >= 60) {
          // Could be a dependent senior
        }

        setFormData((prev) => ({
          ...prev,
          tenant_name: full_name || prev.tenant_name,
          age: calculated_age ? calculated_age.toString() : prev.age,
          date_of_birth: date_of_birth || prev.date_of_birth,
          street: raw_address || prev.street,
        }))

        // Check for returning visitor
        if (full_name) {
          checkReturningVisitor(full_name, date_of_birth || "")
        }

        if (city_municipality) {
          setScanProgress("Looking up city...")
          setOcrCity(city_municipality)
        }

        if (barangay) {
          setOcrBarangay(barangay)
        }

        if (!full_name && !calculated_age && !city_municipality) {
          setError("Could not extract data from ID. Please fill in manually.")
        }

        setIdScanned(true)
      }
    } catch (err) {
      console.error("[v0] Scan Error:", err)
      setError("Failed to scan ID. Please fill in manually.")
    } finally {
      setIsCompressing(false)
      setIsScanning(false)
      setScanProgress("")
      setScanStartTime(null) // Clear scan start time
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
                  <p className="text-xs text-muted-foreground">
                    Date of birth is auto-filled from ID scan for verification.
                  </p>
                </div>

                {dependentForm.age && dependentIdPhoto && (
                  <div
                    className={`p-3 rounded-lg ${Number(dependentForm.age) >= 60 ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
                  >
                    <p className="text-sm flex items-center gap-2">
                      {Number(dependentForm.age) >= 60 ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span className="text-green-700">Age {dependentForm.age} - Verified senior</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <span className="text-red-700">Age {dependentForm.age} - Seniors must be 60+</span>
                        </>
                      )}
                    </p>
                  </div>
                )}

                {!dependentIdPhoto && (
                  <p className="text-sm text-center text-muted-foreground">
                    Scan the senior's ID to verify their age and auto-fill details.
                  </p>
                )}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDependentModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAddDependent}
              disabled={
                (dependentType === "senior" && !dependentIdPhoto) ||
                (dependentType === "minor" &&
                  (!dependentForm.name || !dependentForm.date_of_birth || Number(dependentForm.age) > 17)) ||
                (dependentType === "senior" && Number(dependentForm.age) < 60)
              }
            >
              {dependentType === "minor" ? "Add Minor" : "Confirm Senior Dependent"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Loading Overlays */}
      {isCompressing && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card p-8 rounded-2xl shadow-lg text-center space-y-4 max-w-xs mx-4">
            <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
            <div>
              <p className="text-lg font-semibold">Optimizing Image</p>
              <p className="text-sm text-muted-foreground mt-1">Compressing for faster upload...</p>
            </div>
          </div>
        </div>
      )}

      {isScanning && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card p-8 rounded-2xl shadow-lg text-center space-y-4 max-w-xs mx-4">
            <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
            <div>
              <p className="text-lg font-semibold">Scanning ID</p>
              <p className="text-sm text-muted-foreground mt-1">{scanProgress || "Please wait..."}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto rounded-full bg-amber-500 p-4 w-fit mb-2">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Register Visitor</CardTitle>
            <CardDescription>Scan your government ID to register</CardDescription>
          </CardHeader>
          <CardContent>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />

            {invalidIdError && (
              <Alert variant="destructive" className="mb-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Invalid Document</AlertTitle>
                <AlertDescription>{invalidIdError}</AlertDescription>
              </Alert>
            )}

            {isReturningVisitor && (
              <Alert className="mb-4 border-blue-500 bg-blue-50">
                <UserCheck className="h-4 w-4 text-blue-600" />
                <AlertTitle className="text-blue-800">Welcome Back!</AlertTitle>
                <AlertDescription className="text-blue-700">
                  This is visit #{visitCount + 1}. Please complete your contact details to proceed.
                </AlertDescription>
              </Alert>
            )}

            {isMinor && (
              <Alert className="mb-4 border-orange-500 bg-orange-50">
                <Users className="h-4 w-4 text-orange-600" />
                <AlertTitle className="text-orange-800">Guardian Required</AlertTitle>
                <AlertDescription className="text-orange-700">
                  Visitors under 18 must be accompanied by an adult. Please select an accompanying adult below.
                </AlertDescription>
              </Alert>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={handleScanId}
              disabled={isScanning || isCompressing}
              className="w-full h-14 text-lg mb-6 border-dashed border-2 bg-transparent"
            >
              {isCompressing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Optimizing Image...
                </>
              ) : isScanning ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Scanning ID...
                </>
              ) : (
                <>
                  <Camera className="mr-2 h-5 w-5" />
                  Scan ID (Required)
                </>
              )}
            </Button>

            {idPhotoPreview && (
              <div className="mb-6">
                <Label className="text-base mb-2 block">
                  ID Photo <span className="text-destructive">*</span>
                </Label>
                <img
                  src={idPhotoPreview || "/placeholder.svg"}
                  alt="ID Preview"
                  className="w-full h-40 object-cover rounded-lg border"
                />
              </div>
            )}

            {!idPhotoFile && !idPhotoPreview && (
              <p className="text-sm text-muted-foreground text-center mb-6">
                Please scan a valid government ID to continue
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tenant_name" className="text-base">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="tenant_name"
                  name="tenant_name"
                  placeholder="Juan Dela Cruz"
                  value={formData.tenant_name}
                  onChange={handleChange}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="text-base">
                  Age <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="border-t pt-4 mt-4">
                <Label className="text-base font-semibold mb-3 block">
                  Address <span className="text-destructive">*</span>
                </Label>
                <LocationSelector
                  onLocationChange={handleLocationChange}
                  initialCity={ocrCity}
                  initialBarangay={ocrBarangay}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="street" className="text-base">
                  Street / House No. <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="street"
                  name="street"
                  placeholder="123 Main St."
                  value={formData.street}
                  onChange={handleChange}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <Checkbox
                    id="isForeignVisitor"
                    checked={isForeignVisitor}
                    onCheckedChange={(checked) => {
                      setIsForeignVisitor(checked === true)
                      if (!checked) {
                        setCountryOfOrigin("")
                        setIsMerchant(false)
                      }
                    }}
                  />
                  <Label
                    htmlFor="isForeignVisitor"
                    className="text-sm font-medium text-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                    Foreign Visitor (Non-Filipino)
                  </Label>
                </div>

                {isForeignVisitor && (
                  <div className="space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <Label htmlFor="countryOfOrigin" className="text-sm font-medium">
                      Country of Origin <span className="text-destructive">*</span>
                    </Label>
                    <Select value={countryOfOrigin} onValueChange={setCountryOfOrigin}>
                      <SelectTrigger className="h-12 text-base">
                        <SelectValue placeholder="Select country..." />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) =>
                          country === "---" ? (
                            <SelectSeparator key="separator" />
                          ) : country === "-- Select Country --" ? null : (
                            <SelectItem key={country} value={country}>
                              <span className="flex items-center gap-2">
                                {middleEastCountries.includes(country) && (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-4 h-4 text-amber-600"
                                  >
                                    <path d="M12 2.5c1.5 0 2.9.4 4.1 1.1l-.7 1.4C14.3 4.4 13.2 4 12 4c-3.9 0-7 3.1-7 7 0 1.2.3 2.3.8 3.3l-1.5.6C3.5 13.6 3 12.3 3 11c0-5 4-9 9-9zm7.2 3.7l1.4-.7C21.6 7.1 22 8.5 22 10c0 5-4 9-9 9-1.3 0-2.6-.3-3.7-.8l.6-1.5c.9.4 1.9.7 3.1.7 3.9 0 7-3.1 7-7 0-1.2-.3-2.3-.8-3.2zM12 7l1.5 3.1 3.5.5-2.5 2.4.6 3.5L12 14.8l-3.1 1.7.6-3.5-2.5-2.4 3.5-.5L12 7z" />
                                  </svg>
                                )}
                                {country}
                              </span>
                            </SelectItem>
                          ),
                        )}
                      </SelectContent>
                    </Select>
                    {isMerchant && (
                      <p className="text-xs text-amber-700 flex items-center gap-1 mt-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-3 h-3"
                        >
                          <path d="M12 2.5c1.5 0 2.9.4 4.1 1.1l-.7 1.4C14.3 4.4 13.2 4 12 4c-3.9 0-7 3.1-7 7 0 1.2.3 2.3.8 3.3l-1.5.6C3.5 13.6 3 12.3 3 11c0-5 4-9 9-9zm7.2 3.7l1.4-.7C21.6 7.1 22 8.5 22 10c0 5-4 9-9 9-1.3 0-2.6-.3-3.7-.8l.6-1.5c.9.4 1.9.7 3.1.7 3.9 0 7-3.1 7-7 0-1.2-.3-2.3-.8-3.2zM12 7l1.5 3.1 3.5.5-2.5 2.4.6 3.5L12 14.8l-3.1 1.7.6-3.5-2.5-2.4 3.5-.5L12 7z" />
                        </svg>
                        Auto-flagged as Middle East Merchant
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className={`text-base ${emailRequired ? "text-red-600" : ""}`}>
                  Email Address{" "}
                  {emailRequired && <span className="text-destructive">* (Required for returning visitors)</span>}
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="juan@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required={emailRequired}
                  className={`h-12 text-base ${emailRequired && !formData.email ? "border-red-500" : ""}`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact_number" className={`text-base ${phoneRequired ? "text-red-600" : ""}`}>
                  Contact Number{" "}
                  {phoneRequired && <span className="text-destructive">* (Required for returning visitors)</span>}
                </Label>
                <Input
                  id="contact_number"
                  name="contact_number"
                  type="tel"
                  placeholder="09123456789"
                  value={formData.contact_number}
                  onChange={handleChange}
                  required={phoneRequired}
                  className={`h-12 text-base ${phoneRequired && !formData.contact_number ? "border-red-500" : ""}`}
                />
              </div>

              {isMinor && (
                <div className="space-y-2 p-4 border-2 border-orange-300 rounded-lg bg-orange-50">
                  <Label htmlFor="guardian" className="text-base text-orange-800">
                    Accompanying Adult <span className="text-destructive">*</span>
                  </Label>
                  <Select value={guardianId} onValueChange={setGuardianId}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select an accompanying adult..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableGuardians.map((guardian) => (
                        <SelectItem key={guardian.id} value={guardian.id}>
                          {guardian.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-orange-700">
                    The selected adult must be registered and present at the venue.
                  </p>
                </div>
              )}

              {formData.age && Number.parseInt(formData.age) >= 60 && (
                <div className="flex items-start space-x-3 pt-2 p-4 border rounded-lg bg-blue-50">
                  <Checkbox
                    id="dependent"
                    checked={isDependent}
                    onCheckedChange={(checked) => setIsDependent(checked === true)}
                    className="mt-0.5"
                  />
                  <Label htmlFor="dependent" className="text-sm font-normal leading-relaxed text-blue-800">
                    Register as Dependent (Senior) - Link to a primary account holder
                  </Label>
                </div>
              )}

              <div className="border-t pt-4 mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="h-5 w-5 text-primary" />
                  <Label className="text-base font-semibold">Accompanying Dependents</Label>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  Minors (17 & below) must be accompanied by an adult. Seniors (60+) may also be registered as
                  dependents.
                  <strong className="text-foreground"> ID verification is mandatory for Seniors</strong>, but optional
                  for Minors.
                </p>

                {!canAddDependents && (
                  <div className="p-3 rounded-lg bg-muted text-sm text-muted-foreground text-center mb-4">
                    {!idScanned
                      ? "Please scan your ID first to register dependents."
                      : isMinor
                        ? "Minors cannot register dependents. An adult must register you."
                        : Number.parseInt(formData.age || "0") >= 60
                          ? "Seniors may register as dependents of another adult, or register independently."
                          : "Please complete your registration to add dependents."}
                  </div>
                )}

                {/* Dependents List */}
                {dependents.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {dependents.map((dep, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          dep.type === "minor" ? "bg-blue-50 border-blue-200" : "bg-purple-50 border-purple-200"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {dep.type === "minor" ? (
                            <Baby className="h-4 w-4 text-blue-500" />
                          ) : (
                            <Heart className="h-4 w-4 text-purple-500" />
                          )}
                          <div>
                            <p className="font-medium text-sm">{dep.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {dep.age} years old • {dep.type === "minor" ? "Minor" : "Senior"}
                            </p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeDependent(index)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openDependentModal("minor")}
                    disabled={!canAddDependents}
                    className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Minor
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openDependentModal("senior")}
                    disabled={!canAddDependents}
                    className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50 disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Senior
                  </Button>
                </div>
              </div>

              {error && <p className="text-sm text-destructive text-center">{error}</p>}

              <div className="flex items-start space-x-3 pt-2">
                <Checkbox
                  id="privacy"
                  checked={privacyAgreed}
                  onCheckedChange={(checked) => setPrivacyAgreed(checked === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="privacy" className="text-sm font-normal leading-relaxed">
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(true)}
                    className="text-primary underline hover:no-underline"
                  >
                    Data Privacy Policy
                  </button>{" "}
                  <span className="text-destructive">*</span>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold"
                disabled={isLoading || !isFormValid}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Registering...
                  </>
                ) : isReturningVisitor ? (
                  "Update & Check In"
                ) : (
                  "Register Visitor"
                )}
              </Button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowStaffPinDialog(true)}
                  className="text-xs text-gray-400 hover:text-amber-600 transition-colors inline-flex items-center gap-1"
                >
                  <Lock className="h-3 w-3" />
                  Staff?
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
