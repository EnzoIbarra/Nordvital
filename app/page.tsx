'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import Link from 'next/link';

import { DashboardStats } from '@/components/dashboard/dashboard-stats';
import { DashboardUltimasCargas } from '@/components/dashboard/dashboard-ultimas-cargas';
import { DashboardAccionesRapidas } from '@/components/dashboard/dashboard-acciones-rapidas';

export default function Dashboard() {
	return (
		<LayoutWrapper>
			<div className='p-8'>
				<div className='flex items-center justify-between mb-8'>
					<div>
						<h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>

						<p className='text-muted-foreground'>
							Resumen del estado actual de citas y recordatorios
						</p>
					</div>

					<Link href='/cargas'>
						<Button className='gap-2 hover:bg-teal-600 cursor-pointer'>
							<Upload className='w-4 h-4' />
							Subir Excel
						</Button>
					</Link>
				</div>

				<DashboardStats />

				<div className='grid gap-6 md:grid-cols-2 items-stretch mb-8'>
					<DashboardUltimasCargas />
					<DashboardAccionesRapidas />
				</div>
			</div>
		</LayoutWrapper>
	);
}
