// === Enums alineados con el schema del plan ===

export enum EstadoCita {
  PENDIENTE = 'PENDIENTE',
  CONFIRMADA = 'CONFIRMADA',
  CANCELADA = 'CANCELADA',
  NO_RESPONDE = 'NO_RESPONDE',
}

export enum EstadoMensaje {
  PENDIENTE = 'PENDIENTE',
  ENVIADO = 'ENVIADO',
  FALLIDO = 'FALLIDO',
}

export enum FuenteCita {
  PANA = 'PANA',
  SAP = 'SAP',
  PLAY = 'PLAY',
}

export enum TipoMensaje {
  ASIGNACION = 'ASIGNACION',
  DIA_ANTES = 'DIA_ANTES',
  TRES_HORAS = 'TRES_HORAS',
}

export enum EstadoCarga {
  PROCESANDO = 'PROCESANDO',
  COMPLETADO = 'COMPLETADO',
  ERROR = 'ERROR',
}

export enum IntencionRespuesta {
  CONFIRMAR = 'CONFIRMAR',
  CANCELAR = 'CANCELAR',
  DESCONOCIDO = 'DESCONOCIDO',
}

// === Interfaces alineadas con el schema del plan ===

export interface Cita {
  id: string;
  cargaId: string;
  fuente: FuenteCita;
  pacienteNombre: string;
  pacienteDocumento?: string;
  pacienteTelefono: string;
  pacienteEmail?: string;
  fechaCita: string; // ISO timestamp
  consultorio?: string;
  sede: string;
  profesional?: string;
  especialidad?: string;
  estado: EstadoCita;
  createdAt: string;
  updatedAt: string;
}

export interface Cancelacion {
  id: string;
  citaId: string;
  pacienteNombre: string;
  pacienteTelefono: string;
  fechaCita: string;
  sede: string;
  profesional?: string;
  fuente: FuenteCita;
  gestionada: boolean;
  fechaCancelacion: string;
  createdAt: string;
}

export interface Carga {
  id: string;
  nombreArchivo: string;
  tipoFuente: FuenteCita;
  totalCitas: number;
  citasNuevas: number;
  citasDuplicadas: number;
  estado: EstadoCarga;
  errorDetalle?: string;
  createdAt: string;
}

export interface Mensaje {
  id: string;
  citaId: string;
  tipo: TipoMensaje;
  estado: EstadoMensaje;
  twilioSid?: string;
  enviarEn: string; // ISO timestamp
  enviadoAt?: string;
  createdAt: string;
}

export interface RespuestaPaciente {
  id: string;
  citaId: string;
  mensajeId?: string;
  telefonoFrom: string;
  contenidoRaw: string;
  intencion: IntencionRespuesta;
  createdAt: string;
}

export interface EstadisticasGenerales {
  totalCitas: number;
  citasConfirmadas: number;
  citasCanceladas: number;
  citasPendientes: number;
  mensajesFallidos: number;
}

export interface FiltrosCitas {
  estado?: EstadoCita;
  sede?: string;
  fuente?: FuenteCita;
  fechaDesde?: string;
  fechaHasta?: string;
}
