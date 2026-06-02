import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
	try {
		const citas = await prisma.cita.findMany({
			orderBy: { createdAt: 'desc' },
		});

		return NextResponse.json({
			total: citas.length,
			citas,
		});
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ error: 'Error obteniendo citas' },
			{ status: 500 },
		);
	}
}