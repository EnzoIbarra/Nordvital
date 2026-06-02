import { NextRequest, NextResponse } from 'next/server';

export default function proxy(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const token = req.cookies.get('token')?.value;

	const isLogin = pathname.startsWith('/login');

	if (token && isLogin) {
		return NextResponse.redirect(new URL('/', req.url));
	}

	if (!token && !isLogin) {
		return NextResponse.redirect(new URL('/login', req.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		'/((?!api|_next/static|_next/image|favicon.ico|icon.svg|icon.webp|logoNordvital.png).*)',
	],
};
