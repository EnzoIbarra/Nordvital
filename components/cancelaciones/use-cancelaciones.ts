'use client';

import { useEffect, useState } from 'react';
import { Cancelacion } from '@/types';
import { useRouter } from 'next/navigation';

export function useCancelaciones() {
	const [cancelaciones, setCancelaciones] = useState<Cancelacion[]>([]);
	const [loading, setLoading] = useState(true);
	const router = useRouter();

	async function fetchCancelaciones() {
		try {
			const res = await fetch('/api/cancelaciones');
			const data = await res.json();
			if (data.ok) {
				setCancelaciones(data.cancelaciones);
			}
		} finally {
			setLoading(false);
		}
	}

	async function gestionarCancelacion(id: string) {
		await fetch(`/api/cancelaciones/${id}`, {
			method: 'PATCH',
		});

		setCancelaciones((prev) =>
			prev.map((c) => (c.id === id ? { ...c, gestionada: true } : c)),
		);
		router.refresh();
	}

	useEffect(() => {
		fetchCancelaciones();
	}, []);

	return {
		cancelaciones,
		loading,
		gestionarCancelacion,
		refresh: fetchCancelaciones,
	};
}
