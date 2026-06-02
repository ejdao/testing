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
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { AuditoriaRes } from "@/lib/types";
import { useMemo } from "react";

interface AuditsByUserChartProps {
  auditorias: AuditoriaRes[];
}

const chartConfig = {
  auditorias: {
    label: "Auditorias",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function AuditsByUserChart({ auditorias }: AuditsByUserChartProps) {
  const data = useMemo(() => {
    const grouped = auditorias.reduce((acc, audit) => {
      const userName = audit.usuario.nombreCompleto;
      if (!acc[userName]) {
        acc[userName] = 0;
      }
      acc[userName]++;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([usuario, auditorias]) => ({
        usuario: usuario.replace("Dr. ", "").replace("Dra. ", ""),
        auditorias,
      }))
      .sort((a, b) => b.auditorias - a.auditorias);
  }, [auditorias]);

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Auditorias por Usuario</CardTitle>
        <CardDescription className="text-muted-foreground">
          Cantidad de auditorias realizadas por cada usuario
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis
              dataKey="usuario"
              type="category"
              tickLine={false}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              width={120}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="auditorias"
              fill="hsl(var(--chart-1))"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
