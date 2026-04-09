import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${backendUrl}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json({ success: false, message: data.message || 'Ödeme tamamlanırken hata oluştu' }, { status: res.status });
    }
    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (err) {
    console.error('Order creation error:', err);
    return NextResponse.json({ success: false, message: 'Backend bağlantı hatası' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const res = await fetch(`${backendUrl}/orders`);
    const data = await res.json();
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Hata' }, { status: 500 });
  }
}
