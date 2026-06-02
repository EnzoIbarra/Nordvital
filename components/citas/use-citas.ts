'use client';

import { useEffect, useState } from 'react';
import { Cita, FiltrosCitas } from '@/types';

interface UseCitasParams {
	search: string;
	filters: FiltrosCitas;
	page: number;
}

export function useCitas({ search, filters, page }: UseCitasParams) {
	const [citas, setCitas] = useState<Cita[]>([]);
	const [total, setTotal] = useState(0);
	const [loading, setLoading] = useState(false);

	async function fetchCitas() {
		setLoading(true);

		try {
			const params = new URLSearchParams();

			if (search) params.append('search', search);

			Object.entries(filters).forEach(([key, value]) => {
				if (value) params.append(key, value);
			});

			params.append('page', String(page));
			params.append('pageSize', '50');

			const res = await fetch(`/api/citas?${params.toString()}`);

			if (!res.ok) {
				throw new Error('Error obteniendo citas');
			}

			const json = await res.json();

			setCitas(json.data);
			setTotal(json.total);
		} catch (error) {
			console.error('Error en useCitas:', error);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchCitas();
	}, [search, filters, page]);

	return {
		citas,
		total,
		loading,
		refresh: fetchCitas,
	};
}
