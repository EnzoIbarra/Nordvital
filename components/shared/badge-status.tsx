import { Badge } from '@/components/ui/badge';
import {
  ESTADO_CITA_COLORS,
  ESTADO_CITA_LABELS,
  ESTADO_MENSAJE_COLORS,
  ESTADO_MENSAJE_LABELS,
} from '@/lib/constants';
import { EstadoCita, EstadoMensaje } from '@/types';

interface BadgeStatusProps {
  status: EstadoCita | EstadoMensaje | string;
  type?: 'cita' | 'mensaje' | 'custom';
  colorMap?: Record<string, string>;
  labelMap?: Record<string, string>;
}

export function BadgeStatus({
  status,
  type = 'cita',
  colorMap,
  labelMap,
}: BadgeStatusProps) {
  let colorClass = 'bg-gray-100 text-gray-800';
  let label = status;

  if (type === 'cita' && status in ESTADO_CITA_COLORS) {
    colorClass = ESTADO_CITA_COLORS[status as EstadoCita];
    label = ESTADO_CITA_LABELS[status as EstadoCita];
  } else if (type === 'mensaje' && status in ESTADO_MENSAJE_COLORS) {
    colorClass = ESTADO_MENSAJE_COLORS[status as EstadoMensaje];
    label = ESTADO_MENSAJE_LABELS[status as EstadoMensaje];
  } else if (colorMap && status in colorMap) {
    colorClass = colorMap[status];
    label = labelMap?.[status] ?? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  }

  return (
    <Badge
      variant="outline"
      className={`${colorClass} border-current/20 font-medium`}
    >
      {label}
    </Badge>
  );
}
