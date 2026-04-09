import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000';

export async function PUT(request: Request, context: any) {
  try {
    const params = await (context.params);
    const id = params?.id;
    console.log('[Proxy/status] ID:', id);

    const body = await request.json();
    const res = await fetch(`${backendUrl}/bids/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json({ success: false, message: data.message || 'Hata oluştu' }, { status: res.status });
    }
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (err) {
    console.error('Status update error:', err);
    return NextResponse.json({ success: false, message: 'Backend bağlantı hatası' }, { status: 500 });
  }
}
