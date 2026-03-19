"use client"

import { useState, useMemo } from "react"
import { Search, UserPlus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Patient {
  id: string
  nombre: string
  telefono: string
  ultimaVisita: string
  estado: "Activo" | "Pendiente" | "Inactivo"
}

const initialPatients: Patient[] = [
  { id: "1", nombre: "María García López", telefono: "+52 555 123 4567", ultimaVisita: "15 Mar 2026", estado: "Activo" },
  { id: "2", nombre: "Carlos Rodríguez Sánchez", telefono: "+52 555 234 5678", ultimaVisita: "14 Mar 2026", estado: "Activo" },
  { id: "3", nombre: "Ana Fernández Pérez", telefono: "+52 555 345 6789", ultimaVisita: "12 Mar 2026", estado: "Pendiente" },
  { id: "4", nombre: "Luis Martínez Díaz", telefono: "+52 555 456 7890", ultimaVisita: "10 Mar 2026", estado: "Activo" },
  { id: "5", nombre: "Elena Gómez Ruiz", telefono: "+52 555 567 8901", ultimaVisita: "08 Mar 2026", estado: "Inactivo" },
  { id: "6", nombre: "Pedro Sánchez Morales", telefono: "+52 555 678 9012", ultimaVisita: "05 Mar 2026", estado: "Activo" },
  { id: "7", nombre: "Laura Hernández Castro", telefono: "+52 555 789 0123", ultimaVisita: "01 Mar 2026", estado: "Pendiente" },
  { id: "8", nombre: "Roberto Díaz Vega", telefono: "+52 555 890 1234", ultimaVisita: "28 Feb 2026", estado: "Activo" },
]

export function PatientsView() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients)
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    edad: "",
    telefono: "",
    historial: "",
  })

  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return patients
    const query = searchQuery.toLowerCase()
    return patients.filter(
      (patient) =>
        patient.nombre.toLowerCase().includes(query) ||
        patient.telefono.includes(query)
    )
  }, [patients, searchQuery])

  const getStatusBadge = (estado: Patient["estado"]) => {
    const variants = {
      Activo: "default",
      Pendiente: "secondary",
      Inactivo: "outline",
    } as const
    return <Badge variant={variants[estado]}>{estado}</Badge>
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newPatient: Patient = {
      id: String(patients.length + 1),
      nombre: formData.nombre,
      telefono: formData.telefono,
      ultimaVisita: new Date().toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      estado: "Activo",
    }
    setPatients([newPatient, ...patients])
    setFormData({ nombre: "", edad: "", telefono: "", historial: "" })
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Gestión de Pacientes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Administra el registro y seguimiento de pacientes de la clínica
        </p>
      </div>

      {/* Search and Add Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o teléfono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              Nuevo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Paciente</DialogTitle>
              <DialogDescription>
                Complete la información del paciente para crear un nuevo registro en el sistema.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="nombre">Nombre Completo</Label>
                  <Input
                    id="nombre"
                    placeholder="Ej: María García López"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="edad">Edad</Label>
                    <Input
                      id="edad"
                      type="number"
                      placeholder="Ej: 35"
                      min="0"
                      max="120"
                      value={formData.edad}
                      onChange={(e) => setFormData({ ...formData, edad: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      type="tel"
                      placeholder="+52 555 123 4567"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="historial">Historial Médico</Label>
                  <Textarea
                    id="historial"
                    placeholder="Incluya condiciones previas, alergias, medicamentos actuales, etc."
                    className="min-h-24 resize-none"
                    value={formData.historial}
                    onChange={(e) => setFormData({ ...formData, historial: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">Registrar Paciente</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Patients Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[35%]">Nombre</TableHead>
              <TableHead className="w-[25%]">Teléfono</TableHead>
              <TableHead className="w-[20%]">Última Visita</TableHead>
              <TableHead className="w-[20%]">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                  No se encontraron pacientes con ese criterio de búsqueda.
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((patient) => (
                <TableRow key={patient.id} className="cursor-pointer">
                  <TableCell className="font-medium">{patient.nombre}</TableCell>
                  <TableCell className="text-muted-foreground">{patient.telefono}</TableCell>
                  <TableCell className="text-muted-foreground">{patient.ultimaVisita}</TableCell>
                  <TableCell>{getStatusBadge(patient.estado)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Table Footer Info */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Mostrando {filteredPatients.length} de {patients.length} pacientes
        </p>
      </div>
    </div>
  )
}
