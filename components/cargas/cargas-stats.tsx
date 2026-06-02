'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Carga } from '@/types';

interface Props {
	cargas: Carga[];
}

export function CargasStats({ cargas }: Props) {
	return (
		<div className='grid md:grid-cols-3 gap-4 mb-8'>
			<Card>
				<CardContent className='pt-6'>
					<p className='text-2xl font-bold'>{cargas.length}</p>
					<p className='text-xs text-muted-foreground'>Total de cargas</p>
				</CardContent>
			</Card>

			<Card>
				<CardContent className='pt-6'>
					<p className='text-2xl font-bold text-green-600'>
						{cargas.reduce((sum, c) => sum + c.citasNuevas, 0)}
					</p>
					<p className='text-xs text-muted-foreground'>Citas nuevas</p>
				</CardContent>
			</Card>

			<Card>
				<CardContent className='pt-6'>
					<p className='text-2xl font-bold text-yellow-600'>
						{cargas.reduce((sum, c) => sum + c.citasDuplicadas, 0)}
					</p>
					<p className='text-xs text-muted-foreground'>Duplicadas</p>
				</CardContent>
			</Card>
		</div>
	);
}
