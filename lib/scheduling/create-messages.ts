import { prisma } from '@/lib/prisma';
import { TipoMensaje, EstadoMensaje } from '@prisma/client';

interface CitaInput {
	id: string;
	fechaCita: Date;
	pacienteTelefono: string | null;
}

export async function createMessagesForCitas(citas: CitaInput[]) {
	const now = new Date();

	for (const cita of citas) {
		const fecha = new Date(cita.fechaCita);

		const asignacion = new Date();
		const diaAntes = new Date(fecha.getTime() - 24 * 60 * 60 * 1000);
		const tresHoras = new Date(fecha.getTime() - 3 * 60 * 60 * 1000);

		const mensajes = [
			{
				tipo: TipoMensaje.ASIGNACION,
				enviarEn: asignacion,
			},
			...(diaAntes > now
				? [{ tipo: TipoMensaje.DIA_ANTES, enviarEn: diaAntes }]
				: []),
			...(tresHoras > now
				? [{ tipo: TipoMensaje.TRES_HORAS, enviarEn: tresHoras }]
				: []),
		];

		for (const msg of mensajes) {
			await prisma.mensaje.create({
				data: {
					citaId: cita.id,
					telefono: cita.pacienteTelefono ?? null,
					tipo: msg.tipo,
					estado: EstadoMensaje.PENDIENTE,
					enviarEn: msg.enviarEn,
				},
			});
		}
	}
}
