"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuditoriaRes } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import {
  Eye,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  X,
} from "lucide-react";
import { AuditDetailDialog } from "./audit-detail-dialog";

interface RecentAuditsTableProps {
  auditorias: AuditoriaRes[];
}

type SortField = "id" | "fechaCreacion" | "usuario" | "paciente";
type SortDirection = "asc" | "desc";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export function RecentAuditsTable({ auditorias }: RecentAuditsTableProps) {
  const [selectedAudit, setSelectedAudit] = useState<AuditoriaRes | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsuario, setSelectedUsuario] = useState<string>("all");
  const [selectedPaciente, setSelectedPaciente] = useState<string>("all");

  // Ordenamiento
  const [sortField, setSortField] = useState<SortField>("fechaCreacion");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  // Paginacion
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Obtener listas unicas de usuarios
  const uniqueUsuarios = useMemo(() => {
    const usuarios = new Map<number, string>();
    auditorias.forEach((a) => {
      if (a.usuario?.id && a.usuario?.nombreCompleto) {
        usuarios.set(a.usuario.id, a.usuario.nombreCompleto);
      }
    });
    return Array.from(usuarios.entries()).map(([id, nombre]) => ({ id, nombre }));
  }, [auditorias]);

  // Obtener pacientes filtrados por usuario seleccionado
  const uniquePacientes = useMemo(() => {
    const pacientes = new Map<number, string>();
    const auditoriasFiltradas = selectedUsuario === "all" 
      ? auditorias 
      : auditorias.filter(a => a.usuario?.id?.toString() === selectedUsuario);
    
    auditoriasFiltradas.forEach((a) => {
      if (a.paciente?.id && a.paciente?.nombreCompleto) {
        pacientes.set(a.paciente.id, a.paciente.nombreCompleto);
      }
    });
    return Array.from(pacientes.entries()).map(([id, nombre]) => ({ id, nombre }));
  }, [auditorias, selectedUsuario]);

  // Resetear paciente seleccionado cuando cambia el usuario
  useEffect(() => {
    setSelectedPaciente("all");
  }, [selectedUsuario]);

  // Filtrar auditorias
  const filteredAuditorias = useMemo(() => {
    return auditorias.filter((audit) => {
      const resumen = audit.resumenClinico ?? "";
      const usuarioNombre = audit.usuario?.nombreCompleto ?? "";
      const pacienteNombre = audit.paciente?.nombreCompleto ?? "";
      
      const matchesSearch =
        searchTerm === "" ||
        resumen.toLowerCase().includes(searchTerm.toLowerCase()) ||
        usuarioNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pacienteNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        audit.id.toString().includes(searchTerm);

      const matchesUsuario =
        selectedUsuario === "all" || audit.usuario?.id?.toString() === selectedUsuario;

      const matchesPaciente =
        selectedPaciente === "all" || audit.paciente?.id?.toString() === selectedPaciente;

      return matchesSearch && matchesUsuario && matchesPaciente;
    });
  }, [auditorias, searchTerm, selectedUsuario, selectedPaciente]);

  // Ordenar auditorias
  const sortedAuditorias = useMemo(() => {
    return [...filteredAuditorias].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case "id":
          comparison = a.id - b.id;
          break;
        case "fechaCreacion":
          comparison = (a.fechaCreacion ?? "").localeCompare(b.fechaCreacion ?? "");
          break;
        case "usuario":
          comparison = (a.usuario?.nombreCompleto ?? "").localeCompare(b.usuario?.nombreCompleto ?? "");
          break;
        case "paciente":
          comparison = (a.paciente?.nombreCompleto ?? "").localeCompare(b.paciente?.nombreCompleto ?? "");
          break;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [filteredAuditorias, sortField, sortDirection]);

  // Paginar auditorias
  const totalPages = Math.ceil(sortedAuditorias.length / pageSize);
  const paginatedAuditorias = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedAuditorias.slice(start, start + pageSize);
  }, [sortedAuditorias, currentPage, pageSize]);

  // Reset pagina cuando cambian filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedUsuario, selectedPaciente, pageSize]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4 ml-1" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4 ml-1" />
    ) : (
      <ArrowDown className="h-4 w-4 ml-1" />
    );
  };

  const handleViewAudit = (audit: AuditoriaRes) => {
    setSelectedAudit(audit);
    setDialogOpen(true);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedUsuario("all");
    setSelectedPaciente("all");
  };

  const hasActiveFilters = searchTerm !== "" || selectedUsuario !== "all" || selectedPaciente !== "all";

  return (
    <>
      <Card className="bg-card border-border col-span-full">
        <CardHeader>
          <CardTitle className="text-foreground">Listado de Auditorias</CardTitle>
          <CardDescription className="text-muted-foreground">
            {filteredAuditorias.length} de {auditorias.length} auditorias
            {hasActiveFilters && " (filtradas)"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filtros */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Buscar
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por ID, auditor, paciente o resumen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="w-full lg:w-[200px]">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Auditor
              </label>
              <Select value={selectedUsuario} onValueChange={setSelectedUsuario}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los auditores" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los auditores</SelectItem>
                  {uniqueUsuarios.map((u) => (
                    <SelectItem key={u.id} value={u.id.toString()}>
                      {u.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-full lg:w-[200px]">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Paciente {selectedUsuario !== "all" && `(${uniquePacientes.length})`}
              </label>
              <Select value={selectedPaciente} onValueChange={setSelectedPaciente}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los pacientes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los pacientes</SelectItem>
                  {uniquePacientes.map((p) => (
                    <SelectItem key={p.id} value={p.id.toString()}>
                      {p.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="lg:mb-0">
                <X className="h-4 w-4 mr-2" />
                Limpiar
              </Button>
            )}
          </div>

          {/* Tabla */}
          <div className="rounded-md border border-border">
            <div className="max-h-[600px] overflow-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-background z-10">
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground w-[80px] bg-background">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("id")}
                        className="h-8 p-0 font-medium hover:bg-transparent"
                      >
                        ID{getSortIcon("id")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-muted-foreground w-[150px] bg-background">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("fechaCreacion")}
                        className="h-8 p-0 font-medium hover:bg-transparent"
                      >
                        Fecha{getSortIcon("fechaCreacion")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-muted-foreground w-[180px] bg-background">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("usuario")}
                        className="h-8 p-0 font-medium hover:bg-transparent"
                      >
                        Auditor{getSortIcon("usuario")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-muted-foreground w-[180px] bg-background">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort("paciente")}
                        className="h-8 p-0 font-medium hover:bg-transparent"
                      >
                        Paciente{getSortIcon("paciente")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-muted-foreground bg-background">
                      Resumen
                    </TableHead>
                    <TableHead className="text-muted-foreground w-[60px] text-center bg-background">
                      Ver
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedAuditorias.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                        No se encontraron auditorias
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedAuditorias.map((audit) => (
                      <TableRow
                        key={audit.id}
                        className="border-border cursor-pointer hover:bg-muted/50"
                        onClick={() => handleViewAudit(audit)}
                      >
                        <TableCell className="font-mono text-foreground">
                          #{audit.id.toString().padStart(4, "0")}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          <div className="flex flex-col">
                            <span>
                              {audit.fechaCreacion ? format(parseISO(audit.fechaCreacion), "dd MMM yyyy", { locale: es }) : "-"}
                            </span>
                            <span className="text-xs">
                              {audit.fechaCreacion ? format(parseISO(audit.fechaCreacion), "HH:mm", { locale: es }) + " hrs" : ""}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <div className="flex flex-col">
                            <span className="font-medium">{audit.usuario?.nombreCompleto ?? "-"}</span>
                            <span className="text-xs text-muted-foreground">{audit.usuario?.cedula ?? ""}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <div className="flex flex-col">
                            <span>{audit.paciente?.nombreCompleto ?? "-"}</span>
                            <span className="text-xs text-muted-foreground">{audit.paciente?.numeroDoc ?? ""}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          <p className="line-clamp-2 max-w-[400px]">{audit.resumenClinico || "Sin resumen"}</p>
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewAudit(audit);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Paginacion */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Mostrar</span>
              <Select value={pageSize.toString()} onValueChange={(v) => setPageSize(Number(v))}>
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAGE_SIZE_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s.toString()}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">por pagina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Pagina {currentPage} de {totalPages || 1}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <AuditDetailDialog audit={selectedAudit} open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
