'use client';

import { useEffect, useState } from 'react';
import { Carga } from '@/types';

export function useCargas() {
	const [cargas, setCargas] = useState<Carga[]>([]);
	const [loading, setLoading] = useState(true);

	async function fetchCargas() {
		try {
			const res = await fetch('/api/cargas');
			const json = await res.json();
			setCargas(json.data ?? []);
		} catch (error) {
			console.error('Error fetching cargas:', error);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchCargas();
	}, []);

	return {
		cargas,
		loading,
		refresh: fetchCargas,
	};
}
