"use client"

import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  const today = new Date()
  const formattedDate = today.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard principal</h1>
        <p className="text-sm capitalize text-muted-foreground">{formattedDate}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            3
          </span>
          <span className="sr-only">Notificaciones</span>
        </Button>
      </div>
    </header>
  )
}
