import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCita, FuenteCita, Prisma } from '@prisma/client';

export async function GET(req: Request) {
	try {
		const { searchParams } = new URL(req.url);

		const pageRaw = Number(searchParams.get('page'));
		const pageSizeRaw = Number(searchParams.get('pageSize'));

		const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;

		const pageSize =
			Number.isFinite(pageSizeRaw) && pageSizeRaw > 0
				? Math.min(pageSizeRaw, 100)
				: 20;

		const estado = searchParams.get('estado') as EstadoCita | null;
		const sede = searchParams.get('sede');
		const fuente = searchParams.get('fuente') as FuenteCita | null;
		const especialidad = searchParams.get('especialidad');

		const fechaInicio = searchParams.get('fechaInicio');
		const fechaFin = searchParams.get('fechaFin');

		const search = searchParams.get('search');
		const sort = searchParams.get('sort') === 'desc' ? 'desc' : 'asc';
		const searchTerm = search?.trim();

		const where: Prisma.CitaWhereInput = {};

		if (estado) {
			where.estado = estado;
		}

		if (sede) {
			where.sede = {
				contains: sede,
				mode: 'insensitive',
			};
		}

		if (fuente) {
			where.fuente = fuente;
		}

		if (especialidad) {
			where.especialidad = {
				contains: especialidad,
				mode: 'insensitive',
			};
		}

		if (fechaInicio || fechaFin) {
			where.fechaCita = {
				...(fechaInicio ? { gte: new Date(`${fechaInicio}T00:00:00`) } : {}),
				...(fechaFin ? { lte: new Date(`${fechaFin}T23:59:59`) } : {}),
			};
		}

		if (searchTerm) {
			where.OR = [
				{
					pacienteNombre: {
						contains: searchTerm,
						mode: 'insensitive',
					},
				},
				{
					pacienteTelefono: {
						contains: searchTerm,
					},
				},
				{
					profesional: {
						contains: searchTerm,
						mode: 'insensitive',
					},
				},
				{
					pacienteDocumento: {
						contains: searchTerm,
					},
				},
			];
		}

		const [data, total] = await Promise.all([
			prisma.cita.findMany({
				where,
				orderBy: [{ fechaCita: sort }, { createdAt: sort }],
				skip: (page - 1) * pageSize,
				take: pageSize,
			}),
			prisma.cita.count({ where }),
		]);

		return NextResponse.json({
			data,
			total,
			page,
			pageSize,
			totalPages: Math.ceil(total / pageSize),
		});
	} catch (error) {
		console.error('Error en GET /api/citas:', error);

		return NextResponse.json(
			{ error: 'Error obteniendo citas' },
			{ status: 500 },
		);
	}
}
