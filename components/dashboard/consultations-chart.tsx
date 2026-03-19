"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"

const chartData = [
  { medico: "Dr. García", consultas: 8 },
  { medico: "Dra. López", consultas: 6 },
  { medico: "Dr. Rodríguez", consultas: 5 },
  { medico: "Dra. Fernández", consultas: 3 },
  { medico: "Dr. Martínez", consultas: 2 },
]

const chartConfig = {
  consultas: {
    label: "Consultas",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function ConsultationsChart() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Consultas por médico</CardTitle>
        <CardDescription>Distribución de consultas del día por profesional</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis 
              dataKey="medico" 
              type="category" 
              stroke="var(--muted-foreground)" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
              width={100}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.2 }}
              content={<ChartTooltipContent />}
            />
            <Bar 
              dataKey="consultas" 
              fill="var(--chart-1)" 
              radius={[0, 4, 4, 0]}
              barSize={24}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
