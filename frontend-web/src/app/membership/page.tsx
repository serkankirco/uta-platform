'use client';

import { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { 
  Zap, 
  ShieldCheck, 
  Crown, 
  CheckCircle2, 
  ArrowRight, 
  Loader2,
  Sparkles,
  Layers,
  Activity,
  CreditCard
} from "lucide-react";

export default function MembershipPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [upgradingId, setUpgradingId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [plansRes, statusRes] = await Promise.all([
          fetch('/api/membership-plans'),
          fetch(`/api/membership/status/${localStorage.getItem('companyId')}`)
        ]);
        
        const plansData = await plansRes.json();
        setPlans(plansData);
        
        if (statusRes.ok) {
          const statusData = await statusRes.json();
          setCurrentPlan(statusData.membershipType);
        }
      } catch (err) {
        console.error("Fetch failed", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleUpgrade = async (planId: string, planName: string) => {
    const companyId = localStorage.getItem('companyId');
    if (!companyId) return;

    setUpgradingId(planId);
    try {
      // Simulate Payment Delay
      await new Promise(r => setTimeout(r, 1500));

      const res = await fetch('/api/membership/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId, planId })
      });

      if (res.ok) {
        setShowSuccess(true);
        setCurrentPlan(planName);
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (err) {
      console.error("Upgrade failed", err);
    } finally {
      setUpgradingId(null);
    }
  };

  const PlanCard = ({ plan }: { plan: any }) => {
    const isCurrent = currentPlan === plan.name;
    const isPro = plan.name === 'Pro';
    const isEnterprise = plan.name === 'Enterprise';
    const features = JSON.parse(plan.features || '[]');

    return (
      <div className={`relative p-8 rounded-[3rem] border transition-all duration-500 group ${
        isPro ? 'bg-slate-900 text-white border-slate-800 shadow-2xl scale-105 z-10' : 
        'bg-white text-slate-900 border-slate-100 hover:border-indigo-200 shadow-xl'
      }`}>
        {isPro && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-2 shadow-xl">
            <Sparkles className="w-3 h-3" /> En Popüler
          </div>
        )}

        <div className="mb-8">
           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
             isPro ? 'bg-indigo-600' : 'bg-slate-100'
           }`}>
             {isEnterprise ? <Crown className={isPro ? 'text-white' : 'text-indigo-600'} /> : 
              isPro ? <Zap className="text-white" /> : <ShieldCheck className="text-indigo-600" />}
           </div>
           <h3 className="text-2xl font-black tracking-tight mb-2 uppercase">{plan.name}</h3>
           <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black tracking-tighter">₺{plan.price.toLocaleString('tr-TR')}</span>
              <span className={`text-[10px] font-bold uppercase tracking-widest opacity-50`}>
                / {plan.interval === 'MONTHLY' ? 'AY' : 'YIL'}
              </span>
           </div>
        </div>

        <div className="space-y-4 mb-10">
           {features.map((feature: string, idx: number) => (
             <div key={idx} className="flex items-start gap-3">
               <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${isPro ? 'text-emerald-400' : 'text-indigo-600'}`} />
               <span className={`text-xs font-bold leading-relaxed ${isPro ? 'text-slate-300' : 'text-slate-500'}`}>{feature}</span>
             </div>
           ))}
        </div>

        <button 
          onClick={() => !isCurrent && handleUpgrade(plan.id, plan.name)}
          disabled={isCurrent || !!upgradingId}
          className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
            isCurrent ? 'bg-emerald-500/10 text-emerald-500 cursor-default' :
            isPro ? 'bg-white text-slate-900 hover:bg-indigo-50 shadow-xl' :
            'bg-slate-900 text-white hover:bg-slate-800 shadow-xl'
          }`}
        >
          {isCurrent ? <><CheckCircle2 className="w-4 h-4" /> Aktif Paket</> : 
           upgradingId === plan.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 
           <>Hemen Yükselt <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></>}
        </button>
      </div>
    );
  };

  return (
    <AppLayout>
      {showSuccess && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 fade-in duration-500">
           <div className="bg-emerald-500 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-emerald-400">
              <div className="bg-white/20 p-2 rounded-xl">
                 <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                 <p className="text-sm font-black uppercase tracking-tighter">İşlem Başarılı!</p>
                 <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Üyeliğiniz başarıyla yükseltildi.</p>
              </div>
           </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-10 py-20">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
           <h3 className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em]">Üyelik Planları</h3>
           <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none uppercase">Ticaretinizi Bir Üst Seviyeye Taşıyın</h1>
           <p className="text-slate-400 font-bold text-sm leading-relaxed">
             UTA ekosisteminde öncelik kazanın, detaylı pazar analizlerine ulaşın ve kurumsal kimliğinizi güçlendirin.
           </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
             <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {plans.map(plan => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        )}

        {/* Security Section */}
        <div className="mt-24 p-12 bg-slate-50 rounded-[4rem] border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-10">
           <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                 <ShieldCheck className="text-emerald-500 w-6 h-6" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Güvenli Ödeme</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">256-Bit SSL Şifreleme</p>
           </div>
           <div className="flex flex-col items-center text-center space-y-4 border-x border-slate-200">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                 <Activity className="text-indigo-500 w-6 h-6" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">7/24 Destek</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Profesyonel Müşteri Yönetimi</p>
           </div>
           <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                 <CreditCard className="text-slate-900 w-6 h-6" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Anında Aktivasyon</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Saniyeler İçinde Premium</p>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
