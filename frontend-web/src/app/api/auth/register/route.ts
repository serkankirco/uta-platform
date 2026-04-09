import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  let body = {};
  try {
    const text = await request.text();
    if (text) {
      body = JSON.parse(text);
    }
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Invalid JSON body' }, { status: 400 });
  }

  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000';

  try {
    const res = await fetch(`${backendUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    let data = {};
    const resText = await res.text();
    if (resText) {
      try {
        data = JSON.parse(resText);
      } catch (e) {
        console.error('Failed to parse backend response as JSON:', resText);
      }
    }

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: (data as any).message || 'Kayıt hatası' },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (err) {
    console.error('Register proxy error:', err);
    return NextResponse.json(
      { success: false, message: 'Backend sunucusuna bağlanılamıyor' },
      { status: 500 }
    );
  }
}
