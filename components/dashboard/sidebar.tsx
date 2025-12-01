"use client"

import { Shield, Home, FileText, User, Users, HelpCircle, LogOut } from "lucide-react"
import Image from "next/image"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeSection: string
  onSectionChange: (section: string) => void
  onLogout?: () => void
}

const menuItems = [
  { id: "insure", label: "Insure", icon: Shield },
  { id: "home", label: "Home", icon: Home },
  { id: "policies", label: "Policies", icon: FileText },
  { id: "profile", label: "Profile", icon: User },
  { id: "agents", label: "Agents List", icon: Users },
  { id: "help", label: "Help", icon: HelpCircle },
]

export function Sidebar({ isOpen, onClose, activeSection, onSectionChange, onLogout }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-[100px] bg-white dark:bg-slate-900 border-r border-[#E5E7EB] dark:border-slate-800 z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-center py-4 border-b border-[#E5E7EB] dark:border-slate-800">
          <Image src="/images/logo.png" alt="Fast Insure" width={60} height={40} className="object-contain" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4">
          <ul className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onSectionChange(item.id)
                      onClose()
                    }}
                    className={`w-full flex flex-col items-center gap-1 py-3 px-2 transition-colors ${
                      isActive
                        ? "text-[#31b5ef] bg-[#31b5ef]/10"
                        : "text-[#6D6D6D] hover:text-[#31b5ef] hover:bg-[#31b5ef]/5"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="border-t border-[#E5E7EB] dark:border-slate-800 py-4">
          <button
            onClick={onLogout}
            className="w-full flex flex-col items-center gap-1 py-3 px-2 text-[#6D6D6D] hover:text-red-500 transition-colors"
          >
            <LogOut className="w-6 h-6" />
            <span className="text-xs font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
