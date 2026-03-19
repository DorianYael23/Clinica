"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { KPICards } from "@/components/dashboard/kpi-cards"
import { ConsultationsChart } from "@/components/dashboard/consultations-chart"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { PatientsView } from "@/components/dashboard/patients-view"
import { DoctorsView } from "@/components/dashboard/doctors-view"
import { BillingView } from "@/components/dashboard/billing-view"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const [activeItem, setActiveItem] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - hidden on mobile, visible on desktop. AQUÍ ESTÁ LA MAGIA DEL FIXED */}
      <div 
        className={`fixed top-0 left-0 z-40 h-screen w-64 border-r bg-background overflow-y-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 lg:translate-x-0`}
      >
        <SidebarNav activeItem={activeItem} onItemClick={(item) => {
          setActiveItem(item)
          setSidebarOpen(false)
        }} />
      </div>

      {/* Mobile menu button */}
      <Button
        variant="outline"
        size="icon"
        className={`fixed top-4 z-50 lg:hidden transition-all duration-300 ${sidebarOpen ? "left-64 ml-4 bg-background" : "left-4"}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        <span className="sr-only">Menú</span>
      </Button>

      {/* Main content */}
      <main className="flex-1 lg:ml-64">
        <div className="p-4 pt-16 lg:p-8 lg:pt-8">
          <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-300">
            {activeItem === "dashboard" && (
              <>
                <DashboardHeader />
                
                {/* KPI Cards */}
                <KPICards />

                {/* Charts Grid */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <ConsultationsChart />
                  <RevenueChart />
                </div>

                {/* Recent Activity */}
                <RecentActivity />
              </>
            )}

            {activeItem === "pacientes" && <PatientsView />}

            {activeItem === "medicos" && <DoctorsView />}

            {activeItem === "cobros" && <BillingView />}
          </div>
        </div>
      </main>
    </div>
  )
}