"use client"

import { useState } from "react"
import { useZxing } from "react-zxing"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"

interface QrScannerProps {
  onScan: (result: string) => void
}

export default function QrScanner({ onScan }: QrScannerProps) {
  const [error, setError] = useState<string | null>(null)
  const [isStarted, setIsStarted] = useState(false)
  const [hasScanned, setHasScanned] = useState(false)

  const { ref } = useZxing({
    paused: !isStarted || hasScanned,
    constraints: {
      video: {
        facingMode: "environment", // Request back-facing camera
      },
    },
    onDecodeResult(result) {
      if (!hasScanned) {
        setHasScanned(true)
        onScan(result.getText())
      }
    },
    onError(err) {
      console.error("[v0] Camera error:", err)
      setError(err?.message || "Failed to access camera")
      setIsStarted(false)
    },
  })

  const handleStartCamera = async () => {
    setError(null)
    setHasScanned(false)

    // Check if mediaDevices is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError("Camera not supported on this device/browser")
      return
    }

    try {
      // Request camera permission
      await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      setIsStarted(true)
    } catch (err: any) {
      console.error("[v0] Camera permission error:", err)

      // Provide specific error messages
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setError("Camera permission denied. Please allow camera access in your browser settings.")
      } else if (err.name === "NotFoundError") {
        setError("No camera found on this device.")
      } else if (err.name === "NotReadableError") {
        setError("Camera is already in use by another application.")
      } else {
        setError(`Camera error: ${err.message || err.name || "Unknown error"}`)
      }
    }
  }

  if (error) {
    return (
      <div className="aspect-square bg-muted rounded-xl flex flex-col items-center justify-center p-6 gap-4">
        <p className="text-destructive text-center text-sm">{error}</p>
        <Button onClick={handleStartCamera} size="lg" className="w-full">
          <Camera className="mr-2 h-5 w-5" />
          Try Again
        </Button>
      </div>
    )
  }

  if (!isStarted) {
    return (
      <div className="aspect-square bg-muted rounded-xl flex flex-col items-center justify-center p-6 gap-4">
        <Camera className="h-16 w-16 text-muted-foreground" />
        <p className="text-muted-foreground text-center">Click below to start the camera</p>
        <Button onClick={handleStartCamera} size="lg" className="w-full">
          <Camera className="mr-2 h-5 w-5" />
          Start Camera
        </Button>
      </div>
    )
  }

  return (
    <div className="aspect-square rounded-xl overflow-hidden bg-black relative">
      <video ref={ref} className="w-full h-full object-cover" />
      <div className="absolute inset-0 border-4 border-primary/50 rounded-xl pointer-events-none" />
    </div>
  )
}
