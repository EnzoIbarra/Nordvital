import * as XLSX from 'xlsx';
import { EstadoCita } from '@prisma/client';
import { normalizarTelefono, parseFechaPana, mapEstadoExcel } from './utils';

interface ParsedPanaRow {
	codigoExterno: string;
	tipoDocumento?: string | null;
	pacienteDocumento?: string | null;
	pacienteNombre: string;
	pacienteTelefono?: string | null;
	fechaCita: Date | null;
	consultorio?: string | null;
	sede: string;
	codigoSede?: string | null;
	profesional?: string;
	codigoMedico?: string | null;
	especialidad?: string;
	estado: EstadoCita;
}

export function parsePanaExcel(buffer: Buffer): ParsedPanaRow[] {
	const workbook = XLSX.read(buffer, { type: 'buffer' });
	const sheet = workbook.Sheets[workbook.SheetNames[0]];

	const rows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, {
		defval: '',
		range: 1,
		raw: false,
	});

	return rows.map((row) => {
		const tel1 = normalizarTelefono(row.tel1);
		const tel2 = normalizarTelefono(row.tel2);

		return {
			codigoExterno: String(row.codigo_cita),
			tipoDocumento: row.tipo_documento || null,
			pacienteDocumento: row.identificacion || null,
			pacienteNombre: row.nombre,
			pacienteTelefono: tel1 ?? tel2 ?? null,
			fechaCita: parseFechaPana(row.fecha_cita),
			consultorio: row.consultorio ? String(row.consultorio) : null,
			sede: row.nombre_sede,
			codigoSede: row.codigo_sede ? String(row.codigo_sede) : null,
			profesional: row.nombre_medico || null,
			codigoMedico: row.codigo_medico ? String(row.codigo_medico) : null,
			especialidad:
				row.especialidad_cita || row.grupo || row.especialidad || null,
			estado: mapEstadoExcel(row.Estado),
		};
	});
}
