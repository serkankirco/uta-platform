'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  Target, 
  Layers, 
  Activity,
  Globe,
  TrendingUp,
  Building2,
  Users
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700 overflow-x-hidden">
      {/* 1. Header / Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/20">
              <Building2 className="w-6 h-6" />
           </div>
           <div>
              <h1 className="text-sm font-black tracking-tighter uppercase leading-none">UTA Platform</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Ulusal Tedarik Ağı</p>
           </div>
        </div>
        
        <div className="flex items-center gap-4">
           <Link href="/login" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors px-4 py-2">
             Giriş Yap
           </Link>
           <Link href="/register" className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10 active:scale-95">
             Hemen Başla
           </Link>
        </div>
      </header>

      {/* 2. Hero Section */}
      <main className="pt-40 pb-20 px-6 sm:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 mb-2">
              <Zap className="w-4 h-4 text-indigo-500 fill-current" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Next-Gen B2B Network</span>
           </div>
           
           <h2 className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tighter leading-[0.95] uppercase">
             Türkiye'nin En Büyük <br/> 
             <span className="text-indigo-600">Dijital Tedarik</span> <br/>
             Ekosistemi
           </h2>
           
           <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-lg">
             Ulusal Tedarik Ağı (UTA), operasyonel şeffaflığı ve hızı modernize eder. 
             Binlerce onaylı firma arasından doğru iş ortaklarını saniyeler içinde bulun, 
             resmi teklif süreçlerinizi dijitalde yönetin.
           </p>

           <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register" className="group flex items-center justify-between gap-10 bg-indigo-600 hover:bg-slate-900 text-white px-8 py-6 rounded-[2rem] shadow-2xl shadow-indigo-600/20 transition-all hover:-translate-y-1">
                 <span className="text-xs font-black uppercase tracking-[0.2em]">Platforma Katıl</span>
                 <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Link>
              <div className="flex items-center gap-4 px-6">
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                       <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden ring-4 ring-indigo-50/50">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-full h-full object-cover" />
                       </div>
                    ))}
                 </div>
                 <div>
                    <p className="text-xs font-black text-slate-900">4,800+</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aktif Onaylı Firma</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Hero Visual Block */}
        <div className="relative animate-in fade-in zoom-in duration-1000 delay-300">
           {/* Glass Cards Overlay */}
           <div className="absolute top-10 -left-10 z-20 bg-white/80 backdrop-blur-2xl p-8 rounded-[3rem] border border-white shadow-2xl shadow-indigo-500/10 space-y-6 max-w-[280px]">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <Activity className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Market Pulse</h4>
                    <p className="text-xl font-black text-slate-900 tracking-tighter">94.8%</p>
                 </div>
              </div>
              <div className="space-y-2">
                 {[0.4, 0.7, 0.5, 0.9].map((h, i) => (
                    <div key={i} className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500" style={{ width: `${h * 100}%` }}></div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="absolute bottom-10 -right-10 z-20 bg-slate-900 p-8 rounded-[3rem] shadow-2xl space-y-4 max-w-[240px] text-white">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Ağ Güvenliği</h4>
              <div className="flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-emerald-400" />
                 <p className="text-sm font-black uppercase tracking-tight">Onaylı Altyapı</p>
              </div>
              <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase">
                TÜM VERİLER SSL VE KURUMSAL PROTOKOLLERLE KORUNMAKTADIR.
              </p>
           </div>

           {/* Main Image Container */}
           <div className="relative w-full aspect-square bg-white rounded-[4rem] border border-slate-100 shadow-2xl overflow-hidden p-4">
              <div className="w-full h-full rounded-[3rem] overflow-hidden bg-slate-50 relative">
                 <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                    className="w-full h-full object-cover grayscale opacity-30 mix-blend-multiply"
                    alt="Corporate" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center border border-slate-50">
                       <TrendingUp className="w-12 h-12 text-indigo-600" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </main>

      {/* 3. Features Section */}
      <section className="py-32 bg-white px-6 sm:px-12">
        <div className="max-w-7xl mx-auto space-y-24">
           <div className="text-center space-y-4">
              <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Operasyonel Avantajlar</h3>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight uppercase">Sektörü Tek Bir Noktada <br/> Birleştiriyoruz</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <FeatureCard 
                icon={<Target />} 
                title="Hızlı Teklif" 
                desc="Gelen taleplere saniyeler içinde resmi tekliflerinizi iletin, süreci kısaltın."
              />
              <FeatureCard 
                icon={<Globe />} 
                title="Sektörel Ağ" 
                desc="İnşaat, Teknoloji, Tekstil ve Lojistik ağlarında binlerce firma ile anlık iletişim."
              />
              <FeatureCard 
                icon={<Layers />} 
                title="Detaylı Analiz" 
                desc="Gelişmiş dashboard üzerinden sektörünüzdeki piyasa sağlığını takip edin."
              />
           </div>
        </div>
      </section>

      {/* 4. Footer Placeholder */}
      <footer className="py-20 bg-slate-950 text-white px-6 sm:px-12 text-center">
         <div className="max-w-7xl mx-auto space-y-10">
            <h3 className="text-3xl font-black uppercase tracking-tighter">İş Dünyasının Yeni Standardı</h3>
            <div className="flex justify-center gap-4">
               <Link href="/register" className="bg-indigo-600 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-indigo-600 transition-all">
                  Şimdi Kayıt Ol
               </Link>
            </div>
            <p className="text-xs font-bold text-slate-600 uppercase tracking-[0.3em] pt-10">© 2024 UTA PLATFORM • ALL RIGHTS RESERVED</p>
         </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: any) {
  return (
    <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100 hover:border-indigo-200 transition-all hover:shadow-2xl hover:shadow-indigo-600/5 group">
       <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-indigo-600 mb-8 border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all">
          {React.cloneElement(icon, { className: 'w-7 h-7' })}
       </div>
       <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">{title}</h4>
       <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}
