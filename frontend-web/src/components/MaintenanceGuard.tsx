'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Hammer, Loader2, ShieldAlert } from 'lucide-react';

export default function MaintenanceGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkMaintenance() {
      // Admin sayfalarındaysak kontrolü atla
      if (pathname.startsWith('/admin')) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/settings/config');
        const data = await res.json();
        
        if (Array.isArray(data)) {
          const maintenanceConfig = data.find((c: any) => c.key === 'MAINTENANCE_MODE');
          setMaintenanceMode(maintenanceConfig?.value === 'true');
        }
      } catch (err) {
        console.error('Bakım modu kontrolü başarısız:', err);
      } finally {
        setLoading(false);
      }
    }

    checkMaintenance();
  }, [pathname]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (maintenanceMode && !pathname.startsWith('/admin')) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 font-sans">
        <div className="max-w-2xl w-full bg-white rounded-[3rem] p-12 border border-slate-200 shadow-2xl text-center relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400"></div>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative z-10">
            <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-xl shadow-amber-500/10 rotate-3 transition-transform hover:rotate-0 duration-500">
              <Hammer className="w-12 h-12" />
            </div>
            
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-6 leading-tight">
              Sistem Bakım <br /> Çalışması Yapılıyor
            </h1>
            
            <p className="text-slate-500 font-bold text-lg mb-10 leading-relaxed max-w-md mx-auto">
              Sizlere daha iyi bir deneyim sunabilmek için UTA Platformu'nu geçici olarak bakıma aldık. Çok yakında geri döneceğiz.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
               <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Durum</p>
                  <p className="text-sm font-black text-slate-700">Güncelleme Devam Ediyor</p>
               </div>
               <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tahmini Bitiş</p>
                  <p className="text-sm font-black text-slate-700">Bugün İçinde</p>
               </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100/50 py-3 rounded-2xl border border-slate-100">
               <ShieldAlert className="w-4 h-4 text-amber-500" /> Platform Yöneticisiyseniz <a href="/admin/login" className="text-indigo-600 hover:underline ml-1">Buradan</a> Giriş Yapabilirsiniz.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
