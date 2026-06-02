"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AuditoriaRes } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, User, UserCheck, FileText, Hash } from "lucide-react";

interface AuditDetailDialogProps {
  audit: AuditoriaRes | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuditDetailDialog({
  audit,
  open,
  onOpenChange,
}: AuditDetailDialogProps) {
  if (!audit) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5 text-primary" />
            Auditoria #{audit.id.toString().padStart(4, "0")}
          </DialogTitle>
          <DialogDescription>
            Detalles completos de la auditoria clinica
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fecha y Hora de Creacion</p>
              <p className="font-medium">
                {format(parseISO(audit.fechaCreacion), "EEEE, dd 'de' MMMM 'de' yyyy", {
                  locale: es,
                })}
              </p>
              <p className="text-sm text-muted-foreground">
                {format(parseISO(audit.fechaCreacion), "HH:mm:ss", { locale: es })} hrs
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
              <User className="h-5 w-5 text-blue-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Usuario Auditor</p>
              <p className="font-medium">{audit.usuario.nombreCompleto}</p>
              <Badge variant="secondary" className="mt-1">
                Cedula: {audit.usuario.cedula}
              </Badge>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
              <UserCheck className="h-5 w-5 text-green-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Paciente Auditado</p>
              <p className="font-medium">{audit.paciente.nombreCompleto}</p>
              <Badge variant="outline" className="mt-1">
                Doc: {audit.paciente.numeroDoc}
              </Badge>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10">
              <FileText className="h-5 w-5 text-orange-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Resumen Clinico</p>
              <p className="mt-1 rounded-md bg-muted p-3 text-sm">
                {audit.resumenClinico}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
