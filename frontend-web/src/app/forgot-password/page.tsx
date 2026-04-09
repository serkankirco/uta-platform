'use client';

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, AlertCircle, Loader2, CheckCircle2, Building2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const json = await res.json();
      
      if (!json.success) {
        throw new Error(json.message || 'Bir hata oluştu.');
      }
      
      setSuccess(true);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Beklenmeyen bir hata oluştu.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-4 selection:bg-blue-500/30 font-sans text-[#f8fafc]">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="w-full max-w-md bg-[#161a22]/80 backdrop-blur-xl rounded-3xl border border-[#2d3748] shadow-2xl overflow-hidden relative">
        <div className="p-8 sm:p-10">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/20 mb-6">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">Şifremi Unuttum</h1>
            <p className="text-[#94a3b8] text-sm">
              Sisteme kayıtlı kurumsal e-posta adresinizi girin, şifre sıfırlama bağlantısını gönderelim.
            </p>
          </div>

          {success ? (
            <div className="space-y-6 text-center animate-in fade-in zoom-in duration-500">
              <div className="flex flex-col items-center bg-green-500/10 border border-green-500/30 rounded-2xl p-8">
                <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                <h3 className="text-lg font-bold text-green-400 mb-2">Bağlantı Gönderildi!</h3>
                <p className="text-sm text-[#94a3b8]">
                  E-posta kutunuzu kontrol edin. Bağlantı bir kaç dakika içinde elinizde olacaktır.
                </p>
              </div>
              <Link 
                href="/login" 
                className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 font-semibold transition-colors"
                id="back-to-login-success"
              >
                <ArrowLeft className="w-4 h-4" /> Giriş Sayfasına Dön
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 mb-6 text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#cbd5e1] ml-1">Kurumsal E-Posta</label>
                  <div className="relative group">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8] group-focus-within:text-blue-500 transition-colors" />
                    <input 
                      name="email"
                      type="email" 
                      required
                      placeholder="sirket@domain.com" 
                      className="w-full bg-[#0a0c10] border border-[#2d3748] rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-[#475569] text-white"
                      id="forgot-password-email-input"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl py-3.5 flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 group hover:shadow-blue-600/40"
                  id="forgot-password-submit-button"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Gönderiliyor…</>
                  ) : (
                    <>Sıfırlama Bağlantısı Gönder</>
                  )}
                </button>

                <div className="text-center">
                  <Link 
                    href="/login" 
                    className="inline-flex items-center gap-2 text-[#94a3b8] hover:text-white transition-colors text-sm"
                    id="back-to-login-link"
                  >
                    <ArrowLeft className="w-4 h-4" /> Giriş Sayfasına Dön
                  </Link>
                </div>
              </form>
            </>
          )}
          
        </div>
      </div>
      
    </div>
  );
}
