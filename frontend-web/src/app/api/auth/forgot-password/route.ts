import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // In a real application, you would:
    // 1. Check if the user exists in the backend
    // 2. Generate a secure reset token
    // 3. Store the token in the database
    // 4. Send an email with the link

    console.log(`Password reset requested for: ${email}`);
    
    // Simulate some work
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({
      success: true,
      message: 'Sıfırlama bağlantısı gönderildi.'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({
      success: false,
      message: 'Bir hata oluştu, lütfen daha sonra tekrar deneyin.'
    }, { status: 500 });
  }
}
