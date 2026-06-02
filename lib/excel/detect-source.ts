import * as XLSX from 'xlsx';

export function detectExcelSource(buffer: Buffer) {
	const workbook = XLSX.read(buffer, { type: 'buffer' });
	const sheet = workbook.Sheets[workbook.SheetNames[0]];

	const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];

	if (!rows.length) return null;

	const headersRow1 = (rows[0] || []).map((h) =>
		String(h).trim().toLowerCase(),
	);

	const headersRow2 = (rows[1] || []).map((h) =>
		String(h).trim().toLowerCase(),
	);

	const headers = [...headersRow1, ...headersRow2];

	if (headers.includes('codigo_cita')) return 'PANA';

	if (
		headers.includes('tipo cita') ||
		headers.includes('mes') ||
		headers.includes('tipocita')
	) {
		return 'SAP';
	}

	if (headers.includes('agendacita_id')) return 'PLAY';

	return null;
}
