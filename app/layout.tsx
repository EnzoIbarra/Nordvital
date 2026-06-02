import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const _geist = Geist({ subsets: ['latin'] });
const _geistMono = Geist_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
	title: 'Nordvital - Recordatorios de Citas',
	description:
		'Panel administrativo para gestionar recordatorios de citas médicas por WhatsApp',
	generator: 'v0.app',
	viewport: {
		width: 'device-width',
		initialScale: 1,
		maximumScale: 1,
	},
	icons: {
		icon: [
			{
				url: '/icon.webp',
				media: '(prefers-color-scheme: light)',
			},
			{
				url: '/icon.webp',
				media: '(prefers-color-scheme: dark)',
			},
			{
				url: '/icon.webp',
				type: 'image/webp',
			},
		],
		apple: '/icon.webp',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className='font-sans antialiased'>
				{children}
				<Toaster
					richColors
					toastOptions={{
						className: 'text-base p-6',
					}}
				/>
				<Analytics />
			</body>
		</html>
	);
}
