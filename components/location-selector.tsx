"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { type PhilippinesData, findBarangayInCity } from "@/lib/location-utils"

interface FlatCity {
  cityName: string
  province: string
  regionCode: string
  regionName: string
  barangays: string[]
  displayLabel: string // "Mabalacat, Pampanga"
}

interface LocationSelectorProps {
  onLocationChange: (location: {
    region: string
    province: string
    cityMunicipality: string
    barangay: string
  }) => void
  initialCity?: string
  initialBarangay?: string
}

export function LocationSelector({ onLocationChange, initialCity, initialBarangay }: LocationSelectorProps) {
  const [isLoading, setIsLoading] = React.useState(true)

  const [allCities, setAllCities] = React.useState<FlatCity[]>([])

  // Selection states
  const [selectedCity, setSelectedCity] = React.useState<FlatCity | null>(null)
  const [selectedBarangay, setSelectedBarangay] = React.useState<string>("")

  // Popover open states
  const [cityOpen, setCityOpen] = React.useState(false)
  const [barangayOpen, setBarangayOpen] = React.useState(false)

  // Search states
  const [citySearch, setCitySearch] = React.useState("")
  const [barangaySearch, setBarangaySearch] = React.useState("")

  React.useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("/philippines_full.json")
        const data: PhilippinesData = await response.json()

        // Flatten the nested structure into a searchable city list
        const cities: FlatCity[] = []
        for (const [regionCode, region] of Object.entries(data)) {
          for (const [provinceName, province] of Object.entries(region.province_list)) {
            for (const [cityName, city] of Object.entries(province.municipality_list)) {
              cities.push({
                cityName,
                province: provinceName,
                regionCode,
                regionName: region.region_name,
                barangays: city.barangay_list,
                displayLabel: `${cityName}, ${provinceName}`,
              })
            }
          }
        }
        setAllCities(cities)
      } catch (err) {
        console.error("[v0] Failed to load philippines_full.json:", err)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  React.useEffect(() => {
    if (!initialCity || allCities.length === 0) return

    console.log("[v0] OCR City received:", initialCity, "Barangay:", initialBarangay)

    // Search for city match (case-insensitive, partial match)
    const normalizedSearch = initialCity
      .toLowerCase()
      .replace(/city of |city/gi, "")
      .trim()
    const matchedCity = allCities.find((c) => {
      const normalizedCity = c.cityName
        .toLowerCase()
        .replace(/city of |city/gi, "")
        .trim()
      return normalizedCity.includes(normalizedSearch) || normalizedSearch.includes(normalizedCity)
    })

    if (matchedCity) {
      console.log("[v0] Found city match:", matchedCity.cityName)
      setSelectedCity(matchedCity)

      // If we have a barangay from OCR, find it in the list
      if (initialBarangay) {
        const matchedBarangay = findBarangayInCity(initialBarangay, matchedCity.barangays)
        if (matchedBarangay) {
          console.log("[v0] Found barangay match:", matchedBarangay)
          setSelectedBarangay(matchedBarangay)
        }
      }
    } else {
      console.log("[v0] No city match found for:", initialCity)
    }
  }, [initialCity, initialBarangay, allCities])

  React.useEffect(() => {
    onLocationChange({
      region: selectedCity?.regionName || "",
      province: selectedCity?.province || "",
      cityMunicipality: selectedCity?.cityName || "",
      barangay: selectedBarangay,
    })
  }, [selectedCity, selectedBarangay, onLocationChange])

  // Filter cities based on search
  const filteredCities = React.useMemo(() => {
    if (!citySearch) return allCities.slice(0, 50)
    const search = citySearch.toLowerCase()
    return allCities.filter((c) => c.displayLabel.toLowerCase().includes(search)).slice(0, 50)
  }, [allCities, citySearch])

  // Filter barangays based on search
  const filteredBarangays = React.useMemo(() => {
    if (!selectedCity) return []
    if (!barangaySearch) return selectedCity.barangays.slice(0, 100)
    const search = barangaySearch.toLowerCase()
    return selectedCity.barangays.filter((b) => b.toLowerCase().includes(search)).slice(0, 100)
  }, [selectedCity, barangaySearch])

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground p-4">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading location data...</span>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-base">City / Municipality</Label>
        <Popover open={cityOpen} onOpenChange={setCityOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className="w-full justify-between h-12 text-base font-normal bg-transparent"
            >
              {selectedCity ? (
                selectedCity.displayLabel
              ) : (
                <span className="text-muted-foreground">Search city (e.g. Mabalacat)...</span>
              )}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
            <Command shouldFilter={false}>
              <CommandInput
                placeholder="Type to search city..."
                className="h-10"
                value={citySearch}
                onValueChange={setCitySearch}
              />
              <CommandList>
                <CommandEmpty>
                  {citySearch ? "No city found." : `${allCities.length} cities available. Type to search...`}
                </CommandEmpty>
                <CommandGroup>
                  {filteredCities.map((city) => (
                    <CommandItem
                      key={`${city.regionCode}-${city.province}-${city.cityName}`}
                      value={city.displayLabel}
                      onSelect={() => {
                        setSelectedCity(city)
                        setSelectedBarangay("") // Reset barangay when city changes
                        setCityOpen(false)
                        setCitySearch("")
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedCity?.cityName === city.cityName && selectedCity?.province === city.province
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                      <div className="flex flex-col">
                        <span>{city.cityName}</span>
                        <span className="text-xs text-muted-foreground">
                          {city.province}, {city.regionName}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {selectedCity && (
          <p className="text-xs text-muted-foreground mt-1">
            Region: {selectedCity.regionName} • Province: {selectedCity.province}
          </p>
        )}
      </div>

      {/* Barangay Selector - only shown after city is selected */}
      {selectedCity && (
        <div className="space-y-2">
          <Label className="text-base">Barangay</Label>
          <Popover open={barangayOpen} onOpenChange={setBarangayOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between h-12 text-base font-normal bg-transparent"
              >
                {selectedBarangay || <span className="text-muted-foreground">Search barangay...</span>}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Type to search (e.g. Dapdap)..."
                  className="h-10"
                  value={barangaySearch}
                  onValueChange={setBarangaySearch}
                />
                <CommandList>
                  <CommandEmpty>
                    {barangaySearch
                      ? "No barangay found."
                      : `${selectedCity.barangays.length} barangays available. Type to search...`}
                  </CommandEmpty>
                  <CommandGroup>
                    {filteredBarangays.map((barangay) => (
                      <CommandItem
                        key={barangay}
                        value={barangay}
                        onSelect={() => {
                          setSelectedBarangay(barangay)
                          setBarangayOpen(false)
                          setBarangaySearch("")
                        }}
                      >
                        <Check
                          className={cn("mr-2 h-4 w-4", selectedBarangay === barangay ? "opacity-100" : "opacity-0")}
                        />
                        {barangay}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  )
}
