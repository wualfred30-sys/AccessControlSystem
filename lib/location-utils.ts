export interface LocationMatch {
  regionCode: string
  regionName: string
  province: string
  city: string
  barangays: string[]
  matchedBarangay?: string
}

export interface PhilippinesData {
  [regionCode: string]: {
    region_name: string
    province_list: {
      [provinceName: string]: {
        municipality_list: {
          [cityName: string]: {
            barangay_list: string[]
          }
        }
      }
    }
  }
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/city of |city/gi, "")
    .replace(/[^\w\s]/g, "")
    .trim()
}

function normalizeBarangay(name: string): string {
  return name
    .toLowerCase()
    .replace(/^(brgy\.?|barangay|bgy\.?|poblacion)\s*/i, "")
    .replace(/[^\w\s]/g, "")
    .trim()
}

export function searchLocationTree(ocrText: string, data: PhilippinesData): LocationMatch | null {
  const normalizedSearch = normalizeText(ocrText)

  for (const [regionCode, region] of Object.entries(data)) {
    for (const [provinceName, province] of Object.entries(region.province_list)) {
      for (const [cityName, city] of Object.entries(province.municipality_list)) {
        const normalizedCity = normalizeText(cityName)

        // Check if city matches
        if (normalizedCity.includes(normalizedSearch) || normalizedSearch.includes(normalizedCity)) {
          return {
            regionCode,
            regionName: region.region_name,
            province: provinceName,
            city: cityName,
            barangays: city.barangay_list,
          }
        }
      }
    }
  }

  return null
}

export function findBarangayInCity(barangayText: string, barangayList: string[]): string | null {
  const normalizedSearch = normalizeBarangay(barangayText)

  // Try exact match first
  let found = barangayList.find((b) => normalizeBarangay(b) === normalizedSearch)
  if (found) return found

  // Try partial match (search term contained in barangay name)
  found = barangayList.find((b) => normalizeBarangay(b).includes(normalizedSearch))
  if (found) return found

  // Try reverse partial match
  found = barangayList.find((b) => normalizedSearch.includes(normalizeBarangay(b)))
  if (found) return found

  // Try matching numbers (e.g., "526" matches "Barangay 526")
  const numberMatch = normalizedSearch.match(/\d+/)
  if (numberMatch) {
    found = barangayList.find((b) => {
      const barangayNumber = b.match(/\d+/)
      return barangayNumber && barangayNumber[0] === numberMatch[0]
    })
    if (found) return found
  }

  return null
}

export function searchFullLocation(
  cityText: string,
  barangayText: string | null,
  data: PhilippinesData,
): LocationMatch | null {
  const locationMatch = searchLocationTree(cityText, data)

  if (locationMatch && barangayText) {
    const matchedBarangay = findBarangayInCity(barangayText, locationMatch.barangays)
    if (matchedBarangay) {
      locationMatch.matchedBarangay = matchedBarangay
    }
  }

  return locationMatch
}
