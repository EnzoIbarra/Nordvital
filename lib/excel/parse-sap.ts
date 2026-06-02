import * as XLSX from 'xlsx';
import { EstadoCita } from '@prisma/client';
import { normalizarTelefono, parseFechaSapPlay, mapEstadoExcel } from './utils';

interface ParsedSapRow {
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

export function parseSapExcel(buffer: Buffer): ParsedSapRow[] {
	const workbook = XLSX.read(buffer, { type: 'buffer' });
	const sheet = workbook.Sheets[workbook.SheetNames[0]];

	const rows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, {
		range: 1,
		defval: '',
		raw: true,
	});

	return rows.map((row) => ({
		codigoExterno: String(row['agendacita_id'] ?? ''),
		tipoDocumento: row.convencion ?? null,
		pacienteDocumento: row.identificacion ? String(row.identificacion) : null,
		pacienteNombre: row.nombrecompleto,
		pacienteTelefono: normalizarTelefono(row.telefonomovil),
		fechaCita: parseFechaSapPlay(row.fechacita, row.horacita),
		consultorio: null,
		sede: row.nombresede,
		codigoSede: null,
		profesional: row.mediconombre ?? null,
		codigoMedico: row.identificacionmedico
			? String(row.identificacionmedico)
			: null,
		especialidad: row.medicoespecialidad ?? null,
		estado: mapEstadoExcel(row.Estado),
	}));
}
