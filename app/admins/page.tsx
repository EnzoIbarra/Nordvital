'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { AdminsTable } from '@/components/admins/adminsTable';
import { CreateAdminDialog } from '@/components/admins/createAdminDialog';

export default function AdminsPage() {
	return (
		<LayoutWrapper>
			<div className='p-8'>
				<div className='flex items-center justify-between mb-8'>
					<div>
						<h1 className='text-3xl font-bold tracking-tight'>
							Administradores
						</h1>

						<p className='text-muted-foreground'>
							Gestiona los usuarios administradores del sistema
						</p>
					</div>

					<CreateAdminDialog />
				</div>

				<AdminsTable />
			</div>
		</LayoutWrapper>
	);
}
