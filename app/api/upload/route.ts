import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCarga, FuenteCita, EstadoCita } from '@prisma/client';
import { parsePanaExcel } from '@/lib/excel/parse-pana';
import { parseSapExcel } from '@/lib/excel/parse-sap';
import { parsePlayExcel } from '@/lib/excel/parse-play';
import { detectExcelSource } from '@/lib/excel/detect-source';
import { createMessagesForCitas } from '@/lib/scheduling/create-messages';
import * as XLSX from 'xlsx';

function getEstadoFinal(
	estadoActual: EstadoCita,
	estadoExcel: EstadoCita,
): EstadoCita {
	if (estadoActual === 'CANCELADA') return 'CANCELADA';

	if (estadoActual === 'CONFIRMADA') {
		if (estadoExcel === 'CANCELADA') return 'CANCELADA';
		return 'CONFIRMADA';
	}

	return estadoExcel;
}

export async function POST(req: Request) {
	let nuevaCargaId: string | null = null;

	try {
		const formData = await req.formData();
		const file = formData.get('file') as File | null;

		if (!file) {
			return NextResponse.json({ error: 'Archivo requerido' }, { status: 400 });
		}

		if (!/\.xlsx?$/.test(file.name)) {
			return NextResponse.json(
				{ error: 'Formato inválido. Solo .xlsx o .xls' },
				{ status: 400 },
			);
		}

		const superAdmin = await prisma.usuario.findFirst({
			where: { rol: 'SUPER_ADMIN' },
		});

		if (!superAdmin) {
			return NextResponse.json(
				{ error: 'No existe SUPER_ADMIN configurado' },
				{ status: 500 },
			);
		}

		const buffer = Buffer.from(await file.arrayBuffer());

		const workbook = XLSX.read(buffer, { type: 'buffer' });
		const sheet = workbook.Sheets[workbook.SheetNames[0]];

		const previewRows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, {
			range: 1,
			raw: false,
		});

		if (!previewRows.length) {
			return NextResponse.json(
				{ error: 'El archivo no contiene datos' },
				{ status: 400 },
			);
		}

		const source = detectExcelSource(buffer);

		if (!source) {
			return NextResponse.json(
				{ error: 'Formato de Excel no reconocido' },
				{ status: 400 },
			);
		}

		let parsedRows: any[];

		switch (source) {
			case 'PANA':
				parsedRows = parsePanaExcel(buffer);
				break;
			case 'SAP':
				parsedRows = parseSapExcel(buffer);
				break;
			case 'PLAY':
				parsedRows = parsePlayExcel(buffer);
				break;
			default:
				return NextResponse.json(
					{ error: 'Fuente de Excel no soportada' },
					{ status: 400 },
				);
		}

		const fuente = source as FuenteCita;

		const nuevaCarga = await prisma.carga.create({
			data: {
				nombreArchivo: file.name,
				tipoFuente: fuente,
				totalCitas: 0,
				citasNuevas: 0,
				citasDuplicadas: 0,
				estado: EstadoCarga.PROCESANDO,
				usuarioId: superAdmin.id,
			},
		});

		nuevaCargaId = nuevaCarga.id;

		const errores: string[] = [];

		const validRows = parsedRows
			.map((row, index) => {
				if (!row.pacienteNombre || !row.fechaCita) {
					errores.push(`Fila ${index + 1}: datos incompletos`);
					return null;
				}

				const codigoExterno =
					row.codigoExterno ??
					`${row.agendacita_id || row.codigo_cita || 'SIN_ID'}-${row.fechaCita}`;

				return {
					...row,
					codigoExterno,
				};
			})
			.filter(Boolean) as any[];

		const dataRows = validRows.map((row) => ({
			codigoExterno: row.codigoExterno,
			fuente,
			tipoDocumento: row.tipoDocumento,
			pacienteDocumento: row.pacienteDocumento,
			pacienteNombre: row.pacienteNombre,
			pacienteTelefono: row.pacienteTelefono,
			fechaCita: row.fechaCita,
			consultorio: row.consultorio,
			sede: row.sede,
			codigoSede: row.codigoSede,
			profesional: row.profesional,
			codigoMedico: row.codigoMedico,
			especialidad: row.especialidad,
			estado: row.estado,
			cargaId: nuevaCarga.id,
		}));

		const codigosExcel = dataRows.map((r) => r.codigoExterno);

		const citasExistentes = await prisma.cita.findMany({
			where: {
				fuente,
				codigoExterno: { in: codigosExcel },
			},
			select: {
				id: true,
				codigoExterno: true,
				estado: true,
			},
		});

		const mapExistentes = new Map(
			citasExistentes.map((c) => [c.codigoExterno, c]),
		);

		const nuevas: any[] = [];
		const updates: any[] = [];

		for (const row of dataRows) {
			const existing = mapExistentes.get(row.codigoExterno);

			if (!existing) {
				nuevas.push(row);
			} else {
				updates.push({
					id: existing.id,
					data: {
						...row,
						estado: getEstadoFinal(existing.estado, row.estado),
					},
				});
			}
		}

		const codigosDB = new Set(citasExistentes.map((c) => c.codigoExterno));
		const codigosExcelSet = new Set(codigosExcel);

		const canceladas = [...codigosDB].filter((c) => !codigosExcelSet.has(c));

		let citasCreadas: any[] = [];

		if (nuevas.length) {
			await prisma.cita.createMany({
				data: nuevas,
				skipDuplicates: true,
			});

			citasCreadas = await prisma.cita.findMany({
				where: {
					codigoExterno: { in: nuevas.map((n) => n.codigoExterno) },
					fuente,
				},
				select: {
					id: true,
					fechaCita: true,
					pacienteTelefono: true,
				},
			});
		}

		if (updates.length) {
			await Promise.all(
				updates.map((item) =>
					prisma.cita.update({
						where: { id: item.id },
						data: item.data,
					}),
				),
			);
		}

		if (canceladas.length) {
			await prisma.cita.updateMany({
				where: {
					codigoExterno: { in: canceladas },
					fuente,
				},
				data: {
					estado: EstadoCita.CANCELADA,
				},
			});
		}

		const citasFuturas = citasCreadas.filter(
			(c) => new Date(c.fechaCita).getTime() > Date.now(),
		);

		if (citasFuturas.length > 0) {
			await createMessagesForCitas(citasFuturas);
		}

		await prisma.carga.update({
			where: { id: nuevaCarga.id },
			data: {
				totalCitas: validRows.length,
				citasNuevas: nuevas.length,
				citasDuplicadas: updates.length,
				estado: EstadoCarga.COMPLETADO,
				errorDetalle: errores.length ? errores.join('\n') : null,
			},
		});

		return NextResponse.json({
			ok: true,
			source,
			totalFilas: parsedRows.length,
			filasValidas: validRows.length,
			nuevas: nuevas.length,
			actualizadas: updates.length,
			canceladas: canceladas.length,
		});
	} catch (error) {
		console.error('Error en POST /api/upload:', error);

		if (nuevaCargaId) {
			await prisma.carga.update({
				where: { id: nuevaCargaId },
				data: {
					estado: EstadoCarga.ERROR,
					errorDetalle: String(error),
				},
			});
		}

		return NextResponse.json(
			{ error: 'Error procesando archivo' },
			{ status: 500 },
		);
	}
}
