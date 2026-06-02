import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
	try {
		const { telefono, jid } = await req.json();

		if (!telefono || !jid) {
			return NextResponse.json({ ok: false });
		}

		await prisma.whatsappContact.upsert({
			where: { jid },
			update: { telefono },
			create: { telefono, jid },
		});

		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error(error);
		return NextResponse.json({ ok: false });
	}
}
