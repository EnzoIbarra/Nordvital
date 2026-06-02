import {
  EstadoCita,
  EstadoMensaje,
  EstadoCarga,
  FuenteCita,
  TipoMensaje,
} from '@/types';

// --- Estado Cita ---

export const ESTADO_CITA_LABELS: Record<EstadoCita, string> = {
  [EstadoCita.PENDIENTE]: 'Pendiente',
  [EstadoCita.CONFIRMADA]: 'Confirmada',
  [EstadoCita.CANCELADA]: 'Cancelada',
  [EstadoCita.NO_RESPONDE]: 'Sin respuesta',
};

export const ESTADO_CITA_COLORS: Record<EstadoCita, string> = {
  [EstadoCita.PENDIENTE]: 'bg-gray-50 text-gray-700 border-gray-200',
  [EstadoCita.CONFIRMADA]: 'bg-green-50 text-green-700 border-green-200',
  [EstadoCita.CANCELADA]: 'bg-red-50 text-red-700 border-red-200',
  [EstadoCita.NO_RESPONDE]: 'bg-yellow-50 text-yellow-700 border-yellow-200',
};

// --- Estado Mensaje ---

export const ESTADO_MENSAJE_LABELS: Record<EstadoMensaje, string> = {
  [EstadoMensaje.PENDIENTE]: 'Pendiente',
  [EstadoMensaje.ENVIADO]: 'Enviado',
  [EstadoMensaje.FALLIDO]: 'Fallido',
};

export const ESTADO_MENSAJE_COLORS: Record<EstadoMensaje, string> = {
  [EstadoMensaje.PENDIENTE]: 'bg-gray-50 text-gray-700',
  [EstadoMensaje.ENVIADO]: 'bg-green-50 text-green-700',
  [EstadoMensaje.FALLIDO]: 'bg-red-50 text-red-700',
};

// --- Estado Carga ---

export const ESTADO_CARGA_LABELS: Record<EstadoCarga, string> = {
  [EstadoCarga.PROCESANDO]: 'Procesando',
  [EstadoCarga.COMPLETADO]: 'Completado',
  [EstadoCarga.ERROR]: 'Error',
};

// --- Tipo Mensaje ---

export const TIPO_MENSAJE_LABELS: Record<TipoMensaje, string> = {
  [TipoMensaje.ASIGNACION]: 'Asignación',
  [TipoMensaje.DIA_ANTES]: 'Día antes',
  [TipoMensaje.TRES_HORAS]: '3 horas antes',
};

// --- Opciones para filtros ---

export const FUENTES_CITA = [
  { value: FuenteCita.PANA, label: 'PANA' },
  { value: FuenteCita.SAP, label: 'SAP' },
  { value: FuenteCita.PLAY, label: 'PLAY' },
];

export const SEDES = [
  // 'Sede Principal',
  // 'Sede Suba',
  // 'Sede Kennedy',
  // 'Sede Engativá',
  // 'Sede Usaquén',
  'Sede Cúcuta',
  'Sede Ubaté',
  'Sede La Mesa',
  'Sede Cajicá',
  'Sede La Calera',
  'Sede Chía'
];

export const ESPECIALIDADES = [
  'Medicina General',
  'Cardiología',
  'Dermatología',
  'Oftalmología',
  'Pediatría',
  'Traumatología',
  'Neurología',
  'Psicología',
  'Odontología',
];

export const NAVIGATION_ITEMS = [
  { href: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/cargas', label: 'Cargas', icon: 'Upload' },
  { href: '/citas', label: 'Citas', icon: 'Calendar' },
  { href: '/cancelaciones', label: 'Cancelaciones', icon: 'XCircle' },
];
