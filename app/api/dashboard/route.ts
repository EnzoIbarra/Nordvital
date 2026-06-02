import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCita, EstadoMensaje } from '@prisma/client';

export async function GET() {
	try {
		const [
			totalCitas,
			citasConfirmadas,
			citasCanceladas,
			citasPendientes,
			mensajesFallidos,
		] = await Promise.all([
			prisma.cita.count(),

			prisma.cita.count({
				where: {
					estado: EstadoCita.CONFIRMADA,
				},
			}),

			prisma.cita.count({
				where: {
					estado: EstadoCita.CANCELADA,
				},
			}),

			prisma.cita.count({
				where: {
					estado: EstadoCita.PENDIENTE,
				},
			}),

			prisma.mensaje.count({
				where: {
					estado: EstadoMensaje.FALLIDO,
				},
			}),
		]);

		return NextResponse.json({
			totalCitas,
			citasConfirmadas,
			citasCanceladas,
			citasPendientes,
			mensajesFallidos,
		});
	} catch (error) {
		console.error('Error en GET /api/dashboard', error);

		return NextResponse.json(
			{ error: 'Error obteniendo estadísticas' },
			{ status: 500 },
		);
	}
}
