'use client';

import Link from 'next/link';
import {
	BarChart3,
	Upload,
	Calendar,
	AlertCircle,
	Home,
	Users,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LogoutButton } from '@/components/auth/logoutButton';
import { useEffect, useState } from 'react';
import Image from 'next/image';

type Role = 'ADMIN' | 'SUPER_ADMIN' | null;

const navItems = [
	{ href: '/', label: 'Dashboard', icon: Home },
	{ href: '/cargas', label: 'Cargas Excel', icon: Upload },
	{ href: '/citas', label: 'Citas', icon: Calendar },
	{ href: '/cancelaciones', label: 'Cancelaciones', icon: AlertCircle },
	{
		href: '/admins',
		label: 'Administradores',
		icon: Users,
		role: 'SUPER_ADMIN',
	},
];

export function Sidebar() {
	const pathname = usePathname();
	const [role, setRole] = useState<Role>(null);

	useEffect(() => {
		async function loadUser() {
			const res = await fetch('/api/auth/me');
			const data = await res.json();
			setRole(data.user?.rol ?? null);
		}

		loadUser();
	}, []);

	const filteredItems = navItems.filter((item) => {
		if (!item.role) return true;
		return item.role === role;
	});

	return (
		<aside className='fixed left-0 top-0 h-screen w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col'>
			<div className='border-b border-sidebar-border p-6'>
				<div className='flex items-center gap-3'>
					<Image src='/logoNordvital.png' alt='Logo' width={210} height={100} />
				</div>
			</div>

			<nav className='flex-1 overflow-y-auto p-4'>
				<ul className='space-y-2'>
					{filteredItems.map((item) => {
						const Icon = item.icon;
						const isActive = pathname === item.href;

						return (
							<li key={item.href}>
								<Link
									href={item.href}
									className={cn(
										'flex items-center gap-3 rounded-lg px-4 py-3 transition-all',
										isActive
											? 'bg-sidebar-primary text-sidebar-primary-foreground'
											: 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
									)}
								>
									<Icon className='w-5 h-5' />
									<span className='font-medium'>{item.label}</span>
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className='mt-4'>
				<LogoutButton />
			</div>

			<div className='border-t border-sidebar-border p-4'>
				<div className='text-xs text-sidebar-accent-foreground space-y-2'>
					<p>Sistema Nordvital IA</p>
					<p className='text-xs'>v1.0.0</p>
				</div>
			</div>
		</aside>
	);
}
