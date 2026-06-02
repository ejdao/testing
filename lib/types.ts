export interface UsuarioRes {
  id: number;
  cedula: string;
  nombreCompleto: string;
}

export interface PacienteRes {
  id: number;
  numeroDoc: string;
  nombreCompleto: string;
}

export interface AuditoriaRes {
  id: number;
  fechaCreacion: string;
  usuario: UsuarioRes;
  paciente: PacienteRes;
  resumenClinico: string;
}
