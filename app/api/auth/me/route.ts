import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function GET() {
	const cookieStore = await cookies();
	const token = cookieStore.get('token')?.value;

	if (!token) {
		return NextResponse.json({ user: null });
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;

		return NextResponse.json({
			user: {
				id: payload.userId,
				rol: payload.rol,
			},
		});
	} catch {
		return NextResponse.json({ user: null });
	}
}
