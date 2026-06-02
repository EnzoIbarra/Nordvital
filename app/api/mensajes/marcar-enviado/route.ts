import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoMensaje } from '@prisma/client';

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { mensajesIds, jid } = body;

		if (!mensajesIds || !Array.isArray(mensajesIds)) {
			return NextResponse.json(
				{ ok: false, error: 'mensajesIds requerido' },
				{ status: 400 },
			);
		}

		await prisma.mensaje.updateMany({
			where: {
				id: {
					in: mensajesIds,
				},
			},
			data: {
				estado: EstadoMensaje.ENVIADO,
				enviadoAt: new Date(),
				whatsappId: jid || null,
				twilioSid: null,
			},
		});

		return NextResponse.json({
			ok: true,
		});
	} catch (error) {
		console.error('Error marcando mensaje como enviado:', error);
		return NextResponse.json(
			{ ok: false, error: 'Error actualizando mensajes' },
			{ status: 500 },
		);
	}
}
