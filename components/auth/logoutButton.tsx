'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function LogoutButton() {
	const router = useRouter();

	const handleLogout = async () => {
		const confirm = await new Promise<boolean>((resolve) => {
			toast('¿Cerrar sesión?', {
				description: 'Tendrás que iniciar sesión nuevamente.',
				action: {
					label: 'Salir',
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

		await fetch('/api/auth/logout', { method: 'POST' });

		router.push('/login');
		router.refresh();
	};

	return (
		<div className='px-2'>
			<button
				onClick={handleLogout}
				className='
					group
					w-full
					flex items-center gap-3
					rounded-lg
					px-4 py-3
					text-left
					text-sidebar-foreground
					relative
					overflow-hidden
					transition-colors
				'
			>
				<span
					className='
						absolute
						inset-y-0
						left-1/2
						w-0
						rounded-lg
						bg-linear-to-r
						from-teal-300/10
						via-teal-400/20
						to-teal-500/70
						backdrop-blur-sm
						group-hover:w-full
						group-hover:left-0
						transition-all
						duration-600
						ease-out
					'
				/>

				<LogOut className='w-5 h-5 relative z-10 transition-colors duration-400 group-hover:text-primary' />

				<span className='font-medium relative z-10 transition-colors duration-300 group-hover:text-black'>
					Cerrar sesión
				</span>
			</button>
		</div>
	);
}
