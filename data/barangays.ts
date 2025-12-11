// Mabalacat City Barangays - Easy to update and extend
export const MABALACAT_BARANGAYS = [
  "Atlu-Bola",
  "Bical",
  "Bundagul",
  "Cacutud",
  "Calumpang",
  "Camachiles",
  "Dapdap",
  "Dau",
  "Dolores",
  "Duquit",
  "Lakandula",
  "Mabiga",
  "Macapagal Village",
  "Mamatitang",
  "Mangalit",
  "Marcos Village",
  "Mawaque",
  "Paralayunan",
  "Poblacion",
  "San Francisco",
  "San Joaquin",
  "Santa Ines",
  "Santa Maria",
  "Santo Rosario",
  "Sapang Balen",
  "Sapang Biabas",
  "Tabun",
] as const

export type Barangay = (typeof MABALACAT_BARANGAYS)[number]

// Helper to check if a string is a valid barangay
export function isValidBarangay(value: string): value is Barangay {
  return MABALACAT_BARANGAYS.includes(value as Barangay)
}

// Helper to find matching barangay (case-insensitive, partial match)
export function findMatchingBarangay(searchText: string): Barangay | null {
  const normalized = searchText.toLowerCase().trim()

  // Exact match first
  const exactMatch = MABALACAT_BARANGAYS.find((b) => b.toLowerCase() === normalized)
  if (exactMatch) return exactMatch

  // Partial match
  const partialMatch = MABALACAT_BARANGAYS.find(
    (b) => b.toLowerCase().includes(normalized) || normalized.includes(b.toLowerCase()),
  )
  return partialMatch || null
}
