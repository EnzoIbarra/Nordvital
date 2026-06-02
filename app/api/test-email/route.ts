import { NextResponse } from 'next/server';
import { sendCancelAlertEmail } from '@/lib/email/sendAlertEmail';

export async function GET() {
	try {
		await sendCancelAlertEmail({
			pacienteNombre: 'Paciente Test',
			fechaCita: '27/02/2026 10:00',
			sede: 'Sede Norte',
			consultorio: '101',
		});

		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ ok: false, error: 'Error enviando email' },
			{ status: 500 },
		);
	}
}
