'use client';

import { Card, CardContent } from '@/components/ui/card';
import { DataTable, EmptyState, type TableColumn } from '@/components/shared';
import { FileText, Check, AlertCircle, Loader, Upload } from 'lucide-react';
import { Carga, EstadoCarga, FuenteCita } from '@/types';

interface Props {
	cargas: Carga[];
	loading?: boolean;
}

export function CargasTable({ cargas, loading = false }: Props) {
	const getStatusIcon = (estado: EstadoCarga) => {
		switch (estado) {
			case EstadoCarga.COMPLETADO:
				return <Check className='w-4 h-4 text-green-600' />;
			case EstadoCarga.PROCESANDO:
				return <Loader className='w-4 h-4 text-blue-600 animate-spin' />;
			case EstadoCarga.ERROR:
				return <AlertCircle className='w-4 h-4 text-red-600' />;
			default:
				return null;
		}
	};

	const columns: TableColumn<Carga>[] = [
		{
			key: 'nombreArchivo',
			label: 'Archivo',
			render: (value: string) => (
				<div className='flex items-center gap-2'>
					<FileText className='w-4 h-4 text-muted-foreground' />
					<span className='font-medium text-sm'>{value}</span>
				</div>
			),
		},
		{
			key: 'tipoFuente',
			label: 'Fuente',
			render: (value: FuenteCita) => (
				<span className='text-xs font-medium bg-muted px-2 py-1 rounded'>
					{value}
				</span>
			),
		},
		{
			key: 'createdAt',
			label: 'Fecha',
			render: (value: string) => new Date(value).toLocaleString('es-CO'),
			className: 'text-sm',
		},
		{
			key: 'totalCitas',
			label: 'Total',
			className: 'text-center font-semibold',
		},
		{
			key: 'citasNuevas',
			label: 'Nuevas',
			render: (value: number) => (
				<span className='text-green-600 font-semibold'>{value}</span>
			),
			className: 'text-center',
		},
		{
			key: 'citasDuplicadas',
			label: 'Duplicadas',
			render: (value: number) => (
				<span className='text-yellow-600 font-semibold'>{value}</span>
			),
			className: 'text-center',
		},
		{
			key: 'estado',
			label: 'Estado',
			render: (value: EstadoCarga) => (
				<div className='flex items-center gap-2'>
					{getStatusIcon(value)}
					<span className='text-xs font-medium capitalize'>
						{value.toLowerCase()}
					</span>
				</div>
			),
		},
	];

	return (
		<div>
			<h3 className='text-lg font-semibold mb-4'>Historial de Cargas</h3>

			<Card>
				<CardContent className='p-6'>
					{loading ? (
						<EmptyState
							icon={Upload}
							title='Cargando...'
							description='Obteniendo historial de cargas'
						/>
					) : cargas.length === 0 ? (
						<EmptyState
							icon={Upload}
							title='Sin cargas aún'
							description='Sube tu primer archivo Excel para comenzar'
						/>
					) : (
						<DataTable columns={columns} data={cargas} />
					)}
				</CardContent>
			</Card>
		</div>
	);
}
