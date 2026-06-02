'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Calendar, XCircle } from 'lucide-react';
import Link from 'next/link';

export function DashboardAccionesRapidas() {
	return (
		<Card className='h-full bg-linear-to-r from-primary/5 to-secondary/5 border-primary/10'>
			<CardHeader>
				<CardTitle className='text-lg'>Acciones Rápidas</CardTitle>
			</CardHeader>

			<CardContent className='flex flex-wrap gap-3'>
				<Link href='/cargas'>
					<Button className='cursor-pointer hover:bg-teal-600'>
						<Upload className='w-4 h-4 mr-2' />
						Subir Excel
					</Button>
				</Link>

				<Link href='/citas'>
					<Button variant='outline' className='hover:text-primary cursor-pointer'>
						<Calendar className='w-4 h-4 mr-2' />
						Ver Citas
					</Button>
				</Link>

				<Link href='/cancelaciones'>
					<Button variant='outline' className='hover:text-primary cursor-pointer'>
						<XCircle className='w-4 h-4 mr-2' />
						Cancelaciones
					</Button>
				</Link>
			</CardContent>
		</Card>
	);
}
