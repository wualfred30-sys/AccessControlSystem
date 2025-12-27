"use server"

export type IdScanResult = {
  valid_id: boolean
  full_name: string | null
  date_of_birth: string | null
  calculated_age: number | null
  city_municipality: string | null
  barangay: string | null
  raw_address: string | null
}

function calculateAge(birthDateStr: string): number | null {
  try {
    const birthDate = new Date(birthDateStr)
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

export async function scanID(base64Image: string): Promise<{
  success: boolean
  data?: IdScanResult
  error?: string
}> {
  try {
    if (!base64Image || base64Image.length < 100) {
      return {
        success: false,
        error: "No image provided. Please take a photo of your ID.",
      }
    }

    // Return success with empty data - user will fill form manually
    return {
      success: true,
      data: {
        valid_id: true,
        full_name: null,
        date_of_birth: null,
        calculated_age: null,
        city_municipality: null,
        barangay: null,
        raw_address: null,
      },
    }
  } catch (error) {
    console.error("[v0] scanID error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to capture ID photo",
    }
  }
}
