"use client"

import { useState } from "react"
import { Stethoscope, Calendar, DollarSign, User } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Doctor {
  id: string
  nombre: string
  especialidad: string
  consultasDia: number
  ingresosGenerados: number
  email: string
  telefono: string
  pacientesAtendidos: number
  horario: string
  estado: "Activo" | "En consulta" | "No disponible"
}

const doctors: Doctor[] = [
  {
    id: "1",
    nombre: "Dr. Alejandro Méndez",
    especialidad: "Cardiología",
    consultasDia: 8,
    ingresosGenerados: 12400,
    email: "a.mendez@clinica.mx",
    telefono: "+52 555 111 2233",
    pacientesAtendidos: 1245,
    horario: "8:00 - 16:00",
    estado: "Activo",
  },
  {
    id: "2",
    nombre: "Dra. Sofía Ramírez",
    especialidad: "Pediatría",
    consultasDia: 12,
    ingresosGenerados: 9600,
    email: "s.ramirez@clinica.mx",
    telefono: "+52 555 222 3344",
    pacientesAtendidos: 2130,
    horario: "9:00 - 17:00",
    estado: "En consulta",
  },
  {
    id: "3",
    nombre: "Dr. Ricardo Torres",
    especialidad: "Traumatología",
    consultasDia: 6,
    ingresosGenerados: 15200,
    email: "r.torres@clinica.mx",
    telefono: "+52 555 333 4455",
    pacientesAtendidos: 890,
    horario: "7:00 - 15:00",
    estado: "Activo",
  },
  {
    id: "4",
    nombre: "Dra. Patricia Vega",
    especialidad: "Dermatología",
    consultasDia: 10,
    ingresosGenerados: 11800,
    email: "p.vega@clinica.mx",
    telefono: "+52 555 444 5566",
    pacientesAtendidos: 1567,
    horario: "10:00 - 18:00",
    estado: "Activo",
  },
  {
    id: "5",
    nombre: "Dr. Fernando Castillo",
    especialidad: "Medicina General",
    consultasDia: 15,
    ingresosGenerados: 7500,
    email: "f.castillo@clinica.mx",
    telefono: "+52 555 555 6677",
    pacientesAtendidos: 3420,
    horario: "8:00 - 20:00",
    estado: "En consulta",
  },
  {
    id: "6",
    nombre: "Dra. Laura Moreno",
    especialidad: "Ginecología",
    consultasDia: 7,
    ingresosGenerados: 13500,
    email: "l.moreno@clinica.mx",
    telefono: "+52 555 666 7788",
    pacientesAtendidos: 980,
    horario: "9:00 - 17:00",
    estado: "No disponible",
  },
]

const specialtyColors: Record<string, string> = {
  Cardiología: "bg-rose-500/15 text-rose-400 border-rose-500/20",
  Pediatría: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  Traumatología: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Dermatología: "bg-violet-500/15 text-violet-400 border-violet-500/20",
  "Medicina General": "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  Ginecología: "bg-pink-500/15 text-pink-400 border-pink-500/20",
}

export function DoctorsView() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)

  const getStatusColor = (estado: Doctor["estado"]) => {
    switch (estado) {
      case "Activo":
        return "bg-emerald-500"
      case "En consulta":
        return "bg-amber-500"
      case "No disponible":
        return "bg-muted-foreground"
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Gestión de Médicos</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Visualiza el rendimiento y disponibilidad del equipo médico
        </p>
      </div>

      {/* Summary Stats */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-muted-foreground">Activos: {doctors.filter(d => d.estado === "Activo").length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span className="text-muted-foreground">En consulta: {doctors.filter(d => d.estado === "En consulta").length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-muted-foreground" />
          <span className="text-muted-foreground">No disponibles: {doctors.filter(d => d.estado === "No disponible").length}</span>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <Card key={doctor.id} className="relative overflow-hidden transition-colors hover:border-primary/50">
            {/* Status indicator */}
            <div className="absolute right-4 top-4">
              <div className={`h-2.5 w-2.5 rounded-full ${getStatusColor(doctor.estado)}`} />
            </div>

            <CardContent className="pt-6">
              {/* Avatar and Name */}
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-foreground">{doctor.nombre}</h3>
                  <Badge 
                    variant="outline" 
                    className={`mt-1 border ${specialtyColors[doctor.especialidad] || "bg-muted text-muted-foreground"}`}
                  >
                    {doctor.especialidad}
                  </Badge>
                </div>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="text-xs">Consultas/día</span>
                  </div>
                  <p className="mt-1 text-xl font-semibold text-foreground">{doctor.consultasDia}</p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-3.5 w-3.5" />
                    <span className="text-xs">Ingresos</span>
                  </div>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {formatCurrency(doctor.ingresosGenerados).replace("MXN", "").trim()}
                  </p>
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-0">
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => setSelectedDoctor(doctor)}
              >
                <Stethoscope className="mr-2 h-4 w-4" />
                Ver detalle
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedDoctor} onOpenChange={() => setSelectedDoctor(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedDoctor?.nombre}</DialogTitle>
            <DialogDescription>
              Información detallada del médico
            </DialogDescription>
          </DialogHeader>
          
          {selectedDoctor && (
            <div className="space-y-4">
              {/* Specialty Badge */}
              <Badge 
                variant="outline" 
                className={`border ${specialtyColors[selectedDoctor.especialidad] || "bg-muted text-muted-foreground"}`}
              >
                {selectedDoctor.especialidad}
              </Badge>

              {/* Contact Info */}
              <div className="space-y-2 rounded-lg bg-secondary/50 p-4">
                <h4 className="text-sm font-medium text-foreground">Información de Contacto</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Email: {selectedDoctor.email}</p>
                  <p>Teléfono: {selectedDoctor.telefono}</p>
                  <p>Horario: {selectedDoctor.horario}</p>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border p-3 text-center">
                  <p className="text-2xl font-semibold text-primary">{selectedDoctor.consultasDia}</p>
                  <p className="text-xs text-muted-foreground">Consultas hoy</p>
                </div>
                <div className="rounded-lg border border-border p-3 text-center">
                  <p className="text-2xl font-semibold text-primary">
                    {formatCurrency(selectedDoctor.ingresosGenerados)}
                  </p>
                  <p className="text-xs text-muted-foreground">Ingresos del día</p>
                </div>
              </div>

              <div className="rounded-lg border border-border p-3 text-center">
                <p className="text-2xl font-semibold text-foreground">{selectedDoctor.pacientesAtendidos.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Pacientes atendidos (total)</p>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                <span className="text-sm text-muted-foreground">Estado actual</span>
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${getStatusColor(selectedDoctor.estado)}`} />
                  <span className="text-sm font-medium text-foreground">{selectedDoctor.estado}</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
