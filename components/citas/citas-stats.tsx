'use client';

interface Props {
	total: number;
	current: number;
}

export function CitasStats({ total, current }: Props) {
	return (
		<div className='text-sm text-muted-foreground mb-4'>
			Mostrando <span className='font-semibold'>{current}</span> de{' '}
			<span className='font-semibold'>{total}</span> citas
		</div>
	);
}
