import * as XLSX from "xlsx";
import { AuditoriaRes } from "./types";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ExportOptions {
  auditorias: AuditoriaRes[];
  filename?: string;
  queryDateRange?: { from: Date; to?: Date };
  filterDateRange?: { from: Date; to?: Date };
}

export function exportToExcel({
  auditorias,
  filename = "reporte-auditorias",
  queryDateRange,
  filterDateRange,
}: ExportOptions) {
  const workbook = XLSX.utils.book_new();

  // ============================================
  // HOJA 1: RESUMEN EJECUTIVO
  // ============================================
  const resumenData = [
    ["REPORTE DE AUDITORIAS CLINICAS"],
    [""],
    ["Fecha de Generacion:", format(new Date(), "dd/MM/yyyy HH:mm", { locale: es })],
    [""],
    ["PARAMETROS DE CONSULTA"],
    [
      "Rango de Consulta:",
      queryDateRange?.from
        ? `${format(queryDateRange.from, "dd/MM/yyyy")} - ${
            queryDateRange.to
              ? format(queryDateRange.to, "dd/MM/yyyy")
              : format(queryDateRange.from, "dd/MM/yyyy")
          }`
        : "Sin filtro",
    ],
    [
      "Rango de Filtro:",
      filterDateRange?.from
        ? `${format(filterDateRange.from, "dd/MM/yyyy")} - ${
            filterDateRange.to
              ? format(filterDateRange.to, "dd/MM/yyyy")
              : format(filterDateRange.from, "dd/MM/yyyy")
          }`
        : "Sin filtro",
    ],
    [""],
    ["METRICAS GENERALES"],
    ["Total de Auditorias:", auditorias.length],
    [
      "Usuarios Activos:",
      new Set(auditorias.map((a) => a.usuario.cedula)).size,
    ],
    [
      "Pacientes Auditados:",
      new Set(auditorias.map((a) => a.paciente.nombreCompleto)).size,
    ],
    [
      "Dias con Actividad:",
      new Set(auditorias.map((a) => a.fechaCreacion.split("T")[0])).size,
    ],
  ];

  const wsResumen = XLSX.utils.aoa_to_sheet(resumenData);
  
  // Ajustar ancho de columnas
  wsResumen["!cols"] = [{ wch: 25 }, { wch: 40 }];
  
  XLSX.utils.book_append_sheet(workbook, wsResumen, "Resumen Ejecutivo");

  // ============================================
  // HOJA 2: DETALLE DE AUDITORIAS
  // ============================================
  const detalleHeaders = [
    "No. Auditoria",
    "Fecha",
    "Hora",
    "Cedula Usuario",
    "Nombre Usuario",
    "Doc. Paciente",
    "Nombre Paciente",
    "Resumen Clinico",
  ];

  const detalleData = auditorias.map((a) => [
    a.id,
    format(new Date(a.fechaCreacion), "dd/MM/yyyy", { locale: es }),
    format(new Date(a.fechaCreacion), "HH:mm:ss", { locale: es }),
    a.usuario.cedula,
    a.usuario.nombreCompleto,
    a.paciente.numeroDoc,
    a.paciente.nombreCompleto,
    a.resumenClinico,
  ]);

  const wsDetalle = XLSX.utils.aoa_to_sheet([detalleHeaders, ...detalleData]);
  
  // Ajustar ancho de columnas
  wsDetalle["!cols"] = [
    { wch: 14 }, // No. Auditoria
    { wch: 12 }, // Fecha
    { wch: 10 }, // Hora
    { wch: 15 }, // Cedula Usuario
    { wch: 28 }, // Nombre Usuario
    { wch: 15 }, // Doc. Paciente
    { wch: 28 }, // Nombre Paciente
    { wch: 70 }, // Resumen Clinico
  ];
  
  XLSX.utils.book_append_sheet(workbook, wsDetalle, "Detalle Auditorias");

  // ============================================
  // HOJA 3: AUDITORIAS POR USUARIO
  // ============================================
  const auditsPorUsuario = auditorias.reduce((acc, a) => {
    const key = a.usuario.cedula;
    if (!acc[key]) {
      acc[key] = {
        cedula: a.usuario.cedula,
        nombre: a.usuario.nombreCompleto,
        cantidad: 0,
        pacientesUnicos: new Set<string>(),
      };
    }
    acc[key].cantidad++;
    acc[key].pacientesUnicos.add(a.paciente.nombreCompleto);
    return acc;
  }, {} as Record<string, { cedula: string; nombre: string; cantidad: number; pacientesUnicos: Set<string> }>);

  const usuarioHeaders = [
    "Cedula",
    "Nombre Completo",
    "Total Auditorias",
    "Pacientes Unicos Auditados",
  ];

  const usuarioData = Object.values(auditsPorUsuario)
    .sort((a, b) => b.cantidad - a.cantidad)
    .map((u) => [
      u.cedula,
      u.nombre,
      u.cantidad,
      u.pacientesUnicos.size,
    ]);

  const wsUsuarios = XLSX.utils.aoa_to_sheet([usuarioHeaders, ...usuarioData]);
  
  wsUsuarios["!cols"] = [
    { wch: 15 },
    { wch: 30 },
    { wch: 18 },
    { wch: 28 },
  ];
  
  XLSX.utils.book_append_sheet(workbook, wsUsuarios, "Por Usuario");

  // ============================================
  // HOJA 4: AUDITORIAS POR FECHA
  // ============================================
  const auditsPorFecha = auditorias.reduce((acc, a) => {
    const fecha = a.fechaCreacion.split("T")[0];
    if (!acc[fecha]) {
      acc[fecha] = {
        fecha,
        cantidad: 0,
        usuarios: new Set<string>(),
        pacientes: new Set<string>(),
      };
    }
    acc[fecha].cantidad++;
    acc[fecha].usuarios.add(a.usuario.cedula);
    acc[fecha].pacientes.add(a.paciente.nombreCompleto);
    return acc;
  }, {} as Record<string, { fecha: string; cantidad: number; usuarios: Set<string>; pacientes: Set<string> }>);

  const fechaHeaders = [
    "Fecha",
    "Total Auditorias",
    "Usuarios Activos",
    "Pacientes Atendidos",
  ];

  const fechaData = Object.values(auditsPorFecha)
    .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
    .map((f) => [
      format(new Date(f.fecha), "dd/MM/yyyy", { locale: es }),
      f.cantidad,
      f.usuarios.size,
      f.pacientes.size,
    ]);

  const wsFechas = XLSX.utils.aoa_to_sheet([fechaHeaders, ...fechaData]);
  
  wsFechas["!cols"] = [
    { wch: 12 },
    { wch: 18 },
    { wch: 18 },
    { wch: 20 },
  ];
  
  XLSX.utils.book_append_sheet(workbook, wsFechas, "Por Fecha");

  // ============================================
  // HOJA 5: PACIENTES AUDITADOS
  // ============================================
  const pacientesData = auditorias.reduce((acc, a) => {
    const key = a.paciente.numeroDoc;
    if (!acc[key]) {
      acc[key] = {
        numeroDoc: a.paciente.numeroDoc,
        nombre: a.paciente.nombreCompleto,
        auditorias: 0,
        auditores: new Set<string>(),
        ultimaAuditoria: a.fechaCreacion,
      };
    }
    acc[key].auditorias++;
    acc[key].auditores.add(a.usuario.nombreCompleto);
    if (new Date(a.fechaCreacion) > new Date(acc[key].ultimaAuditoria)) {
      acc[key].ultimaAuditoria = a.fechaCreacion;
    }
    return acc;
  }, {} as Record<string, { numeroDoc: string; nombre: string; auditorias: number; auditores: Set<string>; ultimaAuditoria: string }>);

  const pacienteHeaders = [
    "No. Documento",
    "Nombre Paciente",
    "Total Auditorias",
    "Cantidad de Auditores",
    "Ultima Auditoria",
  ];

  const pacienteDataRows = Object.values(pacientesData)
    .sort((a, b) => b.auditorias - a.auditorias)
    .map((p) => [
      p.numeroDoc,
      p.nombre,
      p.auditorias,
      p.auditores.size,
      format(new Date(p.ultimaAuditoria), "dd/MM/yyyy HH:mm", { locale: es }),
    ]);

  const wsPacientes = XLSX.utils.aoa_to_sheet([pacienteHeaders, ...pacienteDataRows]);
  
  wsPacientes["!cols"] = [
    { wch: 18 },
    { wch: 30 },
    { wch: 18 },
    { wch: 22 },
    { wch: 20 },
  ];
  
  XLSX.utils.book_append_sheet(workbook, wsPacientes, "Pacientes");

  // Generar y descargar el archivo
  const timestamp = format(new Date(), "yyyyMMdd_HHmmss");
  XLSX.writeFile(workbook, `${filename}_${timestamp}.xlsx`);
}
