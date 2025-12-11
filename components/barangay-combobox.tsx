"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface BarangayOption {
  value: string
  label: string
  municipality: string
  province: string
  region: string
}

interface BarangayComboboxProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  className?: string
}

function useBarangays() {
  const [barangays, setBarangays] = React.useState<BarangayOption[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    async function loadBarangays() {
      try {
        const response = await fetch("/luzon_barangays.json")
        if (!response.ok) throw new Error("Failed to load barangays")

        const data = await response.json()
        const options: BarangayOption[] = []

        // Flatten the nested structure
        for (const region of data.regions) {
          for (const province of region.provinces) {
            for (const municipality of province.municipalities) {
              for (const barangay of municipality.barangays) {
                options.push({
                  value: barangay,
                  label: barangay,
                  municipality: municipality.name,
                  province: province.name,
                  region: region.name,
                })
              }
            }
          }
        }

        // Sort alphabetically by barangay name
        options.sort((a, b) => a.label.localeCompare(b.label))
        setBarangays(options)
      } catch (err) {
        console.error("[v0] Failed to load barangays:", err)
        setError(err instanceof Error ? err.message : "Failed to load barangays")
      } finally {
        setIsLoading(false)
      }
    }

    loadBarangays()
  }, [])

  return { barangays, isLoading, error }
}

export function BarangayCombobox({
  value,
  onValueChange,
  placeholder = "Search barangay...",
  className,
}: BarangayComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const { barangays, isLoading, error } = useBarangays()

  const filteredBarangays = React.useMemo(() => {
    if (!searchQuery) return barangays.slice(0, 50)

    const query = searchQuery.toLowerCase()
    return barangays
      .filter(
        (b) =>
          b.label.toLowerCase().includes(query) ||
          b.municipality.toLowerCase().includes(query) ||
          b.province.toLowerCase().includes(query),
      )
      .slice(0, 50)
  }, [barangays, searchQuery])

  const selectedBarangay = React.useMemo(() => {
    return barangays.find((b) => b.value === value)
  }, [barangays, value])

  if (error) {
    return (
      <Button variant="outline" disabled className={cn("w-full justify-between h-12 text-base font-normal", className)}>
        <span className="text-destructive">Failed to load barangays</span>
      </Button>
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={isLoading}
          className={cn("w-full justify-between h-12 text-base font-normal", className)}
        >
          {isLoading ? (
            <span className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading barangays...
            </span>
          ) : selectedBarangay ? (
            <span className="truncate text-left">
              {selectedBarangay.label}
              <span className="text-muted-foreground text-sm ml-1">({selectedBarangay.municipality})</span>
            </span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Type to search..."
            className="h-10"
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            <CommandEmpty>{searchQuery ? "No barangay found." : "Type to search barangays..."}</CommandEmpty>
            <CommandGroup>
              {filteredBarangays.map((barangay, index) => (
                <CommandItem
                  key={`${barangay.value}-${barangay.municipality}-${index}`}
                  value={barangay.value}
                  onSelect={() => {
                    onValueChange(barangay.value)
                    setOpen(false)
                    setSearchQuery("")
                  }}
                >
                  <Check className={cn("mr-2 h-4 w-4", value === barangay.value ? "opacity-100" : "opacity-0")} />
                  <div className="flex flex-col">
                    <span>{barangay.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {barangay.municipality}, {barangay.province}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function normalizeBarangayName(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      // Remove common prefixes
      .replace(/^(brgy\.?|barangay|bgy\.?)\s*/i, "")
      // Remove punctuation
      .replace(/[.,;:'"]/g, "")
      // Normalize multiple spaces
      .replace(/\s+/g, " ")
      .trim()
  )
}

export async function findMatchingBarangayAsync(
  searchText: string,
  rawAddress?: string | null,
): Promise<string | null> {
  try {
    const response = await fetch("/luzon_barangays.json")
    if (!response.ok) return null

    const data = await response.json()

    // Collect all barangays for searching
    const allBarangays: string[] = []
    for (const region of data.regions) {
      for (const province of region.provinces) {
        for (const municipality of province.municipalities) {
          for (const barangay of municipality.barangays) {
            allBarangays.push(barangay)
          }
        }
      }
    }

    // Normalize the search text
    const normalizedSearch = normalizeBarangayName(searchText)

    // 1. Try exact match first (case-insensitive)
    for (const barangay of allBarangays) {
      if (barangay.toLowerCase() === normalizedSearch) {
        return barangay
      }
    }

    // 2. Try normalized match (handles "Brgy. San Jose" -> "San Jose")
    for (const barangay of allBarangays) {
      const normalizedBarangay = normalizeBarangayName(barangay)
      if (normalizedBarangay === normalizedSearch) {
        return barangay
      }
    }

    // 3. Try partial match on the search text
    for (const barangay of allBarangays) {
      const normalizedBarangay = normalizeBarangayName(barangay)
      if (normalizedSearch.includes(normalizedBarangay) || normalizedBarangay.includes(normalizedSearch)) {
        return barangay
      }
    }

    // 4. If raw address is provided, search through it for any barangay name
    if (rawAddress) {
      const normalizedAddress = normalizeBarangayName(rawAddress)
      const addressWords = normalizedAddress.split(/[\s,]+/)

      // Try to find any barangay name within the address
      for (const barangay of allBarangays) {
        const normalizedBarangay = normalizeBarangayName(barangay)
        const barangayWords = normalizedBarangay.split(" ")

        // Check if all words of the barangay name appear in sequence in the address
        if (barangayWords.length === 1) {
          if (addressWords.includes(normalizedBarangay)) {
            return barangay
          }
        } else {
          // Multi-word barangay (e.g., "San Francisco", "Sapang Balen")
          if (normalizedAddress.includes(normalizedBarangay)) {
            return barangay
          }
        }
      }
    }

    return null
  } catch (err) {
    console.error("[v0] Error finding barangay match:", err)
    return null
  }
}
