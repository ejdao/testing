"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { AuditoriaRes } from "@/lib/types";
import { useMemo } from "react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";

interface AuditsByDateChartProps {
  auditorias: AuditoriaRes[];
}

const chartConfig = {
  auditorias: {
    label: "Auditorias",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function AuditsByDateChart({ auditorias }: AuditsByDateChartProps) {
  const data = useMemo(() => {
    const grouped = auditorias.reduce((acc, audit) => {
      const date = audit.fechaCreacion;
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date]++;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([fecha, auditorias]) => ({
        fecha,
        fechaFormateada: format(parseISO(fecha), "dd MMM", { locale: es }),
        auditorias,
      }))
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
  }, [auditorias]);

  return (
    <Card className="bg-card border-border col-span-full">
      <CardHeader>
        <CardTitle className="text-foreground">Auditorias por Fecha</CardTitle>
        <CardDescription className="text-muted-foreground">
          Tendencia de auditorias realizadas a lo largo del tiempo
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={data} margin={{ left: 10, right: 20, top: 10 }}>
            <defs>
              <linearGradient id="fillAuditorias" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="hsl(var(--border))"
            />
            <XAxis
              dataKey="fechaFormateada"
              tickLine={false}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <ChartTooltip
              content={<ChartTooltipContent labelKey="fecha" />}
            />
            <Area
              type="monotone"
              dataKey="auditorias"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              fill="url(#fillAuditorias)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
