'use client';

import { StatCard } from '@/components/shared';
import {
	Calendar,
	CheckCircle2,
	XCircle,
	Clock,
	AlertTriangle,
} from 'lucide-react';
import { useDashboard } from './use-dashboard';

export function DashboardStats() {
	const { stats } = useDashboard();

	if (!stats) return null;

	const statCards = [
		{
			title: 'Total Citas',
			value: stats.totalCitas,
			icon: Calendar,
		},
		{
			title: 'Confirmadas',
			value: stats.citasConfirmadas,
			icon: CheckCircle2,
		},
		{
			title: 'Canceladas',
			value: stats.citasCanceladas,
			icon: XCircle,
		},
		{
			title: 'Pendientes',
			value: stats.citasPendientes,
			icon: Clock,
		},
		{
			title: 'Mensajes Fallidos',
			value: stats.mensajesFallidos,
			icon: AlertTriangle,
		},
	];

	return (
		<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-8'>
			{statCards.map((stat) => (
				<StatCard
					key={stat.title}
					title={stat.title}
					value={stat.value}
					icon={stat.icon}
				/>
			))}
		</div>
	);
}
