import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cancelacion } from '@/types';

interface Props {
	cancelaciones: Cancelacion[];
}

export function CancelacionesStats({ cancelaciones }: Props) {
	const pendientes = cancelaciones.filter((c) => !c.gestionada);
	const gestionadas = cancelaciones.filter((c) => c.gestionada);

	return (
		<div className='grid md:grid-cols-2 gap-4 mb-8'>
			<Card>
				<CardHeader>
					<CardTitle className='text-base'>Pendientes de Gestionar</CardTitle>
				</CardHeader>
				<CardContent>
					<p className='text-3xl font-bold text-destructive'>
						{pendientes.length}
					</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle className='text-base'>Ya Gestionadas</CardTitle>
				</CardHeader>
				<CardContent>
					<p className='text-3xl font-bold text-green-600'>
						{gestionadas.length}
					</p>
				</CardContent>
			</Card>
		</div>
	);
}
