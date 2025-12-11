"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Tenant } from "@/types/tenant"

export default function IDSearchPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsLoading(true)
    const supabase = createClient()

    const { data, error } = await supabase
      .from("tenants")
      .select("*")
      .or(`tenant_name.ilike.%${searchQuery}%,stall_name.ilike.%${searchQuery}%,stall_number.ilike.%${searchQuery}%`)
      .eq("status", "active")

    if (!error && data) {
      setTenants(data)
    }
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-background p-4">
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
            <CardTitle className="text-2xl">Find Your ID</CardTitle>
            <CardDescription>Search by name, stall name, or stall number</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="search" className="text-base">
                  Search
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="search"
                    placeholder="Enter name or stall info"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 text-base"
                  />
                  <Button type="submit" size="icon" className="h-12 w-12" disabled={isLoading}>
                    <Search className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </form>

            {tenants.length > 0 && (
              <div className="mt-6 space-y-3">
                <p className="text-sm text-muted-foreground">Found {tenants.length} tenant(s)</p>
                {tenants.map((tenant) => (
                  <Link key={tenant.id} href={`/id/${tenant.id}`} className="block">
                    <Card className="hover:bg-accent transition-colors cursor-pointer">
                      <CardContent className="p-4">
                        <p className="font-semibold text-foreground">{tenant.tenant_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {tenant.stall_name} - {tenant.stall_number}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
