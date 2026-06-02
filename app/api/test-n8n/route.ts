import { NextResponse } from 'next/server';



export async function GET() {
	try {
		const credentials = Buffer.from('admin:admin123').toString('base64');

		const response = await fetch(
			'http://localhost:5678/webhook-test/test-nordvital',
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Basic ${credentials}`,
				},
				body: JSON.stringify({ hola: 'mundo' }),
			},
		);

		const data = await response.json();

		return NextResponse.json({
			ok: true,
			n8nResponse: data,
		});
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ ok: false, error: String(error) },
			{ status: 500 },
		);
	}
}
