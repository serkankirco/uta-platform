'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  ArrowRight, 
  Mail, 
  Lock, 
  Loader2,
  ShieldAlert,
  ChevronLeft
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        // Oturum bilgilerini sakla
        localStorage.setItem('companyId', result.data.id);
        localStorage.setItem('companyName', result.data.name);
        
        // Cookie set etme (simülasyon)
        document.cookie = `companyId=${result.data.id}; path=/; max-age=86400`;
        
        router.push('/feed');
      } else {
        setError(result.message || 'E-posta veya şifre hatalı.');
      }
    } catch (err) {
      setError('Bağlantı hatası oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 selection:bg-indigo-100 selection:text-indigo-700">
      <Link href="/" className="absolute top-10 left-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors group">
         <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
         Vitrine Dön
      </Link>

      <div className="w-full max-w-md bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-900/5 border border-slate-100 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-50 blur-3xl rounded-full"></div>
        
        <div className="relative z-10 space-y-10">
           {/* Header */}
           <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white mx-auto shadow-2xl shadow-indigo-600/20 mb-8">
                 <Building2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Firma Girişi</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ulusal Tedarik Ağı Portalı</p>
           </div>

           {error && (
             <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 animate-in shake duration-500">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <p className="text-[10px] font-black text-rose-600 uppercase tracking-tight">{error}</p>
             </div>
           )}

           {/* Form */}
           <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                 <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">E-Posta Adresi</label>
                 <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                    <input 
                       type="email" 
                       required
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="firma@domain.com"
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <div className="flex justify-between px-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Şifre</label>
                    <Link href="#" className="text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:text-slate-900">Şifremi Unuttum</Link>
                 </div>
                 <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                    <input 
                       type="password" 
                       required
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       placeholder="••••••••"
                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                    />
                 </div>
              </div>

              <button 
                 type="submit"
                 disabled={loading}
                 className="w-full py-6 bg-slate-900 hover:bg-indigo-600 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-2xl transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
              >
                 {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                   <>
                     Giriş Yap
                     <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                   </>
                 )}
              </button>
           </form>

           {/* Footer */}
           <div className="pt-6 border-t border-slate-100 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Henüz kayıtlı değil misiniz? {' '}
                <Link href="/register" className="text-indigo-600 hover:text-slate-900 underline underline-offset-4">Yeni Firma Kaydı Yapın</Link>
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
