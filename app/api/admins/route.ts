import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireSuperAdmin } from '@/lib/auth';
import bcrypt from 'bcrypt';

export async function GET() {
	try {
		await requireSuperAdmin();

		const admins = await prisma.usuario.findMany({
			where: { rol: 'ADMIN' },
			select: {
				id: true,
				nombre: true,
				email: true,
				createdAt: true,
				lastAccessAt: true,
			},
		});

		return NextResponse.json(admins);
	} catch {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}
}

export async function POST(request: Request) {
	try {
		await requireSuperAdmin();

		const { nombre, email, password } = await request.json();

		const nameRegex = /^[a-zA-Z0-9]{2,}$/;
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const passwordRegex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

		if (!nameRegex.test(nombre)) {
			return NextResponse.json(
				{
					error:
						'El nombre debe tener al menos 2 caracteres y no contener espacios ni caracteres especiales.',
				},
				{ status: 400 },
			);
		}
		if (!emailRegex.test(email)) {
			return NextResponse.json(
				{ error: 'Por favor, ingresa un correo electrónico válido.' },
				{ status: 400 },
			);
		}
		if (!passwordRegex.test(password)) {
			return NextResponse.json(
				{
					error:
						'La contraseña debe tener al menos 6 caracteres, incluyendo mayúsculas, minúsculas, números y caracteres especiales.',
				},
				{ status: 400 },
			);
		}

		const passwordHash = await bcrypt.hash(password, 10);

		const admin = await prisma.usuario.create({
			data: {
				nombre,
				email,
				passwordHash,
				rol: 'ADMIN',
			},
		});

		return NextResponse.json(admin);
	} catch (error) {
		console.error('ERROR POST /api/admins:', error);

		return NextResponse.json(
			{ error: 'Internal Server Error' },
			{ status: 500 },
		);
	}
}
