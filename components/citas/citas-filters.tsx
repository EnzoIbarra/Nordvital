'use client';

import { FilterBar, type FilterConfig } from '@/components/shared';
import { EstadoCita, FiltrosCitas } from '@/types';
import { FUENTES_CITA, SEDES } from '@/lib/constants';

interface Props {
	filters: FiltrosCitas;
	search: string;
	onSearchChange: (value: string) => void;
	onFilterChange: (key: string, value: string) => void;
	onReset: () => void;
}

export function CitasFilters({
	filters,
	search,
	onSearchChange,
	onFilterChange,
	onReset,
}: Props) {
	const filterConfigs: FilterConfig[] = [
		{
			key: 'estado',
			type: 'select',
			label: 'Estado',
			options: [
				{ value: EstadoCita.PENDIENTE, label: 'Pendiente' },
				{ value: EstadoCita.CONFIRMADA, label: 'Confirmada' },
				{ value: EstadoCita.CANCELADA, label: 'Cancelada' },
				{ value: EstadoCita.NO_RESPONDE, label: 'Sin respuesta' },
			],
		},
		{
			key: 'sede',
			type: 'select',
			label: 'Sede',
			options: SEDES.map((s) => ({ value: s, label: s })),
		},
		{
			key: 'fuente',
			type: 'select',
			label: 'Fuente',
			options: FUENTES_CITA,
		},
		{
			key: 'fechaInicio',
			type: 'date',
			label: 'Desde',
		},
		{
			key: 'fechaFin',
			type: 'date',
			label: 'Hasta',
		},
	];

	return (
		<FilterBar
			filters={filterConfigs}
			values={filters as Record<string, string>}
			onFilterChange={onFilterChange}
			onReset={onReset}
			onSearchChange={onSearchChange}
		/>
	);
}
