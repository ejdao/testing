"use client";

import { useState, useMemo } from "react";
import { DateRange } from "react-day-picker";
import { StatsCard } from "@/components/stats-card";
import { AuditsByUserChart } from "@/components/audits-by-user-chart";
import { PatientsByUserChart } from "@/components/patients-by-user-chart";
import { AuditsByDateChart } from "@/components/audits-by-date-chart";
import { RecentAuditsTable } from "@/components/audits-table";
import { DateRangePicker } from "@/components/date-range-picker";
import {
  ClipboardList,
  Users,
  UserCheck,
  Calendar,
  Search,
  Filter,
  FileSpreadsheet,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { exportToExcel } from "@/lib/export-excel";
import { fetchAuditorias, formatDateForAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AuditoriaRes } from "@/lib/types";

export default function DashboardPage() {
  // Rango de fechas para "consultar" (llamada a API)
  const [queryDateRange, setQueryDateRange] = useState<DateRange | undefined>(
    undefined
  );
  // Rango de fechas para "filtrar" entre los resultados ya obtenidos
  const [filterDateRange, setFilterDateRange] = useState<DateRange | undefined>(
    undefined
  );

  // Estado de los datos consultados desde la API
  const [queriedData, setQueriedData] = useState<AuditoriaRes[]>([]);
  const [isQueried, setIsQueried] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Funcion para consultar datos desde la API
  const handleQuery = async () => {
    if (!queryDateRange?.from) {
      setError("Debe seleccionar un rango de fechas para consultar");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const startDate = formatDateForAPI(queryDateRange.from);
      const endDate = formatDateForAPI(queryDateRange.to || queryDateRange.from);
      
      const data = await fetchAuditorias(startDate, endDate);
      setQueriedData(data);
      setIsQueried(true);
      setFilterDateRange(undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al consultar los datos");
      setQueriedData([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Filtrar los datos ya consultados
  const filteredAuditorias = useMemo(() => {
    if (!filterDateRange?.from) return queriedData;

    return queriedData.filter((auditoria) => {
      const fecha = new Date(auditoria.fechaCreacion);
      const from = filterDateRange.from!;
      const to = filterDateRange.to || filterDateRange.from!;
      // Ajustar el final del dia para incluir todo el dia
      const toEndOfDay = new Date(to);
      toEndOfDay.setHours(23, 59, 59, 999);
      return fecha >= from && fecha <= toEndOfDay;
    });
  }, [filterDateRange, queriedData]);

  const totalAuditorias = filteredAuditorias.length;
  const totalUsuarios = new Set(filteredAuditorias.map((a) => a.usuario.id))
    .size;
  const totalPacientes = new Set(filteredAuditorias.map((a) => a.paciente.id))
    .size;
  const fechasUnicas = new Set(
    filteredAuditorias.map((a) => a.fechaCreacion.split("T")[0])
  ).size;

  const clearQueryFilter = () => {
    setQueryDateRange(undefined);
    setQueriedData([]);
    setIsQueried(false);
    setFilterDateRange(undefined);
    setError(null);
  };

  const clearResultFilter = () => setFilterDateRange(undefined);

  const handleExportExcel = () => {
    exportToExcel({
      auditorias: filteredAuditorias,
      filename: "reporte-auditorias",
      queryDateRange: queryDateRange?.from
        ? { from: queryDateRange.from, to: queryDateRange.to }
        : undefined,
      filterDateRange: filterDateRange?.from
        ? { from: filterDateRange.from, to: filterDateRange.to }
        : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Panel de Auditorias
              </h1>
              <p className="text-muted-foreground mt-1">
                Estadisticas y metricas del sistema de auditorias clinicas
              </p>
            </div>

            {/* Seccion de Consulta */}
            <Card className="bg-muted/30">
              <CardContent className="p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5 mb-2">
                        <Search className="h-4 w-4" />
                        Rango de Consulta
                      </label>
                      <DateRangePicker
                        dateRange={queryDateRange}
                        onDateRangeChange={setQueryDateRange}
                        placeholder="Seleccionar rango para consultar"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleQuery} 
                      disabled={isLoading}
                      >
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Search className="h-4 w-4 mr-2" />
                        )}
                        {isLoading ? "Consultando..." : "Consultar"}
                      </Button>
                      {isQueried && (
                        <Button variant="ghost" onClick={clearQueryFilter}>
                          Limpiar
                        </Button>
                      )}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    onClick={handleExportExcel}
                    disabled={filteredAuditorias.length === 0}
                    className="bg-green-600 hover:bg-green-700 text-white border-green-600 hover:border-green-700"
                  >
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Exportar a Excel
                  </Button>

                  {isQueried && queriedData.length > 0 && (
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5 mb-2">
                          <Filter className="h-4 w-4" />
                          Filtrar Resultados
                        </label>
                        <DateRangePicker
                          dateRange={filterDateRange}
                          onDateRangeChange={setFilterDateRange}
                          placeholder="Filtrar por fecha"
                        />
                      </div>
                      {filterDateRange && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={clearResultFilter}
                        >
                          Limpiar Filtro
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                {error && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {isQueried && !error && (
                  <p className="text-sm text-muted-foreground mt-3">
                    Mostrando{" "}
                    <span className="font-medium text-foreground">
                      {filteredAuditorias.length}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium text-foreground">
                      {queriedData.length}
                    </span>{" "}
                    auditorias consultadas
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!isQueried && !isLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Search className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Seleccione un rango de fechas
            </h2>
            <p className="text-muted-foreground max-w-md">
              Para ver las estadisticas y auditorias, seleccione un rango de
              fechas y presione el boton &quot;Consultar&quot;
            </p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground">Consultando auditorias...</p>
          </div>
        )}

        {isQueried && !isLoading && !error && (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatsCard
                title="Total Auditorias"
                value={totalAuditorias}
                description="Auditorias registradas"
                icon={ClipboardList}
              />
              <StatsCard
                title="Usuarios Activos"
                value={totalUsuarios}
                description="Auditores en el sistema"
                icon={Users}
              />
              <StatsCard
                title="Pacientes Auditados"
                value={totalPacientes}
                description="Pacientes unicos"
                icon={UserCheck}
              />
              <StatsCard
                title="Dias con Actividad"
                value={fechasUnicas}
                description="Dias con auditorias"
                icon={Calendar}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <AuditsByUserChart auditorias={filteredAuditorias} />
              <PatientsByUserChart auditorias={filteredAuditorias} />
            </div>

            <div className="grid gap-6 mb-8">
              <AuditsByDateChart auditorias={filteredAuditorias} />
            </div>

            <div className="grid gap-6">
              <RecentAuditsTable auditorias={filteredAuditorias} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
