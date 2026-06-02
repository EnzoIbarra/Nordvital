import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireSuperAdmin } from '@/lib/auth';

export async function DELETE(
	request: Request,
	context: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await context.params;

		const payload = await requireSuperAdmin();

		if (payload.userId === id) {
			return NextResponse.json(
				{ error: 'No puedes eliminar tu propio usuario' },
				{ status: 400 },
			);
		}

		const adminCount = await prisma.usuario.count({
			where: { rol: 'ADMIN' },
		});

		if (adminCount <= 1) {
			return NextResponse.json(
				{ error: 'No puedes eliminar el último administrador' },
				{ status: 400 },
			);
		}

		await prisma.usuario.delete({
			where: {
				id: id,
			},
		});

		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error(error);

		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
}
