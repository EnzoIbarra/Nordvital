import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
	try {
		await prisma.carga.count();

		return NextResponse.json({
			status: 'ok',
			database: 'connected',
		});
	} catch (error) {
		return NextResponse.json(
			{ status: 'error', message: 'Database not reachable' },
			{ status: 500 },
		);
	}
}
