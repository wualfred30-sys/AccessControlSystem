"use server"

import OpenAI from "openai"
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
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    let imageUrl: string
    if (base64Image.startsWith("data:")) {
      // Already a data URL, use as-is
      imageUrl = base64Image
    } else {
      // Raw base64, add prefix
      imageUrl = `data:image/jpeg;base64,${base64Image}`
    }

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
- raw_address: The complete address text

Return valid JSON that matches this structure.`

    let result
    const usedFallback = false

    try {
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        max_tokens: 1024,
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Validate this image and extract ID information if valid. Return ONLY valid JSON with these fields: valid_id (boolean), full_name (string or null), date_of_birth (string in YYYY-MM-DD format or null), city_municipality (string or null), barangay (string or null), raw_address (string or null).",
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
      })

      const textContent = response.choices[0]?.message?.content
      if (!textContent) {
        throw new Error("No text response from OpenAI")
      }

      const jsonMatch = textContent.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error("Could not parse JSON from response")
      }

      const parsedData = JSON.parse(jsonMatch[0])
      result = {
        valid_id: parsedData.valid_id ?? false,
        full_name: parsedData.full_name ?? undefined,
        date_of_birth: parsedData.date_of_birth ?? undefined,
        city_municipality: parsedData.city_municipality ?? undefined,
        barangay: parsedData.barangay ?? undefined,
        raw_address: parsedData.raw_address ?? undefined,
      }
    } catch (primaryError) {
      console.error("[v0] OpenAI API error:", primaryError)
      throw primaryError
    }

    if (!result.valid_id) {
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

    const calculatedAge = result.date_of_birth ? calculateAge(result.date_of_birth) : null

    return {
      success: true,
      data: {
        valid_id: true,
        full_name: result.full_name || null,
        date_of_birth: result.date_of_birth || null,
        calculated_age: calculatedAge,
        city_municipality: result.city_municipality || null,
        barangay: result.barangay || null,
        raw_address: result.raw_address || null,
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
