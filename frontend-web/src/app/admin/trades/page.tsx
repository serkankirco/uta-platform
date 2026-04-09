'use client';

import { 
  ShoppingBag, 
  Search, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Timer, 
  CheckCircle2, 
  Truck, 
  CreditCard, 
  ExternalLink, 
  Building2, 
  Banknote,
  Filter,
  RefreshCcw,
  MoreVertical,
  Activity,
  Package
} from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminTradesPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000); // 30 saniyede bir güncelle
    return () => clearInterval(interval);
  }, []);

  async function fetchOrders() {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.buyer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.seller?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalVolume: orders.reduce((acc, o) => acc + o.amount, 0),
    orderCount: orders.length,
    pendingPayments: orders.filter(o => o.status === 'PAYMENT_PENDING').length,
    completed: orders.filter(o => o.status === 'COMPLETED').length
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <Activity className="w-12 h-12 text-indigo-500 animate-pulse" />
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Ticaret Verileri İşleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
       
       <div className="flex items-center justify-between">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Ticaret & Sipariş Takibi</h2>
             <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">Platform üzerindeki tüm canlı nakit akışını ve sevkiyatları izleyin.</p>
          </div>
          <button onClick={fetchOrders} className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
             <RefreshCcw className="w-5 h-5" />
          </button>
       </div>

       {/* Stats Grid */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard label="Toplam Hacim" value={`${stats.totalVolume.toLocaleString('tr-TR')} ₺`} icon={<Banknote />} color="indigo" />
          <StatCard label="Toplam Sipariş" value={stats.orderCount} icon={<ShoppingBag />} color="emerald" />
          <StatCard label="Bekleyen Ödeme" value={stats.pendingPayments} icon={<Timer />} color="amber" />
          <StatCard label="Tamamlanan" value={stats.completed} icon={<CheckCircle2 />} color="slate" />
       </div>

       {/* Table Area */}
       <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-900/5 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
             <div className="relative group">
                <Search className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Sipariş no veya firma ara..." 
                  className="bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-6 text-sm font-bold w-80 focus:outline-none focus:border-indigo-300 transition-all shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <div className="flex gap-2">
                <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase text-slate-500 hover:bg-slate-50 transition-all">
                   <Filter className="w-4 h-4" /> Filtrele
                </button>
             </div>
          </div>

          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-white">
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Sipariş & Detay</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Alıcı (Buyer)</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Satıcı (Seller)</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Tutar</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Durum</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100"></th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/80 transition-all group">
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                                  <Package className="w-6 h-6" />
                               </div>
                               <div>
                                  <p className="text-xs font-black text-slate-900 mb-0.5">#{order.id.slice(0, 8).toUpperCase()}</p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-2">
                               <div className="w-6 h-6 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><ArrowDownLeft className="w-3 h-3" /></div>
                               <span className="text-sm font-black text-slate-800">{order.buyer?.name}</span>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-2">
                               <div className="w-6 h-6 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><ArrowUpRight className="w-3 h-3" /></div>
                               <span className="text-sm font-black text-slate-800">{order.seller?.name}</span>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex flex-col">
                               <span className="text-sm font-black text-slate-900">{order.amount.toLocaleString('tr-TR')} {order.currency}</span>
                               <span className="text-[9px] font-black text-emerald-500 uppercase">Görüldü</span>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <StatusBadge status={order.status} />
                         </td>
                         <td className="px-8 py-6 text-right">
                            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm">
                               <ExternalLink className="w-4 h-4" />
                            </button>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
             {filteredOrders.length === 0 && (
                <div className="p-20 text-center flex flex-col items-center gap-4">
                   <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                      <ShoppingBag className="w-10 h-10" />
                   </div>
                   <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Herhangi bir işlem bulunamadı.</p>
                </div>
             )}
          </div>
       </div>

    </div>
  );
}

function StatCard({ label, value, icon, color }: any) {
  const colors: any = {
    indigo: "bg-indigo-600 shadow-indigo-600/20",
    emerald: "bg-emerald-600 shadow-emerald-600/20",
    amber: "bg-amber-500 shadow-amber-500/20",
    slate: "bg-slate-900 shadow-slate-900/20"
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-900/5 group hover:-translate-y-1 transition-all">
       <div className={`w-12 h-12 ${colors[color]} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
          {icon}
       </div>
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{label}</p>
       <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{value}</h4>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const configs: any = {
    'PAYMENT_PENDING': { label: 'Ödeme Bekliyor', color: 'bg-amber-50 text-amber-600 border-amber-100', icon: <Timer className="w-3 h-3" /> },
    'PAID': { label: 'Tahsil Edildi', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: <CreditCard className="w-3 h-3" /> },
    'SHIPPING': { label: 'Sevkiyatta', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: <Truck className="w-3 h-3" /> },
    'COMPLETED': { label: 'Tamamlandı', color: 'bg-slate-50 text-slate-600 border-slate-100', icon: <CheckCircle2 className="w-3 h-3" /> },
  };

  const config = configs[status] || configs['PAYMENT_PENDING'];

  return (
    <div className={`px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase inline-flex items-center gap-2 ${config.color}`}>
       {config.icon}
       {config.label}
    </div>
  );
}
