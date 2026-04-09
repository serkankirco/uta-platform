import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get('companyId');
    
    if (!companyId) return NextResponse.json([]);

    const res = await fetch(`http://localhost:3000/notifications?companyId=${companyId}`);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Bildirimler alınamadı' }, { status: 500 });
  }
}
