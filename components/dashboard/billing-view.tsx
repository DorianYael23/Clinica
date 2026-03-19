"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, DollarSign, TrendingUp, Receipt } from "lucide-react"

interface Transaction {
  id: string
  paciente: string
  medico: string
  monto: number
  fecha: string
  estado: "pagado" | "pendiente"
}

const initialTransactions: Transaction[] = [
  { id: "1", paciente: "María García", medico: "Dr. Roberto Sánchez", monto: 350, fecha: "2024-01-15", estado: "pagado" },
  { id: "2", paciente: "Carlos López", medico: "Dra. Ana Martínez", monto: 500, fecha: "2024-01-15", estado: "pendiente" },
  { id: "3", paciente: "Ana Rodríguez", medico: "Dr. Luis Fernández", monto: 275, fecha: "2024-01-14", estado: "pagado" },
  { id: "4", paciente: "Pedro Martínez", medico: "Dra. Carmen Torres", monto: 420, fecha: "2024-01-14", estado: "pagado" },
  { id: "5", paciente: "Laura Sánchez", medico: "Dr. Miguel Ángel Ruiz", monto: 600, fecha: "2024-01-13", estado: "pendiente" },
  { id: "6", paciente: "José Hernández", medico: "Dra. Elena Díaz", monto: 300, fecha: "2024-01-13", estado: "pagado" },
  { id: "7", paciente: "Sofía Ramírez", medico: "Dr. Roberto Sánchez", monto: 450, fecha: "2024-01-12", estado: "pendiente" },
  { id: "8", paciente: "Diego Torres", medico: "Dra. Patricia Moreno", monto: 380, fecha: "2024-01-12", estado: "pagado" },
]

const doctors = [
  "Dr. Roberto Sánchez",
  "Dra. Ana Martínez",
  "Dr. Luis Fernández",
  "Dra. Carmen Torres",
  "Dr. Miguel Ángel Ruiz",
  "Dra. Elena Díaz",
  "Dra. Patricia Moreno",
]

const patients = [
  "María García",
  "Carlos López",
  "Ana Rodríguez",
  "Pedro Martínez",
  "Laura Sánchez",
  "José Hernández",
  "Sofía Ramírez",
  "Diego Torres",
]

export function BillingView() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const [selectedMedico, setSelectedMedico] = useState("")
  const [selectedPaciente, setSelectedPaciente] = useState("")
  const [monto, setMonto] = useState("")

  const totalIngresos = transactions.reduce((acc, t) => t.estado === "pagado" ? acc + t.monto : acc, 0)
  const totalPendiente = transactions.reduce((acc, t) => t.estado === "pendiente" ? acc + t.monto : acc, 0)
  const transaccionesPagadas = transactions.filter(t => t.estado === "pagado").length
  const transaccionesPendientes = transactions.filter(t => t.estado === "pendiente").length

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedMedico || !selectedPaciente || !monto) return

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      paciente: selectedPaciente,
      medico: selectedMedico,
      monto: parseFloat(monto),
      fecha: new Date().toISOString().split("T")[0],
      estado: "pagado",
    }

    setTransactions([newTransaction, ...transactions])
    setSelectedMedico("")
    setSelectedPaciente("")
    setMonto("")
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Gestión de Cobros
        </h1>
        <p className="text-sm text-muted-foreground">
          Administra facturas, pagos y registra nuevos cobros
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Ingresos Totales</p>
              <p className="text-lg font-semibold text-foreground">{formatCurrency(totalIngresos)}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Receipt className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Pagos Pendientes</p>
              <p className="text-lg font-semibold text-foreground">{formatCurrency(totalPendiente)}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <CreditCard className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Transacciones Pagadas</p>
              <p className="text-lg font-semibold text-foreground">{transaccionesPagadas}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10">
              <TrendingUp className="h-5 w-5 text-rose-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Trans. Pendientes</p>
              <p className="text-lg font-semibold text-foreground">{transaccionesPendientes}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Transactions Table */}
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-medium">Transacciones Recientes</CardTitle>
            <CardDescription>Historial de facturas y pagos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Paciente</TableHead>
                    <TableHead className="text-muted-foreground">Médico</TableHead>
                    <TableHead className="text-muted-foreground">Monto</TableHead>
                    <TableHead className="text-muted-foreground">Fecha</TableHead>
                    <TableHead className="text-muted-foreground">Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id} className="border-border">
                      <TableCell className="font-medium text-foreground">
                        {transaction.paciente}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {transaction.medico}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        {formatCurrency(transaction.monto)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(transaction.fecha)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            transaction.estado === "pagado"
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                              : "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          }
                        >
                          {transaction.estado === "pagado" ? "Pagado" : "Pendiente"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* New Payment Form */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-medium">Registrar Nuevo Cobro</CardTitle>
            <CardDescription>Agregar una nueva transacción al sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="medico" className="text-sm text-foreground">
                  Médico
                </Label>
                <Select value={selectedMedico} onValueChange={setSelectedMedico}>
                  <SelectTrigger id="medico" className="w-full bg-secondary">
                    <SelectValue placeholder="Seleccionar médico" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor} value={doctor}>
                        {doctor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="paciente" className="text-sm text-foreground">
                  Paciente
                </Label>
                <Select value={selectedPaciente} onValueChange={setSelectedPaciente}>
                  <SelectTrigger id="paciente" className="w-full bg-secondary">
                    <SelectValue placeholder="Seleccionar paciente" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient} value={patient}>
                        {patient}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="monto" className="text-sm text-foreground">
                  Monto (MXN)
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="monto"
                    type="number"
                    min="0"
                    step="0.01"
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    placeholder="0.00"
                    className="bg-secondary pl-7"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!selectedMedico || !selectedPaciente || !monto}
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Confirmar Pago
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
