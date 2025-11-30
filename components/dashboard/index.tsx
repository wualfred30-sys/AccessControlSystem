"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { DashboardHome } from "./dashboard-home"
import { AgentDashboard } from "./agent-dashboard"

interface Package {
  id: string
  name: string
  price: number
  features: string[]
  popular?: boolean
}

interface DashboardProps {
  userName: string
  onPackageSelect: (pkg: Package) => void
  onLogout: () => void
}

export function Dashboard({ userName, onPackageSelect, onLogout }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const renderContent = () => {
    switch (activeSection) {
      case "agents":
        return <AgentDashboard onMenuClick={() => setSidebarOpen(true)} onBack={() => setActiveSection("home")} />
      case "insure":
      case "home":
      default:
        return (
          <DashboardHome
            onMenuClick={() => setSidebarOpen(true)}
            onPackageSelect={onPackageSelect}
            onInsureNow={() => setActiveSection("insure")}
            userName={userName}
          />
        )
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main Content Area - offset by sidebar width on large screens */}
      <div className="flex-1 lg:ml-[100px]">{renderContent()}</div>
    </div>
  )
}
