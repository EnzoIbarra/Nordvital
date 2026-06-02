'use client';

import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function AdminsTable() {
	const [admins, setAdmins] = useState<any[]>([]);

	async function loadAdmins() {
		const res = await fetch('/api/admins');
		if (!res.ok) {
			setAdmins([]);
			return;
		}
		const data = await res.json();
		setAdmins(Array.isArray(data) ? data : []);
	}

	async function confirmDelete(id: string) {
		const confirm = await new Promise<boolean>((resolve) => {
			toast('¿Eliminar administrador?', {
				description: 'Esta acción no se puede deshacer.',
				action: {
					label: 'Eliminar',
					onClick: () => resolve(true),
				},
				cancel: {
					label: 'Cancelar',
					onClick: () => resolve(false),
				},
				actionButtonStyle: {
					background: 'rgb(239 68 68)',
					color: 'white',
				},
				duration: 6000,
			});
		});

		if (!confirm) return;

		await deleteAdmin(id);
	}

	async function deleteAdmin(id: string) {
		try {
			const res = await fetch(`/api/admins/${id}`, {
				method: 'DELETE',
			});

			if (!res.ok) {
				toast.error('No se pudo eliminar el administrador');
				return;
			}

			toast.success('Administrador eliminado');

			loadAdmins();
		} catch {
			toast.error('Error eliminando administrador');
		}
	}

	useEffect(() => {
		loadAdmins();
	}, []);

	return (
		<div className='rounded-xl border bg-card'>
			<table className='w-full text-sm'>
				<thead>
					<tr className='border-b'>
						<th className='text-left p-4'>Nombre</th>
						<th className='text-left p-4'>Email</th>
						<th className='text-left p-4'>Fecha de Creación</th>
						<th className='text-left p-4'>Último Acceso</th>
						<th className='text-left p-4'>Acciones</th>
					</tr>
				</thead>

				<tbody>
					{admins.length === 0 ? (
						<tr>
							<td colSpan={5} className='p-6 pt-20 pb-20 text-center justify-center text-sm text-muted-foreground'>
								Tabla de administradores vacía. Agrega un nuevo administrador
								para gestionar.
							</td>
						</tr>
					) : (
						admins.map((admin) => (
							<tr key={admin.id} className='border-b'>
								<td className='p-4'>{admin.nombre}</td>
								<td className='p-4'>{admin.email}</td>
								<td className='p-4'>
									{new Date(admin.createdAt).toLocaleDateString()}
								</td>
								<td className='p-4'>
									{admin.lastAccessAt
										? new Date(admin.lastAccessAt).toLocaleDateString()
										: 'Nunca'}
								</td>

								<td className='p-4'>
									<Button
										variant='destructive'
										size='sm'
										onClick={() => confirmDelete(admin.id)}
									>
										<Trash2 className='w-4 h-4' />
									</Button>
								</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
}
