'use client';

import { useEffect, useState } from 'react';

interface Estadisticas {
	totalCitas: number;
	citasConfirmadas: number;
	citasCanceladas: number;
	citasPendientes: number;
	mensajesFallidos: number;
}

export function useDashboard() {
	const [stats, setStats] = useState<Estadisticas | null>(null);
	const [cargas, setCargas] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			try {
				const [statsRes, cargasRes] = await Promise.all([
					fetch('/api/dashboard'),
					fetch('/api/cargas?limit=3'),
				]);

				const statsJson = await statsRes.json();
				const cargasJson = await cargasRes.json();

				setStats(statsJson);
				setCargas(cargasJson.data);
			} finally {
				setLoading(false);
			}
		}

		load();
	}, []);

	return {
		stats,
		cargas,
		loading,
	};
}
