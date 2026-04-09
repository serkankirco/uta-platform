import { NextResponse } from 'next/server';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`http://localhost:3000/bids/${id}`, {
      method: 'DELETE'
    });

    if (!res.ok) {
        return NextResponse.json({ message: 'Teklif iptal edilemedi' }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('[API Bids Delete Proxy Error]:', error);
    return NextResponse.json({ message: 'Sunucu hatası' }, { status: 500 });
  }
}
