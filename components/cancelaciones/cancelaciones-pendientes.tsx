'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Cancelacion } from '@/types';
import { Check } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
	cancelaciones: Cancelacion[];
	onGestionar: (id: string) => void;
}

export function CancelacionesPendientes({ cancelaciones, onGestionar }: Props) {
	const pendientes = cancelaciones.filter((c) => !c.gestionada);

	async function confirmGestion(id: string) {
		const confirm = await new Promise<boolean>((resolve) => {
			toast('¿Marcar cancelación como gestionada?', {
				description: 'La cita se marcará como CANCELADA.',
				action: {
					label: 'Confirmar',
					onClick: () => resolve(true),
				},
				cancel: {
					label: 'Cancelar',
					onClick: () => resolve(false),
				},
				actionButtonStyle: {
					background: 'rgb(34 197 94)',
					color: 'white',
				},
				duration: 6000,
			});
		});

		if (!confirm) return;

		try {
			await onGestionar(id);
			toast.success('Cancelación gestionada');
		} catch {
			toast.error('Error gestionando cancelación');
		}
	}

	if (pendientes.length === 0) {
		return (
			<Card>
				<CardContent className='p-6'>Sin cancelaciones pendientes</CardContent>
			</Card>
		);
	}

	return (
		<Card>
			<CardContent className='p-6 space-y-3'>
				{pendientes.map((cancelacion) => (
					<div
						key={cancelacion.id}
						className='border rounded-lg p-4 flex justify-between'
					>
						<div>
							<p className='font-semibold text-sm'>
								{cancelacion.pacienteNombre}
							</p>
							<p className='text-xs text-muted-foreground'>
								{cancelacion.sede}
							</p>
						</div>

						<Button size='sm' onClick={() => confirmGestion(cancelacion.id)}>
							<Check className='w-3 h-3 mr-1' />
							Gestionar
						</Button>
					</div>
				))}
			</CardContent>
		</Card>
	);
}
