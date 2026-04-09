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
  ShieldCheck,
  ChevronLeft,
  FileText,
  Briefcase
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    taxNumber: '',
    password: '',
    sector: 'Diğer'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess(true);
        setTimeout(() => router.push('/login'), 3000);
      } else {
        setError(result.message || 'Kayıt sırasında bir hata oluştu.');
      }
    } catch (err) {
      setError('Bağlantı hatası oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-[3rem] p-12 text-center space-y-8 shadow-2xl">
           <div className="w-24 h-24 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center text-emerald-500 mx-auto shadow-inner">
              <ShieldCheck className="w-12 h-12" />
           </div>
           <div className="space-y-2">
             <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Kayıt Başarılı!</h2>
             <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
               Firma başvurunuz alındı. Giriş sayfasına yönlendiriliyorsunuz...
             </p>
           </div>
           <Loader2 className="w-8 h-8 text-emerald-500 animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 selection:bg-indigo-100 selection:text-indigo-700 py-20">
      <Link href="/" className="absolute top-10 left-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors group">
         <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
         Vitrine Dön
      </Link>

      <div className="w-full max-w-2xl bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-900/5 border border-slate-100 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-50 blur-3xl rounded-full"></div>
        
        <div className="relative z-10 space-y-12">
           <div className="text-center space-y-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Platforma Katılın</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                TÜRKİYE'NİN EN BÜYÜK TEDARİK AĞINDA YERİNİZİ ALIN. <br/>
                KAYIT İŞLEMİ ÜCRETSİZDİR VE 2 DAKİKA SÜRER.
              </p>
           </div>

           {error && (
             <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3">
                <p className="text-[10px] font-black text-rose-600 uppercase tracking-tight">{error}</p>
             </div>
           )}

           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Şirket Resmi Adı</label>
                    <div className="relative">
                       <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <input 
                          name="companyName"
                          required
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="ABC Lojistik Ltd. Şti."
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Kurumsal E-Posta</label>
                    <div className="relative">
                       <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <input 
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="info@abclojistik.com"
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Vergi Numarası</label>
                    <div className="relative">
                       <FileText className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <input 
                          name="taxNumber"
                          required
                          value={formData.taxNumber}
                          onChange={handleChange}
                          placeholder="1234567890"
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                       />
                    </div>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Faaliyet Sektörü</label>
                    <div className="relative">
                       <Briefcase className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <select 
                          name="sector"
                          value={formData.sector}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all"
                       >
                          <option>İnşaat</option>
                          <option>Tekstil</option>
                          <option>Teknoloji</option>
                          <option>Lojistik</option>
                          <option>Enerji</option>
                          <option>Diğer</option>
                       </select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Şifre Belirleyin</label>
                    <div className="relative">
                       <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                       <input 
                          name="password"
                          type="password"
                          required
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="••••••••"
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 pl-16 pr-6 text-sm font-bold focus:bg-white focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200"
                       />
                    </div>
                 </div>

                 <div className="pt-6">
                    <button 
                       type="submit"
                       disabled={loading}
                       className="w-full py-6 bg-slate-900 hover:bg-indigo-600 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-2xl transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
                    >
                       {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                         <>
                           Hesabımı Oluştur
                           <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                         </>
                       )}
                    </button>
                 </div>
              </div>
           </form>

           <div className="pt-6 border-t border-slate-100 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                Tüm Verileriniz KVKK Ve SSL Sertifikası İle Korunmaktadır. <br/>
                Kayıt Olarak <Link href="#" className="underline">Kullanıcı Sözleşmesi'ni</Link> Kabul Etmiş Sayılırsınız.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
