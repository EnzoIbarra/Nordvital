import axios from 'axios';

const api = axios.create({
	baseURL: 'http://localhost:8080',
	headers: { apikey: 'NdVtl2026WaBotxK9mP' },
});

export const evolution = {
	sendText: async (telefono: string, texto: string) => {
		try {
			const { data } = await api.post('/message/sendText/nordvital', {
				number: telefono.includes('@') ? telefono : `${telefono}`,
				text: texto,
				delay: 1200,
			});
			return data;
		} catch (error) {
			console.error('Error enviando WhatsApp:', error);
			return null;
		}
	},
};
