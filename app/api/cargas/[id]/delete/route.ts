import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
	req: Request,
	{ params }: { params: { id: string } },
) {
	try {
		const cargaId = params.id;

		await prisma.mensaje.deleteMany({
			where: {
				cita: {
					cargaId,
				},
			},
		});

		await prisma.respuestaPaciente.deleteMany({
			where: {
				cita: {
					cargaId,
				},
			},
		});

		await prisma.cancelacion.deleteMany({
			where: {
				cita: {
					cargaId,
				},
			},
		});

		await prisma.cita.deleteMany({
			where: { cargaId },
		});

		await prisma.carga.delete({
			where: { id: cargaId },
		});

		return NextResponse.json({
			ok: true,
		});
	} catch (error) {
		console.error(error);

		return NextResponse.json(
			{ error: 'Error eliminando carga' },
			{ status: 500 },
		);
	}
}
