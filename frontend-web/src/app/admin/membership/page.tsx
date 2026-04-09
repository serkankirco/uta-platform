'use client';

import { CreditCard, Plus, Trash2, Edit3, Save, X, Loader2, CheckCircle2, TrendingUp, Users, Zap, IndianRupee, Banknote, ListPlus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminMembershipPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  async function fetchPlans() {
    setLoading(true);
    try {
      const res = await fetch('/api/membership-plans');
      const data = await res.json();
      setPlans(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fatched plans failed', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSavePlan(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const method = editingPlan.id ? 'PATCH' : 'POST';
      const url = editingPlan.id ? `/api/membership-plans/${editingPlan.id}` : '/api/membership-plans';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingPlan)
      });

      if (res.ok) {
        setIsModalOpen(false);
        setEditingPlan(null);
        fetchPlans();
      }
    } catch (err) {
      console.error('Save failed', err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeletePlan(id: string) {
    if (!confirm('Bu planı silmek istediğinize emin misiniz?')) return;
    try {
      await fetch(`/api/membership-plans/${id}`, { method: 'DELETE' });
      fetchPlans();
    } catch (err) {
      console.error('Delete failed', err);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Üyelik Paketleri Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
       <div className="flex justify-between items-end">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Üyelik & Paket Yönetimi</h2>
             <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">Platform abonelik modellerini ve fiyatlarını buradan optimize edin.</p>
          </div>
          <button 
            onClick={() => { setEditingPlan({ name: '', price: 0, interval: 'MONTHLY', features: '', isActive: true }); setIsModalOpen(true); }}
            className="px-8 py-4 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:shadow-2xl shadow-indigo-500/20 transition-all flex items-center gap-3 group"
          >
             <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" /> Yeni Paket Oluştur
          </button>
       </div>

       {/* Quick Stats Overlay */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex items-center gap-6 shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-indigo-500/20 transition-all"></div>
             <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shadow-inner"><TrendingUp className="w-8 h-8 text-indigo-400" /></div>
             <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Ortalama Paket Fiyatı</p>
                <h4 className="text-3xl font-black tracking-tight">{plans.length > 0 ? (plans.reduce((s,p) => s+p.price, 0) / plans.length).toLocaleString('tr-TR') : 0} TL</h4>
             </div>
          </div>
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 flex items-center gap-6 shadow-sm">
             <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600"><Users className="w-8 h-8" /></div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Toplam Plan Sayısı</p>
                <h4 className="text-3xl font-black text-slate-900 tracking-tight">{plans.length} Aktif</h4>
             </div>
          </div>
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 flex items-center gap-6 shadow-sm">
             <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><Zap className="w-8 h-8" /></div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Sistem Durumu</p>
                <h4 className="text-3xl font-black text-slate-900 tracking-tight">Senkronize</h4>
             </div>
          </div>
       </div>

       {/* Plans Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {plans.map((plan) => (
             <div key={plan.id} className={`bg-white rounded-[3rem] p-10 border transition-all hover:shadow-2xl relative group ${plan.isActive ? 'border-indigo-100 shadow-xl shadow-indigo-900/5' : 'border-slate-100 opacity-60 grayscale'}`}>
                {!plan.isActive && <span className="absolute top-6 right-6 bg-slate-200 text-slate-500 text-[10px] font-black px-3 py-1 rounded-full uppercase">Pasif</span>}
                <div className="flex justify-between items-start mb-8">
                   <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner"><Banknote className="w-6 h-6" /></div>
                   <div className="flex gap-2">
                      <button onClick={() => { setEditingPlan(plan); setIsModalOpen(true); }} className="p-2 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDeletePlan(plan.id)} className="p-2 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                   </div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2 uppercase">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-8">
                   <span className="text-4xl font-black text-indigo-600 tracking-tighter">{plan.price.toLocaleString('tr-TR')} TL</span>
                   <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">/ {plan.interval === 'MONTHLY' ? 'Aylık' : 'Yıllık'}</span>
                </div>
                
                <div className="space-y-4 pt-8 border-t border-slate-50">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Paket Özellikleri</p>
                   {(() => {
                      let featureList = [];
                      try {
                         const parsed = JSON.parse(plan.features);
                         featureList = Array.isArray(parsed) ? parsed : [plan.features];
                      } catch (e) {
                         featureList = plan.features.split('\n').filter(Boolean);
                      }
                      return featureList.map((feat: string, i: number) => (
                         <div key={i} className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span className="text-xs font-bold text-slate-600">{feat}</span>
                         </div>
                      ));
                   })()}
                </div>
             </div>
          ))}
       </div>

       {/* Modal for Create/Edit */}
       {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
             <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
             <div className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
                <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 p-3 hover:bg-slate-50 rounded-full transition-all text-slate-400"><X className="w-6 h-6" /></button>
                
                <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">{editingPlan.id ? 'Paketi Düzenle' : 'Yeni Paket Oluştur'}</h3>
                <p className="text-slate-400 text-sm font-bold mb-10">Aşağıdaki alanları doldurarak üyelik paketini sisteme tanımlayın.</p>

                <form onSubmit={handleSavePlan} className="space-y-8">
                   <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Paket Adı</label>
                         <input 
                           type="text" 
                           value={editingPlan.name} 
                           onChange={(e) => setEditingPlan({...editingPlan, name: e.target.value})}
                           placeholder="Örn: Pro Üyelik"
                           className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 px-6 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-300 transition-all shadow-inner"
                           required
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ücret (TL)</label>
                         <input 
                           type="number" 
                           value={editingPlan.price} 
                           onChange={(e) => setEditingPlan({...editingPlan, price: Number(e.target.value)})}
                           className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 px-6 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-300 transition-all shadow-inner"
                           required
                         />
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Yenileme Aralığı</label>
                         <select 
                           value={editingPlan.interval} 
                           onChange={(e) => setEditingPlan({...editingPlan, interval: e.target.value})}
                           className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] py-4 px-6 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-300 transition-all shadow-inner"
                         >
                            <option value="MONTHLY">Aylık Paket</option>
                            <option value="YEARLY">Yıllık Paket</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sistem Durumu</label>
                         <div className="flex bg-slate-50 p-2 rounded-[1.5rem] border border-slate-100 shadow-inner h-[60px]">
                            <button 
                              type="button" 
                              onClick={() => setEditingPlan({...editingPlan, isActive: true})}
                              className={`flex-1 rounded-xl text-[10px] font-black uppercase transition-all ${editingPlan.isActive ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
                            >Aktif</button>
                            <button 
                              type="button" 
                              onClick={() => setEditingPlan({...editingPlan, isActive: false})}
                              className={`flex-1 rounded-xl text-[10px] font-black uppercase transition-all ${!editingPlan.isActive ? 'bg-white text-red-600 shadow-sm' : 'text-slate-400'}`}
                            >Pasif</button>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-2">
                      <div className="flex justify-between items-center ml-1">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Özellikler (Her özellik yeni satır)</label>
                         <span className="text-[9px] font-bold text-indigo-400 bg-indigo-50 px-2 py-0.5 rounded flex items-center gap-1"><ListPlus className="w-3 h-3" /> Akıllı Liste</span>
                      </div>
                      <textarea 
                        rows={5}
                        value={editingPlan.features} 
                        onChange={(e) => setEditingPlan({...editingPlan, features: e.target.value})}
                        placeholder="Her satıra bir özellik yazın..."
                        className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] py-6 px-8 text-sm font-bold text-slate-600 focus:outline-none focus:border-indigo-300 transition-all shadow-inner resize-none mb-2"
                      />
                   </div>

                   <button 
                     disabled={saving}
                     type="submit"
                     className="w-full bg-indigo-600 text-white rounded-[2rem] py-5 flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98]"
                   >
                      {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Değişiklikleri Yayınla</>}
                   </button>
                </form>
             </div>
          </div>
       )}
    </div>
  );
}
