"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import {
  ArrowLeft,
  Camera,
  RefreshCw,
  Search,
  Download,
  Filter,
  Users,
  MapPin,
  BarChart3,
  Trash2,
  Eye,
  X,
  User,
  Calendar,
  Phone,
  UserCheck,
} from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import QRCode from "react-qr-code"
import type { Tenant } from "@/types/tenant"

const QrScanner = dynamic(() => import("@/components/qr-scanner"), {
  ssr: false,
  loading: () => (
    <div className="aspect-square bg-muted rounded-xl flex items-center justify-center">
      <p className="text-muted-foreground">Loading camera...</p>
    </div>
  ),
})

type ScanResult =
  | { status: "idle" }
  | { status: "scanning" }
  | { status: "granted"; tenant: Tenant }
  | { status: "denied" }

interface Analytics {
  totalToday: number
  totalAllTime: number
  barangayBreakdown: { barangay: string; count: number }[]
}

export default function SentryDashboard() {
  const [scanResult, setScanResult] = useState<ScanResult>({ status: "idle" })
  const [visitors, setVisitors] = useState<Tenant[]>([])
  const [filteredVisitors, setFilteredVisitors] = useState<Tenant[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<"all" | "resident" | "non-resident" | "merchant">("all")
  const [isLoadingVisitors, setIsLoadingVisitors] = useState(true)
  const [analytics, setAnalytics] = useState<Analytics>({ totalToday: 0, totalAllTime: 0, barangayBreakdown: [] })
  const [deleteToast, setDeleteToast] = useState<string | null>(null)
  const [selectedVisitor, setSelectedVisitor] = useState<Tenant | null>(null)
  const [selectedVisitorDependents, setSelectedVisitorDependents] = useState<Tenant[]>([])
  const [selectedVisitorGuardian, setSelectedVisitorGuardian] = useState<Tenant | null>(null)
  const [totalAllTimeCount, setTotalAllTimeCount] = useState<number>(0)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)
  const PAGE_SIZE = 100

  useEffect(() => {
    fetchVisitors(0, true)
  }, [])

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore && !isLoadingVisitors) {
          loadMoreVisitors()
        }
      },
      { threshold: 0.1 },
    )

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current)
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [hasMore, isLoadingMore, isLoadingVisitors, page])

  useEffect(() => {
    let filtered = visitors

    if (searchQuery) {
      filtered = filtered.filter((v) => v.tenant_name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    if (filterType === "resident") {
      filtered = filtered.filter((v) => v.is_resident === true)
    } else if (filterType === "non-resident") {
      filtered = filtered.filter((v) => v.is_resident !== true)
    } else if (filterType === "merchant") {
      filtered = filtered.filter((v) => v.is_merchant === true)
    }

    setFilteredVisitors(filtered)
  }, [visitors, searchQuery, filterType])

  useEffect(() => {
    const fetchTodayAnalytics = async () => {
      const supabase = createClient()
      const today = new Date()
      const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      const startOfTomorrow = new Date(startOfToday)
      startOfTomorrow.setDate(startOfTomorrow.getDate() + 1)

      // Fetch total count for today
      const { count: todayCount, error: countError } = await supabase
        .from("tenants")
        .select("*", { count: "exact", head: true })
        .gte("created_at", startOfToday.toISOString())
        .lt("created_at", startOfTomorrow.toISOString())

      // Fetch barangay breakdown for today
      const { data: barangayData, error: barangayError } = await supabase
        .from("tenants")
        .select("barangay")
        .gte("created_at", startOfToday.toISOString())
        .lt("created_at", startOfTomorrow.toISOString())

      const barangayCounts: Record<string, number> = {}
      barangayData?.forEach((v) => {
        const brgy = v.barangay || "Unknown"
        barangayCounts[brgy] = (barangayCounts[brgy] || 0) + 1
      })

      const barangayBreakdown = Object.entries(barangayCounts)
        .map(([barangay, count]) => ({ barangay, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)

      setAnalytics({
        totalToday: todayCount || 0,
        totalAllTime: totalAllTimeCount,
        barangayBreakdown,
      })
    }

    fetchTodayAnalytics()
  }, [totalAllTimeCount])

  useEffect(() => {
    if (!selectedVisitor) {
      setSelectedVisitorDependents([])
      setSelectedVisitorGuardian(null)
      return
    }

    const fetchRelatedVisitors = async () => {
      const supabase = createClient()

      // Fetch dependents
      const { data: deps } = await supabase.from("tenants").select("*").eq("guardian_id", selectedVisitor.id)
      setSelectedVisitorDependents(deps || [])

      // Fetch guardian if dependent
      if (selectedVisitor.guardian_id) {
        const { data: guard } = await supabase
          .from("tenants")
          .select("*")
          .eq("id", selectedVisitor.guardian_id)
          .maybeSingle()
        setSelectedVisitorGuardian(guard)
      } else {
        setSelectedVisitorGuardian(null)
      }
    }

    fetchRelatedVisitors()
  }, [selectedVisitor])

  const fetchVisitors = async (pageNum = 0, reset = false) => {
    if (reset) {
      setIsLoadingVisitors(true)
      setPage(0)
    }

    const supabase = createClient()
    const from = pageNum * PAGE_SIZE
    const to = from + PAGE_SIZE - 1

    const { data, error } = await supabase
      .from("tenants")
      .select("*")
      .order("created_at", { ascending: false })
      .range(from, to)

    const { count, error: countError } = await supabase.from("tenants").select("*", { count: "exact", head: true })

    if (error) {
      console.log("[v0] Error fetching visitors:", error)
    } else {
      if (reset) {
        setVisitors(data || [])
      } else {
        setVisitors((prev) => [...prev, ...(data || [])])
      }
      setHasMore((data?.length || 0) === PAGE_SIZE)
    }

    if (!countError && count !== null) {
      setTotalAllTimeCount(count)
    }

    setIsLoadingVisitors(false)
    setIsLoadingMore(false)
  }

  const loadMoreVisitors = () => {
    if (isLoadingMore || !hasMore) return
    setIsLoadingMore(true)
    const nextPage = page + 1
    setPage(nextPage)
    fetchVisitors(nextPage, false)
  }

  const loadAllVisitors = async () => {
    setIsLoadingMore(true)
    const supabase = createClient()

    let allVisitors: Tenant[] = []
    let from = 0
    const batchSize = 1000
    let keepFetching = true

    while (keepFetching) {
      const { data, error } = await supabase
        .from("tenants")
        .select("*")
        .order("created_at", { ascending: false })
        .range(from, from + batchSize - 1)

      if (error) {
        console.log("[v0] Error loading visitors batch:", error)
        keepFetching = false
      } else if (data && data.length > 0) {
        allVisitors = [...allVisitors, ...data]
        from += batchSize
        // If we got less than batchSize, we've reached the end
        if (data.length < batchSize) {
          keepFetching = false
        }
      } else {
        keepFetching = false
      }
    }

    setVisitors(allVisitors)
    setHasMore(false)
    setTotalAllTimeCount(allVisitors.length)
    setIsLoadingMore(false)
  }

  const handleScan = useCallback(
    async (scannedId: string) => {
      if (scanResult.status === "granted" || scanResult.status === "denied") return

      setScanResult({ status: "scanning" })

      const supabase = createClient()
      const { data: tenant, error } = await supabase
        .from("tenants")
        .select("*")
        .eq("id", scannedId)
        .eq("status", "active")
        .single()

      if (error || !tenant) {
        setScanResult({ status: "denied" })
      } else {
        setScanResult({ status: "granted", tenant })
      }
    },
    [scanResult.status],
  )

  const handleReset = () => {
    setScanResult({ status: "idle" })
  }

  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Age",
      "Barangay",
      "Address",
      "Email",
      "Contact",
      "Status",
      "Resident",
      "Visit Count",
      "Registered At",
    ]
    const csvData = filteredVisitors.map((v) => [
      v.tenant_name,
      v.age || "",
      v.barangay || "",
      v.address || "",
      v.email || "",
      v.contact_number || "",
      v.status,
      v.is_resident ? "Yes" : "No",
      v.visit_count || 1,
      v.created_at ? new Date(v.created_at).toLocaleString() : "",
    ])

    const csvContent = [headers.join(","), ...csvData.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `visitors-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleDeleteVisitor = async (visitor: Tenant) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this visitor record?\n\nName: ${visitor.tenant_name}`,
    )

    if (!confirmed) return

    try {
      const supabase = createClient()

      // Attempt to delete the ID photo from storage if it exists
      if (visitor.id_photo_url) {
        try {
          // Extract filename from URL
          const urlParts = visitor.id_photo_url.split("/")
          const fileName = urlParts[urlParts.length - 1]
          if (fileName) {
            await supabase.storage.from("id_photos").remove([fileName])
          }
        } catch (photoError) {
          console.log("[v0] Could not delete photo:", photoError)
          // Continue with record deletion even if photo deletion fails
        }
      }

      // Delete the visitor record
      const { error } = await supabase.from("tenants").delete().eq("id", visitor.id)

      if (error) {
        console.log("[v0] Delete error:", error)
        alert(`Failed to delete visitor: ${error.message}`)
        return
      }

      // Update local state to remove the deleted visitor
      setVisitors((prev) => prev.filter((v) => v.id !== visitor.id))

      // Show success toast
      setDeleteToast("Visitor deleted successfully")
      setTimeout(() => setDeleteToast(null), 3000)
    } catch (err) {
      console.log("[v0] Delete catch error:", err)
      alert("Failed to delete visitor. Please try again.")
    }
  }

  if (scanResult.status === "granted") {
    const isResident = scanResult.tenant.is_resident
    return (
      <main
        className={`min-h-screen p-4 flex items-center justify-center ${isResident ? "bg-green-600" : "bg-blue-600"}`}
      >
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="space-y-2">
            <div className="text-6xl font-bold text-white animate-pulse">✓</div>
            <h1 className="text-4xl font-bold text-white">ACCESS GRANTED</h1>
            <Badge className={`text-lg px-4 py-1 ${isResident ? "bg-white text-green-600" : "bg-white text-blue-600"}`}>
              {isResident ? "Mabalacat Resident" : "Non-Resident"}
            </Badge>
          </div>

          <Card className="bg-white/95">
            <CardContent className="p-6 space-y-4">
              {scanResult.tenant.id_photo_url && (
                <img
                  src={scanResult.tenant.id_photo_url || "/placeholder.svg"}
                  alt="ID Photo"
                  className="w-full h-40 object-cover rounded-lg"
                />
              )}
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="text-2xl font-bold text-foreground">{scanResult.tenant.tenant_name}</p>
              </div>
              {scanResult.tenant.age && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="text-xl font-semibold text-foreground">{scanResult.tenant.age}</p>
                </div>
              )}
              {scanResult.tenant.barangay && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Barangay</p>
                  <p className="text-lg text-foreground">{scanResult.tenant.barangay}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Button
            onClick={handleReset}
            size="lg"
            className={`w-full h-16 text-lg bg-white ${isResident ? "text-green-600 hover:bg-white/90" : "text-blue-600 hover:bg-white/90"}`}
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            Scan Next
          </Button>
        </div>
      </main>
    )
  }

  if (scanResult.status === "denied") {
    return (
      <main className="min-h-screen bg-red-600 p-4 flex items-center justify-center">
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="space-y-2">
            <div className="text-6xl font-bold text-white animate-pulse">✕</div>
            <h1 className="text-4xl font-bold text-white">ACCESS DENIED</h1>
            <p className="text-xl text-white/80">ID not found or inactive</p>
          </div>

          <Button
            onClick={handleReset}
            size="lg"
            className="w-full h-16 text-lg bg-white text-red-600 hover:bg-white/90"
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            Try Again
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background p-4">
      {deleteToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg animate-in fade-in slide-in-from-top-2">
          {deleteToast}
        </div>
      )}

      {/* Visitor details modal */}
      {selectedVisitor && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedVisitor(null)}
        >
          <div
            className="bg-background rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`px-6 py-4 flex items-center justify-between ${selectedVisitor.is_resident ? "bg-green-600" : "bg-blue-600"}`}
            >
              <div>
                <h2 className="text-xl font-bold text-white">VISITOR ID</h2>
                <p className="text-sm text-white/80">Amusement Park Access</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setSelectedVisitor(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              {selectedVisitor.id_photo_url && (
                <div className="flex justify-center">
                  <img
                    src={selectedVisitor.id_photo_url || "/placeholder.svg"}
                    alt="ID Photo"
                    className="w-32 h-32 object-cover rounded-full border-4 border-muted"
                  />
                </div>
              )}

              <div className="flex justify-center">
                <div className="bg-white p-4 rounded-xl">
                  <QRCode value={selectedVisitor.id} size={140} level="H" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <User className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Full Name</p>
                    <p className="font-semibold text-foreground text-lg">{selectedVisitor.tenant_name}</p>
                  </div>
                </div>

                {selectedVisitor.age && (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Calendar className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Age</p>
                      <p className="font-semibold text-foreground">{selectedVisitor.age} years old</p>
                    </div>
                  </div>
                )}

                {selectedVisitor.barangay && (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Barangay</p>
                      <p className="font-semibold text-foreground">{selectedVisitor.barangay}</p>
                    </div>
                  </div>
                )}

                {selectedVisitor.address && (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Street Address</p>
                      <p className="font-semibold text-foreground">{selectedVisitor.address}</p>
                    </div>
                  </div>
                )}

                {selectedVisitor.contact_number && (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Contact Number</p>
                      <p className="font-semibold text-foreground">{selectedVisitor.contact_number}</p>
                    </div>
                  </div>
                )}

                {selectedVisitorGuardian && (
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <UserCheck className="h-5 w-5 text-purple-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-purple-600">Guardian/Accompanying Adult</p>
                      <p className="font-semibold text-purple-800">{selectedVisitorGuardian.tenant_name}</p>
                    </div>
                  </div>
                )}

                {selectedVisitorDependents.length > 0 && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <p className="text-sm font-medium text-blue-800">
                        Accompanying Dependents ({selectedVisitorDependents.length})
                      </p>
                    </div>
                    <div className="space-y-2">
                      {selectedVisitorDependents.map((dep) => (
                        <div key={dep.id} className="flex items-center justify-between text-sm bg-white p-2 rounded">
                          <span className="font-medium text-foreground">{dep.tenant_name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">{dep.age} yrs</span>
                            <Badge
                              variant="outline"
                              className={
                                dep.dependent_type === "minor"
                                  ? "bg-blue-100 text-blue-700 border-blue-300 text-xs"
                                  : "bg-purple-100 text-purple-700 border-purple-300 text-xs"
                              }
                            >
                              {dep.dependent_type === "minor" ? "Minor" : "Senior"}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <Badge
                  variant="outline"
                  className={
                    selectedVisitor.is_resident
                      ? "bg-green-100 text-green-700 border-green-300"
                      : "bg-blue-100 text-blue-700 border-blue-300"
                  }
                >
                  {selectedVisitor.is_resident ? "Mabalacat Resident" : "Non-Resident"}
                </Badge>
                {selectedVisitor.dependent_type && (
                  <Badge
                    variant="outline"
                    className={
                      selectedVisitor.dependent_type === "minor"
                        ? "bg-blue-100 text-blue-700 border-blue-300"
                        : "bg-purple-100 text-purple-700 border-purple-300"
                    }
                  >
                    {selectedVisitor.dependent_type === "minor" ? "Minor" : "Senior"} Dependent
                  </Badge>
                )}
                <Badge variant={selectedVisitor.status === "active" ? "default" : "destructive"}>
                  {selectedVisitor.status?.toUpperCase()}
                </Badge>
              </div>

              <p className="text-center text-xs text-muted-foreground font-mono">ID: {selectedVisitor.id}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Exit Dashboard</span>
        </Link>

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Sentry Dashboard</h1>
          <p className="text-muted-foreground">Scan visitors and manage database</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total Visitors Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{analytics.totalToday}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total Visitors All-Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{totalAllTimeCount.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Top Barangays Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              {analytics.barangayBreakdown.length === 0 ? (
                <p className="text-muted-foreground text-sm">No visitors yet today</p>
              ) : (
                <div className="space-y-1">
                  {analytics.barangayBreakdown.map((item) => (
                    <div key={item.barangay} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        {item.barangay}
                      </span>
                      <Badge variant="secondary">{item.count}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              QR Scanner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-w-sm mx-auto">
              <QrScanner onScan={handleScan} />
            </div>
            {scanResult.status === "scanning" && (
              <p className="text-center text-muted-foreground animate-pulse mt-4">Verifying ID...</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Visitor Database</CardTitle>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={filterType}
                onValueChange={(v: "all" | "resident" | "non-resident" | "merchant") => setFilterType(v)}
              >
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Visitors</SelectItem>
                  <SelectItem value="resident">Residents</SelectItem>
                  <SelectItem value="non-resident">Non-Residents</SelectItem>
                  <SelectItem value="merchant">
                    <span className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4 text-amber-600"
                      >
                        <path d="M12 2.5c1.5 0 2.9.4 4.1 1.1l-.7 1.4C14.3 4.4 13.2 4 12 4c-3.9 0-7 3.1-7 7 0 1.2.3 2.3.8 3.3l-1.5.6C3.5 13.6 3 12.3 3 11c0-5 4-9 9-9zm7.2 3.7l1.4-.7C21.6 7.1 22 8.5 22 10c0 5-4 9-9 9-1.3 0-2.6-.3-3.7-.8l.6-1.5c.9.4 1.9.7 3.1.7 3.9 0 7-3.1 7-7 0-1.2-.3-2.3-.8-3.2zM12 7l1.5 3.1 3.5.5-2.5 2.4.6 3.5L12 14.8l-3.1 1.7.6-3.5-2.5-2.4 3.5-.5L12 7z" />
                      </svg>
                      Merchants
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoadingVisitors ? (
              <p className="text-center text-muted-foreground py-8">Loading visitors...</p>
            ) : filteredVisitors.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No visitors found</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead className="hidden sm:table-cell">Barangay</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden sm:table-cell">Timestamp</TableHead>
                      <TableHead className="w-[100px] text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVisitors.map((visitor) => (
                      <TableRow key={visitor.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {visitor.is_merchant && (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-4 h-4 text-amber-600 flex-shrink-0"
                              >
                                <path d="M12 2.5c1.5 0 2.9.4 4.1 1.1l-.7 1.4C14.3 4.4 13.2 4 12 4c-3.9 0-7 3.1-7 7 0 1.2.3 2.3.8 3.3l-1.5.6C3.5 13.6 3 12.3 3 11c0-5 4-9 9-9zm7.2 3.7l1.4-.7C21.6 7.1 22 8.5 22 10c0 5-4 9-9 9-1.3 0-2.6-.3-3.7-.8l.6-1.5c.9.4 1.9.7 3.1.7 3.9 0 7-3.1 7-7 0-1.2-.3-2.3-.8-3.2zM12 7l1.5 3.1 3.5.5-2.5 2.4.6 3.5L12 14.8l-3.1 1.7.6-3.5-2.5-2.4 3.5-.5L12 7z" />
                              </svg>
                            )}
                            {visitor.tenant_name}
                          </div>
                        </TableCell>
                        <TableCell>{visitor.age || "-"}</TableCell>
                        <TableCell className="hidden sm:table-cell">{visitor.barangay || "-"}</TableCell>
                        <TableCell>
                          <Badge variant={visitor.status === "active" ? "default" : "secondary"}>
                            {visitor.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-muted-foreground">
                          {visitor.created_at ? new Date(visitor.created_at).toLocaleDateString() : "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-foreground"
                              onClick={() => setSelectedVisitor(visitor)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDeleteVisitor(visitor)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div ref={loadMoreRef} className="py-4 flex flex-col items-center gap-2">
                  {isLoadingMore && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      <span>Loading more visitors...</span>
                    </div>
                  )}
                  {hasMore && !isLoadingMore && (
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" onClick={() => loadMoreVisitors()}>
                        Load More
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => loadAllVisitors()}>
                        Load All ({totalAllTimeCount.toLocaleString()} total)
                      </Button>
                    </div>
                  )}
                  {!hasMore && visitors.length > 0 && (
                    <p className="text-sm text-muted-foreground">
                      All {totalAllTimeCount.toLocaleString()} visitors loaded
                    </p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
