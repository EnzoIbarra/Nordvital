import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL!;

export async function POST(request: Request) {
	try {
		const body = await request.json();

		const {
			citaId,
			pacienteNombre,
			pacienteTelefono,
			fechaCita,
			sede,
			profesional,
			fuente,
		} = body;

		if (!citaId) {
			return NextResponse.json(
				{ ok: false, error: 'citaId es requerido' },
				{ status: 400 },
			);
		}

		const cancelacion = await prisma.cancelacion.create({
			data: {
				citaId,
				pacienteNombre,
				pacienteTelefono,
				fechaCita,
				sede,
				profesional,
				fuente,
			},
		});

		await fetch(N8N_WEBHOOK_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				pacienteNombre,
				pacienteTelefono,
				fechaCita,
				sede,
				profesional,
				fuente,
			}),
		});

		return NextResponse.json({ ok: true, cancelacion });
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ ok: false, error: 'Error creando cancelación' },
			{ status: 500 },
		);
	}
}

export async function GET() {
	try {
		const cancelaciones = await prisma.cancelacion.findMany({
			orderBy: { fechaCancelacion: 'desc' },
		});

		return NextResponse.json({ ok: true, cancelaciones });
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ ok: false, error: 'Error obteniendo cancelaciones' },
			{ status: 500 },
		);
	}
}
