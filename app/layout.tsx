import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Cinzel_Decorative } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel",
})

export const metadata: Metadata = {
  title: "Mabalacat Christmas Festival 2025",
  description: "Visitor Registration System by CALREMZ",
  generator: "v0.app",
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MabalaQuest",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#1a472a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${cinzelDecorative.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
