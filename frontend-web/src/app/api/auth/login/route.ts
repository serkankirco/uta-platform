import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();

  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000';

  try {
    const res = await fetch(`${backendUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Giriş hatası' },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err) {
    console.error('Login proxy error:', err);
    return NextResponse.json(
      { success: false, message: 'Backend sunucusuna bağlanılamıyor' },
      { status: 500 }
    );
  }
}
