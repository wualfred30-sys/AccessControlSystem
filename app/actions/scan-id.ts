"use server"

import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"

const IdValidationSchema = z.object({
  valid_id: z
    .boolean()
    .describe(
      "Is this a valid government-issued ID card? Check for official format, holograms, standard ID layout. Return false if it's a random photo, screenshot, or non-ID document.",
    ),
  full_name: z.string().optional().describe("The full name of the person, properly capitalized."),
  date_of_birth: z.string().optional().describe("The date of birth in YYYY-MM-DD format."),
  city_municipality: z.string().optional().describe("The city or municipality name."),
  barangay: z.string().optional().describe("The barangay name or number."),
  raw_address: z.string().optional().describe("The full address text found on the ID."),
})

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
  usedFallback?: boolean
}> {
  try {
    const systemPrompt = `You are an ID Scanner and Validator for a Visitor Registration System.

STEP 1 - VALIDATION:
First, determine if this image shows a VALID GOVERNMENT-ISSUED ID CARD.
Valid IDs include: Philippine Driver's License, National ID, Postal ID, PhilHealth ID, SSS ID, UMID, Voter's ID, PRC ID, Senior Citizen ID, PWD ID, Student ID with school seal.

Signs of a VALID ID:
- Official format with clear layout
- Photo of the person
- Name, birthdate, address visible
- Official seals, logos, or holograms
- Standard ID card dimensions

Signs of an INVALID submission:
- Random photos not of an ID
- Screenshots of social media
- Blurry/unreadable images
- Hand-written documents
- Non-government documents

If NOT a valid ID, set valid_id: false and leave other fields empty.
If it IS a valid ID, set valid_id: true and extract all data.

STEP 2 - EXTRACTION (only if valid_id is true):
Extract these fields:
- full_name: The person's full name, properly capitalized
- date_of_birth: Convert to YYYY-MM-DD format
- city_municipality: The city or municipality name
- barangay: The barangay name or number
- raw_address: The complete address text`

    let result
    let usedFallback = false

    try {
      result = await generateObject({
        model: openai("gpt-4o-mini"),
        schema: IdValidationSchema,
        temperature: 0,
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: "Validate this image and extract ID information if valid." },
              {
                type: "image",
                image: base64Image,
                experimental_providerMetadata: { openai: { imageDetail: "low" } },
              },
            ],
          },
        ],
      })
    } catch (primaryError) {
      console.error("[v0] gpt-4o-mini failed, trying gpt-4o:", primaryError)
      usedFallback = true

      result = await generateObject({
        model: openai("gpt-4o"),
        schema: IdValidationSchema,
        temperature: 0,
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: "Validate this image and extract ID information if valid." },
              {
                type: "image",
                image: base64Image,
                experimental_providerMetadata: { openai: { imageDetail: "low" } },
              },
            ],
          },
        ],
      })
    }

    const { object } = result

    if (!object.valid_id) {
      return {
        success: false,
        error: "Invalid Document: Please scan a valid government-issued ID card.",
        data: {
          valid_id: false,
          full_name: null,
          date_of_birth: null,
          calculated_age: null,
          city_municipality: null,
          barangay: null,
          raw_address: null,
        },
      }
    }

    const calculatedAge = object.date_of_birth ? calculateAge(object.date_of_birth) : null

    return {
      success: true,
      data: {
        valid_id: true,
        full_name: object.full_name || null,
        date_of_birth: object.date_of_birth || null,
        calculated_age: calculatedAge,
        city_municipality: object.city_municipality || null,
        barangay: object.barangay || null,
        raw_address: object.raw_address || null,
      },
      usedFallback,
    }
  } catch (error) {
    console.error("[v0] scanID error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to scan ID",
    }
  }
}
