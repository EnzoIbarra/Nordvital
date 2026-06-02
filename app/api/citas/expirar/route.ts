import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCita } from '@prisma/client';

export async function POST() {
	try {
		const ahora = new Date();

		const result = await prisma.cita.updateMany({
			where: {
				estado: EstadoCita.PENDIENTE,
				fechaCita: {
					lt: ahora,
				},
			},
			data: {
				estado: EstadoCita.NO_RESPONDE,
			},
		});

		return NextResponse.json({
			ok: true,
			actualizadas: result.count,
		});
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ ok: false, error: 'Error expirando citas' },
			{ status: 500 },
		);
	}
}
