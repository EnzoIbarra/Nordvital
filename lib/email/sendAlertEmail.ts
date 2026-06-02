import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendAlertEmailParams {
	pacienteNombre: string;
	fechaCita: string;
	sede: string;
	consultorio?: string | null;
}

export async function sendCancelAlertEmail({
	pacienteNombre,
	fechaCita,
	sede,
	consultorio,
}: SendAlertEmailParams) {
	if (!process.env.EMAIL_FROM || !process.env.EMAIL_ALERT_DESTINATION) {
		throw new Error('Variables de entorno de email no configuradas');
	}

	const result = await resend.emails.send({
		from: process.env.EMAIL_FROM,
		to: process.env.EMAIL_ALERT_DESTINATION,
		subject: `Cancelación de cita - ${pacienteNombre}`,
		html: `
			<h2>Cancelación de cita</h2>
			<p><strong>Paciente:</strong> ${pacienteNombre}</p>
			<p><strong>Fecha:</strong> ${fechaCita}</p>
			<p><strong>Sede:</strong> ${sede}</p>
			<p><strong>Consultorio:</strong> ${consultorio ?? 'No especificado'}</p>
			<hr />
			<p>Este mensaje fue generado automáticamente por el sistema.</p>
		`,
	});

	console.log('RESEND RESULT:', result);

	return result;
}
