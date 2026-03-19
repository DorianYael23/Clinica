"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts"

const chartData = [
  { dia: "Lun", ingresos: 4200 },
  { dia: "Mar", ingresos: 3800 },
  { dia: "Mié", ingresos: 5100 },
  { dia: "Jue", ingresos: 4600 },
  { dia: "Vie", ingresos: 6200 },
  { dia: "Sáb", ingresos: 7800 },
  { dia: "Dom", ingresos: 8450 },
]

const chartConfig = {
  ingresos: {
    label: "Ingresos",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function RevenueChart() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Ingresos de la semana</CardTitle>
        <CardDescription>Evolución de ingresos diarios en dólares</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis 
              dataKey="dia" 
              stroke="var(--muted-foreground)" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
            />
            <YAxis 
              stroke="var(--muted-foreground)" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <ChartTooltip
              content={<ChartTooltipContent formatter={(value) => [`$${value}`, "Ingresos"]} />}
            />
            <Area
              type="monotone"
              dataKey="ingresos"
              stroke="var(--chart-2)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorIngresos)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
