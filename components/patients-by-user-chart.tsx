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
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { AuditoriaRes } from "@/lib/types";
import { useMemo } from "react";

interface PatientsByUserChartProps {
  auditorias: AuditoriaRes[];
}

const chartConfig = {
  pacientes: {
    label: "Pacientes",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function PatientsByUserChart({ auditorias }: PatientsByUserChartProps) {
  const data = useMemo(() => {
    const grouped = auditorias.reduce((acc, audit) => {
      const userName = audit.usuario.nombreCompleto;
      if (!acc[userName]) {
        acc[userName] = new Set<number>();
      }
      acc[userName].add(audit.paciente.id);
      return acc;
    }, {} as Record<string, Set<number>>);

    return Object.entries(grouped)
      .map(([usuario, pacientesSet]) => ({
        usuario: usuario.replace("Dr. ", "").replace("Dra. ", ""),
        pacientes: pacientesSet.size,
      }))
      .sort((a, b) => b.pacientes - a.pacientes);
  }, [auditorias]);

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Pacientes por Usuario</CardTitle>
        <CardDescription className="text-muted-foreground">
          Cantidad de pacientes unicos auditados por cada usuario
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
              dataKey="pacientes"
              fill="hsl(var(--chart-2))"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
