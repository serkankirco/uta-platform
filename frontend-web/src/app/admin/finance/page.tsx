'use client';

import { 
  TrendingUp, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  FileText, 
  Download, 
  Calendar, 
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Building2,
  CreditCard,
  Percent,
  Banknote,
  PieChart,
  Activity
} from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminFinancePage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [config, setConfig] = useState<any>({ SERVICE_FEE: "2.5" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [ordRes, cfgRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/settings/config')
      ]);
      const [ordData, cfgData] = await Promise.all([ordRes.json(), cfgRes.json()]);
      setOrders(Array.isArray(ordData) ? ordData : []);
      
      const configObj: any = {};
      if(Array.isArray(cfgData)) {
         cfgData.forEach((c: any) => configObj[c.key] = c.value);
      }
      setConfig((prev: any) => ({ ...prev, ...configObj }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const commissionRate = parseFloat(config.SERVICE_FEE || "2.5") / 100;

  const stats = {
    totalRevenue: orders.reduce((acc, o) => acc + o.amount, 0),
    totalCommission: orders.reduce((acc, o) => acc + (o.amount * commissionRate), 0),
    pendingPayouts: orders.filter(o => o.status === 'PAID').reduce((acc, o) => acc + (o.amount * (1 - commissionRate)), 0),
    payoutCount: orders.filter(o => o.status === 'PAID').length
  };

  if (loading) {
     return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
           <PieChart className="w-12 h-12 text-indigo-500 animate-spin" />
           <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Finansal Veriler Hesaplanıyor...</p>
        </div>
     );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
       
       <div className="flex items-center justify-between">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Finansal Yönetim & Hakediş</h2>
             <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">UTA Komisyon Raporları ve Satıcı Hakediş Takibi</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl">
             <Download className="w-4 h-4" /> Excel EXPORT
          </button>
       </div>

       {/* Revenue Summary */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-600/20 relative overflow-hidden group">
             <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                   <Percent className="w-7 h-7" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Platform Net Kazanç (Komisyon)</p>
                <h3 className="text-4xl font-black tracking-tighter">{stats.totalCommission.toLocaleString('tr-TR')} ₺</h3>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-black bg-white/10 px-3 py-1.5 rounded-full inline-flex">
                   <TrendingUp className="w-3 h-3" /> %{config.SERVICE_FEE} Sabit Oran
                </div>
             </div>
             <Activity className="absolute -right-10 -bottom-10 w-64 h-64 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 flex flex-col justify-between">
             <div>
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                   <Wallet className="w-7 h-7" />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Bekleyen Toplam Hakediş</p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stats.pendingPayouts.toLocaleString('tr-TR')} ₺</h3>
             </div>
             <p className="text-[10px] font-bold text-slate-400 mt-4 italic">* Satıcılara henüz transfer edilmemiş tutar.</p>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 flex flex-col justify-between">
             <div>
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                   <Banknote className="w-7 h-7" />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">İşlem Hacmi (GMV)</p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stats.totalRevenue.toLocaleString('tr-TR')} ₺</h3>
             </div>
             <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-emerald-500">
                <ArrowUpRight className="w-4 h-4" /> Canlı Veri Akışı Aktif
             </div>
          </div>
       </div>

       {/* Detailed Ledger Table */}
       <div className="bg-white rounded-[3.5rem] border border-slate-200 shadow-2xl shadow-slate-900/5 overflow-hidden">
          <div className="p-10 border-b border-slate-100 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                   <FileText className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="text-xl font-black text-slate-900">İşlem Detayları & Hakediş Çizelgesi</h4>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Firma Bazlı Gelir/Gider Dökümü</p>
                </div>
             </div>
             <div className="flex items-center gap-3">
                <div className="relative">
                   <Search className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2" />
                   <input type="text" placeholder="Firma veya İban Ara..." className="bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-6 text-sm font-bold w-64 focus:outline-none focus:border-indigo-300 transition-all" />
                </div>
             </div>
          </div>

          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-slate-50/50">
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Sipariş / Tarih</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Satıcı (Seller)</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">İşlem Tutarı</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right text-indigo-600">UTA Komisyon</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right text-emerald-600">Ödenecek Tutar</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Hakediş Durumu</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {orders.map((order) => {
                      const comm = order.amount * commissionRate;
                      const payout = order.amount - comm;
                      return (
                        <tr key={order.id} className="hover:bg-slate-50/80 transition-all group">
                           <td className="px-10 py-8">
                              <p className="text-xs font-black text-slate-900 mb-1">#{order.id.slice(0,8).toUpperCase()}</p>
                              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                                 <Calendar className="w-3 h-3" /> {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                              </div>
                           </td>
                           <td className="px-10 py-8">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-white transition-colors">
                                    <Building2 className="w-5 h-5" />
                                 </div>
                                 <div>
                                    <p className="text-sm font-black text-slate-900 tracking-tight">{order.seller?.name}</p>
                                    <p className="text-[9px] text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded-md inline-block uppercase">B2B Trade Member</p>
                                 </div>
                              </div>
                           </td>
                           <td className="px-10 py-8 text-right font-black text-slate-900 text-sm">
                              {order.amount.toLocaleString('tr-TR')} {order.currency}
                           </td>
                           <td className="px-10 py-8 text-right font-black text-indigo-600 text-sm">
                              - {comm.toLocaleString('tr-TR')} {order.currency}
                           </td>
                           <td className="px-10 py-8 text-right font-black text-emerald-600 text-sm">
                              {payout.toLocaleString('tr-TR')} {order.currency}
                           </td>
                           <td className="px-10 py-8">
                              <div className={`px-4 py-2 rounded-2xl border text-[9px] font-black uppercase inline-flex items-center gap-2 ${order.status === 'PAID' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                 {order.status === 'PAID' ? <AlertCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                                 {order.status === 'PAID' ? 'ÖDEME BEKLİYOR' : 'TRANSFER EDİLDİ'}
                              </div>
                           </td>
                        </tr>
                      )
                   })}
                </tbody>
             </table>
             {orders.length === 0 && (
                <div className="p-24 text-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                      <CreditCard className="w-12 h-12" />
                   </div>
                   <p className="text-slate-400 font-black uppercase text-xs tracking-[0.2em]">Kayıtlı Finansal İşlem Bulunmuyor</p>
                </div>
             )}
          </div>
       </div>

    </div>
  );
}
