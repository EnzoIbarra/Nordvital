import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
	try {
		const { email, password } = await request.json();

		if (!email || !password) {
			return NextResponse.json(
				{ ok: false, error: 'Email y contraseña requeridos' },
				{ status: 400 },
			);
		}

		const usuario = await prisma.usuario.findUnique({
			where: { email },
		});

		if (!usuario) {
			return NextResponse.json(
				{ ok: false, error: 'Credenciales inválidas' },
				{ status: 401 },
			);
		}

		const passwordValido = await bcrypt.compare(password, usuario.passwordHash);

		if (!passwordValido) {
			return NextResponse.json(
				{ ok: false, error: 'Credenciales inválidas' },
				{ status: 401 },
			);
		}

		await prisma.usuario.update({
			where: { id: usuario.id },
			data: {
				lastAccessAt: new Date(),
			},
		});

		const token = jwt.sign(
			{
				userId: usuario.id,
				rol: usuario.rol,
			},
			process.env.JWT_SECRET!,
			{ expiresIn: '48h' },
		);

		const response = NextResponse.json({
			ok: true,
			redirect: '/',
			usuario: {
				id: usuario.id,
				nombre: usuario.nombre,
				email: usuario.email,
				rol: usuario.rol,
			},
		});

		response.cookies.set({
			name: 'token',
			value: token,
			httpOnly: true,
			secure: false, // Cambiar a true en producción
			sameSite: 'lax',
			path: '/',
			maxAge: 60 * 60 * 48,
		});

		return response;
	} catch (error) {
		console.error('LOGIN ERROR:', error);

		return NextResponse.json(
			{ ok: false, error: 'Error en login' },
			{ status: 500 },
		);
	}
}
