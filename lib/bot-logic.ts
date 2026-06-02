import { evolution } from './evolution';

export async function processBotLogic(jid: string, incomingText: string) {
	const message = incomingText.toLowerCase().trim();

	const phone = jid.split('@')[0];

	if (message === 'hola' || message === 'buen día') {
		await evolution.sendText(
			phone,
			'¡Hola! Bienvido a Nordvital. 🏥 ¿En qué puedo ayudarte hoy?',
		);

		return;
	}

	if (message.includes('turno')) {
		await evolution.sendText(
			phone,
			'Para gestionar un turno, por favor envianos tu número de DNI.',
		);

		return;
	}

	await evolution.sendText(
		phone,

		'Gracias por comunicarte. He recibido tu mensaje: "' +
			incomingText +
			'". Un asesor te contactará pronto.',
	);
}
