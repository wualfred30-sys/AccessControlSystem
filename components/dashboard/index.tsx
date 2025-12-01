"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { DashboardHome } from "./dashboard-home"
import { AgentDashboard } from "./agent-dashboard"

interface Package {
  id: string
  name: string
  price: number
  features: { icon: "shield" | "plus" | "users"; text: string }[]
  popular?: boolean
  dark?: boolean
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
        return <AgentDashboard onBack={() => setActiveSection("home")} userName={userName} />
      case "insure":
      case "home":
      default:
        return (
          <DashboardHome
            onMenuClick={() => setSidebarOpen(true)}
            onPackageSelect={onPackageSelect}
            onInsureNow={() =>
              onPackageSelect({
                id: "basic",
                name: "Basic",
                price: 500,
                features: [
                  { icon: "shield", text: "Accidental Death & Disability" },
                  { icon: "plus", text: "Medical Reimbursement" },
                ],
              })
            }
            userName={userName}
          />
        )
    }
  }

  return (
    <div className="flex min-h-screen max-w-md mx-auto bg-white">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1">{renderContent()}</div>
    </div>
  )
}
