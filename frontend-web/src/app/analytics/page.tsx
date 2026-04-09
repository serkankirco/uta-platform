'use client';

import { Bell, Search, LayoutDashboard, FileText, FileBadge, Truck, Settings, LifeBuoy, ChevronRight, Package, CheckCircle2, Clock, MapPin, ExternalLink, Download, ArrowLeft, TrendingUp, TrendingDown, Users, CreditCard, PieChart, BarChart3, Activity, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AnalyticsPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.success) {
          setOrders(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const totalVolume = orders.reduce((sum, o) => sum + o.amount, 0);
  const avgOrder = orders.length > 0 ? totalVolume / orders.length : 0;

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-gray-800 font-sans flex">
      {/* Sidebar (Unified) */}
      <aside className="w-64 bg-[#0f172a] text-white border-r border-gray-800 flex flex-col fixed h-full z-10 shadow-2xl">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
            <span className="font-bold text-xl tracking-tight">UTA Analytics</span>
          </div>

          <nav className="space-y-1">
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <LayoutDashboard className="w-5 h-5" /> Marketplace
            </a>
            <a href="/analytics" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold transition-colors">
              <BarChart3 className="w-5 h-5" /> Analytics
            </a>
            <a href="/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <Package className="w-5 h-5" /> Siparişlerim
            </a>
            <a href="/seller/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <CreditCard className="w-5 h-5" /> Satış Paneli
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-xl font-bold text-gray-800">İş Analitiği & Raporlama</h1>
          <div className="flex items-center gap-4">
             <div className="text-sm font-medium text-gray-400">Son 30 Gün</div>
             <div className="w-px h-6 bg-gray-100"></div>
             <button className="p-2 text-gray-400 hover:text-gray-900"><Download className="w-5 h-5" /></button>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-10 flex-1 space-y-8 max-w-[1600px]">
          
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <StatCard title="Toplam İşlem Hacmi" value={`${totalVolume.toLocaleString('tr-TR')} TL`} trend="+12.5%" icon={<TrendingUp className="w-6 h-6 text-emerald-500" />} />
             <StatCard title="Toplam Sipariş" value={orders.length} trend="+3" icon={<Package className="w-6 h-6 text-blue-500" />} />
             <StatCard title="Ort. Sepet Tutarı" value={`${avgOrder.toLocaleString('tr-TR')} TL`} trend="-2.1%" icon={<Activity className="w-6 h-6 text-orange-500" />} />
             <StatCard title="Aktif Tedarikçi" value="12" trend="+4" icon={<Users className="w-6 h-6 text-purple-500" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             
             {/* Main Chart Card */}
             <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-10">
                   <div>
                      <h3 className="text-lg font-bold text-gray-900">Aylık Ticaret Hacmi</h3>
                      <p className="text-sm text-gray-400">Gerçekleşen siparişlerin aylık dağılımı</p>
                   </div>
                   <div className="flex gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                         <div className="w-2 h-2 bg-blue-600 rounded-full"></div> 2026
                      </div>
                   </div>
                </div>

                {/* SVG Bar Chart Simulation */}
                <div className="h-64 mt-10 flex items-end justify-between gap-4 px-4">
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[40%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative">
                      <span className="absolute -top-8 text-[10px] font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">12K</span>
                   </div>
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[60%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative"></div>
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[30%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative"></div>
                   <div className="w-full bg-blue-600 rounded-t-2xl h-[85%] hover:bg-blue-700 transition-all flex flex-col items-center group relative shadow-lg shadow-blue-900/10">
                      <span className="absolute -top-8 text-[10px] font-bold text-blue-600">Bakiyat</span>
                   </div>
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[45%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative"></div>
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[65%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative"></div>
                   <div className="w-full bg-blue-500/10 rounded-t-2xl h-[55%] hover:bg-blue-500/30 transition-all flex flex-col items-center group relative"></div>
                </div>
                <div className="flex justify-between mt-4 px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                   <span>Oca</span><span>Şub</span><span>Mar</span><span>Nis</span><span>May</span><span>Haz</span><span>Tem</span>
                </div>
             </div>

             {/* Right Distribution Card */}
             <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Kategori Dağılımı</h3>
                <p className="text-sm text-gray-400 mb-10">En çok ticaret yapılan sektörler</p>
                
                <div className="flex-1 flex flex-col justify-center gap-6">
                   <CategoryRow label="Lojistik" percent={45} color="bg-blue-600" />
                   <CategoryRow label="Tekstil" percent={25} color="bg-purple-500" />
                   <CategoryRow label="Gıda / İçecek" percent={15} color="bg-orange-400" />
                   <CategoryRow label="Elektronik" percent={10} color="bg-emerald-500" />
                   <CategoryRow label="Diğer" percent={5} color="bg-gray-300" />
                </div>
                
                <div className="mt-10 pt-8 border-t border-gray-50">
                   <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2">
                      Raporun Tamamını Gör <ChevronRight className="w-4 h-4" />
                   </button>
                </div>
             </div>

          </div>

          {/* Bottom Table: Recent Transactions */}
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">Son İşlemler</h3>
                <button className="text-blue-600 font-bold text-sm hover:underline">Tümünü Gör</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-gray-50/50 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                         <th className="py-4 px-8">İşlem ID</th>
                         <th className="py-4 px-8">Durum</th>
                         <th className="py-4 px-8">Alıcı / Satıcı</th>
                         <th className="py-4 px-8">Tutar</th>
                         <th className="py-4 px-8 text-right">Tarih</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                      {orders.slice(0, 5).map(order => (
                         <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                            <td className="py-5 px-8">
                               <div className="font-bold text-gray-900">#ORD-{order.id.split('-')[0].toUpperCase()}</div>
                               <div className="text-[10px] text-gray-400 font-medium">{order.post?.title}</div>
                            </td>
                            <td className="py-5 px-8">
                               <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase">{order.status}</span>
                            </td>
                            <td className="py-5 px-8 text-sm">
                               <div className="font-bold text-gray-700">{order.buyer?.name}</div>
                               <div className="text-[10px] text-gray-400 italic">TeknoLojistik A.Ş.</div>
                            </td>
                            <td className="py-5 px-8 font-black text-gray-900">{order.amount.toLocaleString('tr-TR')} {order.currency}</td>
                            <td className="py-5 px-8 text-right text-xs text-gray-400 font-bold">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, trend, icon }: any) {
  const isUp = trend.startsWith('+');
  return (
    <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-default group">
       <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">{icon}</div>
          <div className={`flex items-center gap-1 text-xs font-black px-2 py-1 rounded-lg ${isUp ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
             {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />} {trend}
          </div>
       </div>
       <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">{title}</p>
       <h4 className="text-2xl font-black text-gray-900">{value}</h4>
    </div>
  )
}

function CategoryRow({ label, percent, color }: any) {
  return (
    <div className="space-y-2">
       <div className="flex justify-between items-end">
          <span className="text-sm font-bold text-gray-700">{label}</span>
          <span className="text-xs font-black text-gray-400">{percent}%</span>
       </div>
       <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
          <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%` }}></div>
       </div>
    </div>
  )
}
