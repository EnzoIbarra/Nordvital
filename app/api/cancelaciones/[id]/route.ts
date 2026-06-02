import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCita } from '@prisma/client';

export async function PATCH(
	request: Request,
	context: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await context.params;

		await prisma.$transaction(async (tx) => {
			const cancelacion = await tx.cancelacion.update({
				where: { id },
				data: { gestionada: true },
			});

			await tx.cita.update({
				where: { id: cancelacion.citaId },
				data: { estado: EstadoCita.CANCELADA },
			});
		});

		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error(error);

		return NextResponse.json(
			{ ok: false, error: 'Error gestionando cancelación' },
			{ status: 500 },
		);
	}
}
