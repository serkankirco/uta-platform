import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Yönlendirme: Backend auth sunucusuna bağla
    const res = await fetch('http://localhost:3000/auth/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    if (!res.ok) {
        return NextResponse.json({ error: 'Geçersiz kimlik bilgileri' }, { status: 401 });
    }

    const data = await res.json();
    
    // Cookie'yi set et
    const response = NextResponse.json(data);
    response.cookies.set('admin_token', data.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Sistem meşgul' }, { status: 500 });
  }
}
