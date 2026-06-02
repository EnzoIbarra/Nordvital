'use client';

import { useState } from 'react';
import { DataTable, EmptyState, type TableColumn } from '@/components/shared';
import { BadgeStatus } from '@/components/shared/badge-status';
import { Phone, MessageCircle, ArrowUpDown } from 'lucide-react';
import { Cita, EstadoCita } from '@/types';
import { DateTime } from 'luxon';

function formatFechaCita(iso: string) {
	const dt = DateTime.fromISO(iso).setZone('America/Bogota');

	return {
		fecha: dt.toFormat('dd/MM/yyyy'),
		hora: dt.toFormat('HH:mm'),
	};
}

interface Props {
	citas: Cita[];
	loading: boolean;
	page: number;
	setPage: (page: number) => void;
	total: number;
}

export function CitasTable({ citas, loading, page, setPage, total }: Props) {
	const [asc, setAsc] = useState(true);

	const sortedCitas = [...citas].sort((a, b) => {
		const fa = DateTime.fromISO(a.fechaCita).toMillis();
		const fb = DateTime.fromISO(b.fechaCita).toMillis();

		return asc ? fa - fb : fb - fa;
	});

	const totalPages = Math.ceil(total / 50);

	const columns: TableColumn<Cita>[] = [
		{
			key: 'pacienteNombre',
			label: 'Paciente',
		},
		{
			key: 'pacienteTelefono',
			label: 'Teléfono',
			render: (value?: string | null) => {
				if (!value) {
					return <span className='text-sm text-muted-foreground'>—</span>;
				}

				const cleaned = value.replace(/\D/g, '');

				return (
					<a
						href={`https://wa.me/${cleaned}`}
						target='_blank'
						className='flex items-center gap-1 text-sm text-primary'
					>
						<Phone className='w-3 h-3' />
						{value}
					</a>
				);
			},
		},
		{
			key: 'fechaCita',
			label: (
				<div
					className='flex items-center gap-1 cursor-pointer select-none'
					onClick={() => setAsc(!asc)}
				>
					Fecha / Hora
					<ArrowUpDown className='w-3 h-3' />
				</div>
			) as unknown as string,
			render: (value: string) => {
				const { fecha, hora } = formatFechaCita(value);

				return (
					<div>
						<p className='font-medium'>{fecha}</p>
						<p className='text-xs text-muted-foreground'>{hora}</p>
					</div>
				);
			},
		},
		{
			key: 'profesional',
			label: 'Profesional',
			render: (value?: string | null) => {
				if (!value) {
					return <span className='text-sm text-muted-foreground'>—</span>;
				}

				return (
					<span className='text-sm capitalize'>{value.toLowerCase()}</span>
				);
			},
		},
		{
			key: 'sede',
			label: 'Sede',
			render: (value?: string | null) => {
				if (!value) {
					return <span className='text-sm text-muted-foreground'>—</span>;
				}

				return <span className='text-sm'>{value}</span>;
			},
		},
		{
			key: 'fuente',
			label: 'Fuente',
		},
		{
			key: 'estado',
			label: 'Estado',
			render: (value: EstadoCita) => <BadgeStatus status={value} type='cita' />,
		},
	];

	if (!loading && citas.length === 0) {
		return (
			<EmptyState
				icon={MessageCircle}
				title='No hay citas'
				description='Ajusta los filtros'
			/>
		);
	}

	return (
		<div className='space-y-4'>
			<DataTable columns={columns} data={sortedCitas} />

			<div className='flex items-center justify-center gap-4'>
				<button
					onClick={() => setPage(Math.max(page - 1, 1))}
					disabled={page === 1}
					className='w-8 h-8 flex items-center justify-center rounded-full border hover:bg-muted disabled:opacity-50'
				>
					{'<'}
				</button>

				<span className='text-sm'>
					Página {page} de {totalPages || 1}
				</span>

				<button
					onClick={() => setPage(Math.min(page + 1, totalPages || 1))}
					disabled={page === totalPages || totalPages === 0}
					className='w-8 h-8 flex items-center justify-center rounded-full border hover:bg-muted disabled:opacity-50'
				>
					{'>'}
				</button>
			</div>
		</div>
	);
}
