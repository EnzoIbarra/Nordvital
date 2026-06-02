import { NextResponse } from 'next/server';
import { processBotLogic } from '@/lib/bot-logic';
import { prisma } from '@/lib/prisma';

console.log('🔥 WEBHOOK BACKEND ACTIVADO');

export async function POST(req: Request) {
	try {
		const body = await req.json();

		if (body.event === 'messages.upsert' && !body.data.key.fromMe) {
			const message = body.data;

			const remoteJid = message.key.remoteJid;

			let senderTelefono = null;

			if (remoteJid && remoteJid.includes('@')) {
				senderTelefono = remoteJid.split('@')[0];
			}

			if (senderTelefono) {
				await prisma.whatsappContact.upsert({
					where: { jid: remoteJid },
					update: { telefono: senderTelefono },
					create: {
						jid: remoteJid,
						telefono: senderTelefono,
					},
				});
			}

			const telefono = remoteJid;

			const contenido =
				message.message?.conversation ||
				message.message?.extendedTextMessage?.text ||
				'';

			const baseUrl =
				process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

			const resTurnos = await fetch(`${baseUrl}/api/respuestas`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					telefono,
					contenido,
				}),
			});

			const data = await resTurnos.json();

			if (data.ok && data.mensaje) {
				const n8nRes = await fetch(process.env.N8N_RESPUESTA_URL!, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						telefono: data.telefono,
						mensaje: data.mensaje,
						jid: remoteJid,
					}),
				});

				console.log(`[N8N RESPONSE]: ${n8nRes.status}`);
			} else {
				console.log('⚠️ Respuesta no procesada, NO se envía nada');
			}
		}

		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error('[WEBHOOK_ERROR]:', error);
		return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
	}
}
