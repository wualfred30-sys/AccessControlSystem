"use client"

import type React from "react"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Lock, Snowflake } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createBrowserClient } from "@/lib/supabase/client"

function generateSnowflakes(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 12 + 8,
    duration: Math.random() * 8 + 6,
    delay: -(Math.random() * 10),
    opacity: Math.random() * 0.5 + 0.2,
    startY: Math.random() * 100,
  }))
}

export default function HomePage() {
  const router = useRouter()
  const [showPinDialog, setShowPinDialog] = useState(false)
  const [pin, setPin] = useState("")
  const [pinError, setPinError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const snowflakes = useMemo(() => generateSnowflakes(40), [])

  useEffect(() => {
    async function checkExistingSession() {
      const existingSession = localStorage.getItem("visitor_session")
      if (existingSession) {
        try {
          const session = JSON.parse(existingSession)
          if (session.visitor_id) {
            const supabase = createBrowserClient()
            const { data, error } = await supabase
              .from("tenants")
              .select("id")
              .eq("id", session.visitor_id)
              .maybeSingle()

            if (!error && data) {
              router.push(`/id/${session.visitor_id}`)
              return
            } else {
              console.log("[v0] Clearing stale session - visitor not found in database")
              localStorage.removeItem("visitor_session")
            }
          }
        } catch (e) {
          console.log("[v0] Error checking session, clearing:", e)
          localStorage.removeItem("visitor_session")
        }
      }
      setIsLoading(false)
    }

    checkExistingSession()
  }, [router])

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin === "1234") {
      setShowPinDialog(false)
      setPin("")
      setPinError(false)
      router.push("/sentry")
    } else {
      setPinError(true)
    }
  }

  const handleClearSession = () => {
    localStorage.removeItem("visitor_session")
    window.location.reload()
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <Snowflake className="h-8 w-8 text-blue-500 animate-spin" />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {snowflakes.map((flake) => (
          <Snowflake
            key={flake.id}
            className="absolute animate-snowfall text-blue-400"
            style={{
              left: `${flake.left}%`,
              top: `-20px`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="flex-1 p-4 pb-32 flex flex-col items-center justify-start pt-6 relative z-10">
        <div className="mx-auto max-w-md w-full space-y-4">
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="Mabalacat Christmas Festival 2025"
              width={320}
              height={320}
              className="w-64 h-64 sm:w-80 sm:h-80 object-contain"
              priority
            />
          </div>

          <p className="text-center text-blue-600 font-medium tracking-wide text-sm">Visitor Registration System</p>

          <Link href="/register" className="block mt-4">
            <Button className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg">
              Register as Visitor
            </Button>
          </Link>

          <button
            onClick={handleClearSession}
            className="w-full text-xs text-blue-400 hover:text-blue-600 transition-colors"
          >
            Clear Session (Troubleshooting)
          </button>

          {/* Advertising space */}
          <div className="mt-6 p-6 border-2 border-dashed border-blue-300 rounded-lg text-center bg-blue-50/50">
            <p className="text-blue-400 text-sm font-medium tracking-wider">ADVERTISING SPACE AVAILABLE</p>
            <p className="text-blue-300 text-xs mt-1">Contact us for sponsorship opportunities</p>
          </div>
        </div>
      </div>

      <footer
        className="fixed bottom-0 left-0 right-0 z-20 bg-blue-600 pt-6 pb-6 px-4"
        style={{
          borderTopLeftRadius: "2rem",
          borderTopRightRadius: "2rem",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div className="mx-auto max-w-md flex items-center justify-center">
          <button
            onClick={() => setShowPinDialog(true)}
            className="text-sm text-white/90 hover:text-white transition-colors inline-flex items-center gap-2 font-medium"
          >
            <Lock className="h-4 w-4" />
            Staff Login
          </button>
        </div>
      </footer>

      <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
        <DialogContent className="sm:max-w-sm bg-white border-blue-400 border-2">
          <DialogHeader>
            <DialogTitle className="text-blue-600">Staff Login</DialogTitle>
            <DialogDescription className="text-gray-600">
              Enter the staff PIN to access the Sentry Dashboard
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pin" className="text-gray-700">
                PIN Code
              </Label>
              <Input
                id="pin"
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value)
                  setPinError(false)
                }}
                className="h-12 text-center text-2xl tracking-widest border-blue-300 focus:border-blue-500"
                maxLength={4}
              />
              {pinError && <p className="text-sm text-red-500">Incorrect PIN. Please try again.</p>}
            </div>
            <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Unlock
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  )
}
