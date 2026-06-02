import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoCita } from '@prisma/client';
import { DateTime } from 'luxon';

function extraerNumero(texto: string): number | null {
	const match = texto.match(/\d+/);
	return match ? Number(match[0]) : null;
}

export async function POST(request: Request) {
	let telefonoGlobal = '';

	try {
		const { telefono, contenido } = await request.json();
		telefonoGlobal = telefono;

		if (!contenido) {
			return NextResponse.json(
				{ ok: false, error: 'Datos incompletos' },
				{ status: 400 },
			);
		}

		const texto = contenido.toLowerCase().trim();

		const numeroSujeto = extraerNumero(texto);
		const esCancelar = texto.includes('cancelar') || texto.includes('cancel');

		const quiereLista = texto.includes('lista') || texto.includes('otra');

		const ahora = new Date();

		const mensajeReciente = await prisma.mensaje.findFirst({
			where: {
				cita: {
					estado: {
						in: [EstadoCita.PENDIENTE, EstadoCita.CONFIRMADA],
					},
				},
			},
			orderBy: {
				createdAt: 'desc',
			},
			include: {
				cita: true,
			},
		});

		if (!mensajeReciente || !mensajeReciente.cita) {
			return NextResponse.json({
				ok: false,
				error: 'Sin contexto',
				mensaje:
					'No pudimos procesar tu respuesta. Por favor contactate con un asesor.',
				telefono,
			});
		}

		const telefonoBusqueda = mensajeReciente.cita.pacienteTelefono;

		const citas = await prisma.cita.findMany({
			where: {
				pacienteTelefono: telefonoBusqueda,
				estado: { in: [EstadoCita.PENDIENTE, EstadoCita.CONFIRMADA] },
				fechaCita: { gt: ahora },
			},
			orderBy: [{ fechaCita: 'asc' }, { id: 'asc' }],
		});

		if (citas.length === 0) {
			return NextResponse.json({
				ok: false,
				error: 'No hay citas activas',
				mensaje: 'No tenés citas activas programadas en este momento.',
				telefono: telefonoBusqueda,
			});
		}

		if (quiereLista || (citas.length > 1 && !numeroSujeto && !esCancelar)) {
			let respuesta = 'Tenés estas citas activas:\n\n';

			citas.forEach((c, i) => {
				const dt = DateTime.fromJSDate(c.fechaCita).setZone('America/Bogota');
				const estado =
					c.estado === EstadoCita.CONFIRMADA ? ' (Confirmada ✅)' : '';

				respuesta += `${i + 1}. ${dt.toFormat(
					'dd/MM/yyyy HH:mm',
				)} - ${c.sede}${estado}\n`;
			});

			respuesta +=
				'\nRespondé con el número para confirmar o "cancelar [número]" para anular.';

			return NextResponse.json({
				ok: true,
				mensaje: respuesta,
				telefono: telefonoBusqueda,
			});
		}

		const indice =
			numeroSujeto && numeroSujeto <= citas.length
				? numeroSujeto - 1
				: citas.length === 1
					? 0
					: -1;

		if (indice === -1) {
			return NextResponse.json({
				ok: false,
				error: 'Cita no identificada',
				mensaje:
					'No pudimos identificar la cita. Respondé con el número correcto.',
				telefono: telefonoBusqueda,
			});
		}

		const cita = citas[indice];

		if (esCancelar) {
			await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/cancelaciones`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					citaId: cita.id,
					pacienteNombre: cita.pacienteNombre,
					pacienteTelefono: cita.pacienteTelefono,
					fechaCita: cita.fechaCita,
					sede: cita.sede,
					profesional: cita.profesional,
					fuente: cita.fuente,
				}),
			});

			await prisma.cita.update({
				where: { id: cita.id },
				data: { estado: EstadoCita.CANCELADA },
			});

			return NextResponse.json({
				ok: true,
				action: 'CANCELADA',
				mensaje:
					'Tu solicitud de cancelación fue recibida. En breve será gestionada. ✅',
				telefono: telefonoBusqueda,
			});
		}

		if (/^\d+$/.test(texto)) {
			if (cita.estado === EstadoCita.PENDIENTE) {
				await prisma.cita.update({
					where: { id: cita.id },
					data: { estado: EstadoCita.CONFIRMADA },
				});
			}

			return NextResponse.json({
				ok: true,
				action: 'CONFIRMADA',
				mensaje: 'Tu cita ha sido confirmada correctamente. ✅',
				telefono: telefonoBusqueda,
			});
		}

		return NextResponse.json({
			ok: false,
			error: 'No se entendió',
			mensaje:
				'No entendimos tu respuesta. Respondé con el número o "cancelar [número]".',
			telefono: telefonoBusqueda,
		});
	} catch (error) {
		console.error('[SERVER_ERROR]:', error);

		return NextResponse.json(
			{
				ok: false,
				error: 'Error interno',
				mensaje: 'Lo siento, hubo un error técnico. Intentá más tarde.',
				telefono: telefonoGlobal,
			},
			{ status: 500 },
		);
	}
}
