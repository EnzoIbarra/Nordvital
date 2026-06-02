'use client';

import { Card, CardContent } from '@/components/ui/card';
import { DataTable, EmptyState, type TableColumn } from '@/components/shared';
import { BadgeStatus } from '@/components/shared/badge-status';
import { XCircle, Phone } from 'lucide-react';
import { Cancelacion, FuenteCita } from '@/types';

interface Props {
	cancelaciones: Cancelacion[];
}

function formatFechaCita(iso: string) {
	const d = new Date(iso);

	const fechaCO = new Date(
		d.toLocaleString('en-US', { timeZone: 'America/Bogota' }),
	);

	return `${fechaCO.toLocaleDateString('es-CO')} ${fechaCO.toLocaleTimeString(
		'es-CO',
		{
			hour: '2-digit',
			minute: '2-digit',
		},
	)}`;
}

export function CancelacionesHistorial({ cancelaciones }: Props) {
	const gestionadas = cancelaciones.filter((c) => c.gestionada);

	const columns: TableColumn<Cancelacion>[] = [
		{
			key: 'pacienteNombre',
			label: 'Paciente',
			className: 'font-medium',
		},
		{
			key: 'pacienteTelefono',
			label: 'Teléfono',
			render: (value: string) => (
				<a
					href={`https://wa.me/${value.replace(/\D/g, '')}`}
					target='_blank'
					rel='noopener noreferrer'
					className='text-primary hover:underline flex items-center gap-1 text-sm'
				>
					<Phone className='w-3 h-3' />
					{value}
				</a>
			),
		},
		{
			key: 'fechaCita',
			label: 'Cita Original',
			render: (value: string) => (
				<span className='text-sm'>{formatFechaCita(value)}</span>
			),
		},
		{
			key: 'sede',
			label: 'Sede',
			className: 'text-sm',
		},
		{
			key: 'profesional',
			label: 'Profesional',
			render: (value?: string) => (
				<span className='text-sm'>{value || '—'}</span>
			),
		},
		{
			key: 'fuente',
			label: 'Cancelar en',
			render: (value: FuenteCita) => (
				<span className='text-xs font-semibold bg-orange-50 text-orange-700 px-2 py-1 rounded border border-orange-200'>
					{value}
				</span>
			),
		},
		{
			key: 'fechaCancelacion',
			label: 'Cancelada',
			render: (value: string) => (
				<span className='text-sm text-muted-foreground'>
					{new Date(value).toLocaleString('es-CO')}
				</span>
			),
		},
		{
			key: 'gestionada',
			label: 'Estado',
			render: (value: boolean) => (
				<BadgeStatus
					status={value ? 'gestionada' : 'pendiente'}
					type='custom'
					colorMap={{
						gestionada: 'bg-green-50 text-green-700 border-green-200',
						pendiente: 'bg-yellow-50 text-yellow-700 border-yellow-200',
					}}
				/>
			),
		},
	];

	return (
		<div>
			<h3 className='text-lg font-semibold mt-7 mb-4'>
				Historial de Cancelaciones
			</h3>

			<Card>
				<CardContent className='p-6'>
					{gestionadas.length === 0 ? (
						<EmptyState
							icon={XCircle}
							title='Sin historial'
							description='Aún no hay cancelaciones procesadas'
						/>
					) : (
						<DataTable columns={columns} data={gestionadas} />
					)}
				</CardContent>
			</Card>
		</div>
	);
}
