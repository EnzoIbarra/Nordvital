import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
	try {
		const { searchParams } = new URL(req.url);

		const page = Number(searchParams.get('page') ?? '1');
		const limit = Number(searchParams.get('limit') ?? '10');

		const skip = (page - 1) * limit;

		const [total, cargas] = await Promise.all([
			prisma.carga.count(),
			prisma.carga.findMany({
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
			}),
		]);

		return NextResponse.json({
			data: cargas.map((c) => ({
				...c,
				createdAt: c.createdAt.toISOString(),
			})),
			meta: {
				total,
				page,
				limit,
				totalPages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		console.error('Error en GET /api/cargas', error);

		return NextResponse.json(
			{ error: 'Error al obtener cargas' },
			{ status: 500 },
		);
	}
}
