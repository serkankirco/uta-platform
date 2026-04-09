import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { companyId } = await request.json();
    
    const res = await fetch(`http://localhost:3000/notifications/read-all`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyId })
    });
    
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error' }, { status: 500 });
  }
}
