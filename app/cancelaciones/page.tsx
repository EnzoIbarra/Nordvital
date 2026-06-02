'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { PageHeader } from '@/components/shared';
import { XCircle } from 'lucide-react';
import { useCancelaciones } from '@/components/cancelaciones/use-cancelaciones';
import { CancelacionesStats } from '@/components/cancelaciones/cancelaciones-stats';
import { CancelacionesPendientes } from '@/components/cancelaciones/cancelaciones-pendientes';
import { CancelacionesHistorial } from '@/components/cancelaciones/cancelaciones-historial';

export default function CancelacionesPage() {
	const { cancelaciones, gestionarCancelacion } = useCancelaciones();

	return (
		<LayoutWrapper>
			<div className='p-8'>
				<PageHeader
					icon={XCircle}
					title='Cancelaciones'
					description='Citas canceladas por WhatsApp'
				/>

				<CancelacionesStats cancelaciones={cancelaciones} />

				<CancelacionesPendientes
					cancelaciones={cancelaciones}
					onGestionar={gestionarCancelacion}
				/>

				<CancelacionesHistorial cancelaciones={cancelaciones} />
			</div>
		</LayoutWrapper>
	);
}
