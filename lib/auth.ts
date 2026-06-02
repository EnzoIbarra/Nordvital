import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function requireSuperAdmin() {
	const cookieStore = await cookies();
	const token = cookieStore.get('token')?.value;

	if (!token) {
		throw new Error('No autenticado');
	}

	const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;

	if (payload.rol !== 'SUPER_ADMIN') {
		throw new Error('No autorizado');
	}

	return payload;
}
