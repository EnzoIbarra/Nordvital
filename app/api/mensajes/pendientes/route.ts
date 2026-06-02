import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EstadoMensaje, EstadoCita } from '@prisma/client';

function normalizarTelefonoCO(tel: string | null): string | null {
	if (!tel) return null;

	const limpio = tel.replace(/\D/g, '');

	if (limpio.length === 10) return '57' + limpio;

	if (limpio.length >= 11) return limpio;

	return limpio;
}

export async function GET() {
	try {
		const ahora = new Date();

		const mensajes = await prisma.mensaje.findMany({
			where: {
				estado: EstadoMensaje.PENDIENTE,
				enviadoAt: null,
				enviarEn: {
					lte: ahora,
				},
				AND: [
					{ cita: { pacienteTelefono: { not: null } } },
					{ cita: { pacienteTelefono: { not: '' } } },
					{ cita: { estado: { not: EstadoCita.CANCELADA } } },
					{ cita: { fechaCita: { gt: ahora } } },
				],
			},
			include: {
				cita: {
					select: {
						id: true,
						pacienteNombre: true,
						pacienteTelefono: true,
						fechaCita: true,
						sede: true,
						profesional: true,
						fuente: true,
					},
				},
			},
			orderBy: {
				enviarEn: 'asc',
			},
			take: 50,
		});

		const agrupados = new Map<
			string,
			{
				telefono: string;
				citas: any[];
				mensajesIds: string[];
			}
		>();

		for (const msg of mensajes) {
			const telefonoRaw = msg.cita.pacienteTelefono;
			const telefono = normalizarTelefonoCO(telefonoRaw);

			if (!telefono) continue;

			if (!agrupados.has(telefono)) {
				agrupados.set(telefono, {
					telefono,
					citas: [],
					mensajesIds: [],
				});
			}

			const grupo = agrupados.get(telefono)!;

			grupo.citas.push(msg.cita);
			grupo.mensajesIds.push(msg.id);
		}

		const resultado = await Promise.all(
			Array.from(agrupados.values()).map(async (grupo) => {
				const citas = grupo.citas.sort(
					(a, b) =>
						new Date(a.fechaCita).getTime() - new Date(b.fechaCita).getTime(),
				);

				const nombre = citas[0]?.pacienteNombre ?? 'Paciente';

				let texto = `Bienvenido a Nordvital IPS. Al continuar, acepta el tratamiento de Datos Personales (www.nordvitalips.com/Pagina-nordvitalips/html/nuestras-politicas.php).\n\n`;

				texto += `Sr(a): ${nombre}, nos estamos comunicando con usted para confirmar su(s) cita(s):\n\n`;

				texto += `Tiene las siguientes citas:\n\n`;

				citas.forEach((c, index) => {
					texto += `${index + 1}. ${new Date(c.fechaCita).toLocaleString(
						'es-CO',
						{
							timeZone: 'America/Bogota',
						},
					)} - ${c.sede}\n`;
				});

				texto += `\nRecuerde asistir con 30 minutos de anticipación con su documento de identidad y soportes.\n\n`;

				texto += `📌 ¿Cómo confirmar una cita?\n`;
				texto += `Responda únicamente con el número de la cita:\n`;
				texto += `Ejemplo:\n`;
				texto += `1 → confirma la cita 1\n`;
				texto += `2 → confirma la cita 2\n\n`;

				texto += `⚠️ Importante: envíe un solo número por mensaje.\n\n`;

				texto += `📌 ¿Cómo cancelar una cita?\n`;
				texto += `Escriba:\n`;
				texto += `CANCELAR 1 → cancela la cita 1\n`;
				texto += `CANCELAR 2 → cancela la cita 2\n\n`;

				texto += `📌 ¿No sabe cuál cancelar?\n`;
				texto += `Escriba:\n`;
				texto += `CANCELAR OTRA\n`;
				texto += `y le volveremos a enviar el listado de citas.\n`;
				texto += `En caso de cancelar, debe enviar su: Documento de identidad, parentesco de quien cancela la consulta y motivo de la cancelación.\n\n`;

				texto += `⚠️ Importante: no combine varias acciones en un mismo mensaje.\n\n`;

				texto += `Después de su mensaje, procesaremos su solicitud en unos minutos.\n\n`;

				texto += `¡Que tenga un excelente día!`;

				const contacto = await prisma.whatsappContact.findFirst({
					where: {
						telefono: grupo.telefono,
					},
				});

				return {
					telefono: grupo.telefono,
					jid: contacto?.jid || null,
					texto,
					mensajesIds: grupo.mensajesIds,
				};
			}),
		);

		return NextResponse.json({
			ok: true,
			count: resultado.length,
			data: resultado,
		});
	} catch (error) {
		console.error('Error obteniendo mensajes pendientes:', error);

		return NextResponse.json(
			{ ok: false, error: 'Error obteniendo mensajes pendientes' },
			{ status: 500 },
		);
	}
}
