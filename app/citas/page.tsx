'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/shared';
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { useCitas } from '@/components/citas/use-citas';
import { CitasFilters } from '@/components/citas/citas-filters';
import { CitasTable } from '@/components/citas/citas-table';
import { CitasStats } from '@/components/citas/citas-stats';
import { FiltrosCitas } from '@/types';

export default function CitasPage() {
	const [search, setSearch] = useState('');
	const [filters, setFilters] = useState<FiltrosCitas>({});
	const [page, setPage] = useState(1);

	const { citas, total, loading } = useCitas({ search, filters, page });

	function handleFilterChange(key: string, value: string) {
		if (!value) {
			const { [key as keyof FiltrosCitas]: _, ...rest } = filters;
			setFilters(rest);
		} else {
			setFilters((prev) => ({
				...prev,
				[key]: value,
			}));
		}
	}

	function handleReset() {
		setSearch('');
		setFilters({});
		setPage(1);
	}

	return (
		<LayoutWrapper>
			<div className='p-8'>
				<PageHeader
					icon={Calendar}
					title='Citas'
					description='Gestiona y monitorea todas las citas'
				/>

				<CitasFilters
					filters={filters}
					search={search}
					onSearchChange={setSearch}
					onFilterChange={handleFilterChange}
					onReset={handleReset}
				/>

				<Card>
					<div className='p-6'>
						<CitasStats total={total} current={citas.length} />

						<CitasTable
							citas={citas}
							loading={loading}
							page={page}
							setPage={setPage}
							total={total}
						/>
					</div>
				</Card>
			</div>
		</LayoutWrapper>
	);
}
