"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

interface Activity {
  id: number
  patient: string
  doctor: string
  type: string
  time: string
  status: "completada" | "en-curso" | "pendiente"
}

const activities: Activity[] = [
  {
    id: 1,
    patient: "María González",
    doctor: "Dr. García",
    type: "Consulta general",
    time: "Hace 15 min",
    status: "completada",
  },
  {
    id: 2,
    patient: "Carlos Ruiz",
    doctor: "Dra. López",
    type: "Radiografía",
    time: "Hace 30 min",
    status: "en-curso",
  },
  {
    id: 3,
    patient: "Ana Martínez",
    doctor: "Dr. Rodríguez",
    type: "Laboratorio",
    time: "Hace 45 min",
    status: "pendiente",
  },
  {
    id: 4,
    patient: "Luis Herrera",
    doctor: "Dra. Fernández",
    type: "Consulta especializada",
    time: "Hace 1 hora",
    status: "completada",
  },
]

const statusConfig = {
  completada: { label: "Completada", variant: "default" as const },
  "en-curso": { label: "En curso", variant: "secondary" as const },
  pendiente: { label: "Pendiente", variant: "outline" as const },
}

export function RecentActivity() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Actividad reciente</CardTitle>
        <CardDescription>Últimas consultas y procedimientos</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {activity.patient.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{activity.patient}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.type} • {activity.doctor}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={statusConfig[activity.status].variant}>
                  {statusConfig[activity.status].label}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {activity.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
