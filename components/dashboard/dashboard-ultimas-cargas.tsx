'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboard } from './use-dashboard';

export function DashboardUltimasCargas() {
	const { cargas } = useDashboard();

	return (
		<Card className='h-full flex flex-col'>
			<CardHeader>
				<CardTitle className='text-lg'>Últimas Cargas</CardTitle>
			</CardHeader>

			<CardContent className='space-y-3'>
				{cargas.slice(0, 3).map((carga) => (
					<div
						key={carga.id}
						className='flex items-center justify-between py-2 border-b last:border-b-0'
					>
						<div>
							<p className='text-sm font-medium'>{carga.nombreArchivo}</p>
							<p className='text-xs text-muted-foreground'>
								{carga.tipoFuente} · {carga.totalCitas} citas
							</p>
						</div>

						<span className='text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium'>
							{carga.citasNuevas} nuevas
						</span>
					</div>
				))}
			</CardContent>
		</Card>
	);
}
