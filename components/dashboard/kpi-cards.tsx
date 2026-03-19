"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Calendar, DollarSign, UserCheck, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: React.ReactNode
}

function KPICard({ title, value, change, changeType, icon }: KPICardProps) {
  return (
    <Card className="border-border/50">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight text-card-foreground">{value}</p>
            <div className="flex items-center gap-1.5">
              {changeType === "positive" ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : changeType === "negative" ? (
                <TrendingDown className="h-4 w-4 text-red-500" />
              ) : null}
              <span
                className={cn(
                  "text-sm font-medium",
                  changeType === "positive" && "text-emerald-500",
                  changeType === "negative" && "text-red-500",
                  changeType === "neutral" && "text-muted-foreground"
                )}
              >
                {change}
              </span>
              <span className="text-sm text-muted-foreground">vs ayer</span>
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function KPICards() {
  const kpis = [
    {
      title: "Consultas de hoy",
      value: "24",
      change: "+12%",
      changeType: "positive" as const,
      icon: <Calendar className="h-6 w-6 text-primary" />,
    },
    {
      title: "Ingresos del día",
      value: "$8,450",
      change: "+8.2%",
      changeType: "positive" as const,
      icon: <DollarSign className="h-6 w-6 text-primary" />,
    },
    {
      title: "Médicos activos",
      value: "7",
      change: "0%",
      changeType: "neutral" as const,
      icon: <UserCheck className="h-6 w-6 text-primary" />,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {kpis.map((kpi) => (
        <KPICard key={kpi.title} {...kpi} />
      ))}
    </div>
  )
}
