import { EstadoCita } from '@prisma/client';
import { DateTime } from 'luxon';

export function normalizarTelefono(tel?: any): string | null {
	if (tel === null || tel === undefined) return null;

	const texto = String(tel).trim();
	if (!texto) return null;

	const limpio = texto.replace(/\D/g, '');
	if (!limpio) return null;

	if (limpio.startsWith('57')) return limpio;

	if (limpio.length === 10) return `57${limpio}`;

	return limpio;
}

export function parseFechaPana(fechaRaw: any): Date | null {
	if (!fechaRaw) return null;

	const cleaned = String(fechaRaw).trim();

	const match = cleaned.match(
		/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/,
	);

	if (!match) return null;

	const [, day, month, year, hour = '0', minute = '0'] = match;

	const dt = DateTime.fromObject(
		{
			year: Number(year),
			month: Number(month),
			day: Number(day),
			hour: Number(hour),
			minute: Number(minute),
		},
		{ zone: 'America/Bogota' },
	);

	return dt.toUTC().toJSDate();
}

export function parseFechaSapPlay(fecha: any, hora: any): Date | null {
	if (!fecha) return null;

	let year: number;
	let month: number;
	let day: number;

	if (typeof fecha === 'number') {
		const excelEpoch = new Date(1899, 11, 30);
		const date = new Date(excelEpoch.getTime() + fecha * 86400000);

		year = date.getFullYear();
		month = date.getMonth() + 1;
		day = date.getDate();
	} else {
		const parts = String(fecha).split('/');

		month = Number(parts[0]);
		day = Number(parts[1]);
		year = Number(parts[2]);

		if (year < 100) year += 2000;
	}

	let hour = 0;
	let minute = 0;

	if (typeof hora === 'number') {
		const totalMinutes = Math.round(hora * 24 * 60);
		hour = Math.floor(totalMinutes / 60);
		minute = totalMinutes % 60;
	} else if (typeof hora === 'string' && hora.includes(':')) {
		const parts = hora.split(':');
		hour = Number(parts[0] ?? 0);
		minute = Number(parts[1] ?? 0);
	}

	const dt = DateTime.fromObject(
		{
			year,
			month,
			day,
			hour,
			minute,
		},
		{ zone: 'America/Bogota' },
	);

	return dt.toUTC().toJSDate();
}

export function mapEstadoExcel(value: any): EstadoCita {
	if (!value) return 'PENDIENTE';

	const estado = String(value).trim().toUpperCase();

	if (estado === 'CUMPLIDA') return 'CONFIRMADA';
	if (estado === 'INCUMPLIDA') return 'NO_RESPONDE';
	if (estado === 'INASISTIDA') return 'NO_RESPONDE';
	if (estado === 'AUTORIZADO') return 'PENDIENTE';
	if (estado === 'ACTIVO') return 'PENDIENTE';

	return 'PENDIENTE';
}
