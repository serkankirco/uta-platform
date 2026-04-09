'use client';

import { Bell, Search, LayoutDashboard, FileText, FileBadge, Truck, Settings, LifeBuoy, ChevronRight, Package, CheckCircle2, Clock, MapPin, ExternalLink, Download, ArrowLeft, ShoppingBag, Store, MoreVertical, Ship, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SellerOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.success && data.data) {
          // MVP: Tüm siparişleri gösteriyoruz
          setOrders(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  async function updateOrderStatus(orderId: string, status: string) {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
      }
    } catch (err) {
      alert('Güncelleme hatası');
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] text-white border-r border-gray-800 flex flex-col fixed h-full z-10 shadow-2xl">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-blue-500 rounded-lg shadow-lg shadow-blue-500/20"></div>
            <span className="font-bold text-xl tracking-tight">UTA Satıcı</span>
          </div>

          <nav className="space-y-1">
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Marketplace
            </a>
            <a href="/seller/bids" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <FileBadge className="w-5 h-5" />
              Teklif Yönetimi
            </a>
            <a href="/seller/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold transition-colors shadow-lg shadow-blue-600/20">
              <Package className="w-5 h-5" />
              Gelen Siparişler
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              <Store className="w-5 h-5" />
              Mağaza Ayarları
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex gap-4 items-center text-sm font-bold text-gray-400">
             <span>Satıcı Paneli</span>
             <ChevronRight className="w-4 h-4" />
             <span className="text-gray-900">Sipariş Yönetimi</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-gray-700 relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3">
               <span className="text-sm font-bold text-gray-700">TeknoLojistik A.Ş.</span>
               <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 font-bold text-xs cursor-pointer">TL</div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <div className="p-10 flex-1 max-w-[1400px]">
          
          <div className="mb-10 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-black text-[#1e293b] tracking-tight mb-2">Satışlarınızı Yönetin</h2>
              <p className="text-gray-500 font-medium italic">Gelen siparişlerin kargo ve hazırlık süreçlerini buradan güncelleyebilirsiniz.</p>
            </div>
            
            <div className="flex gap-4">
               <div className="px-6 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <p className="text-[10px] text-emerald-600 font-black uppercase mb-1">Toplam Kazanç</p>
                  <p className="text-2xl font-black text-emerald-700">142.500 <span className="text-sm">TL</span></p>
               </div>
               <div className="px-6 py-4 bg-blue-50 border border-blue-100 rounded-2xl">
                  <p className="text-[10px] text-blue-600 font-black uppercase mb-1">Bekleyen Sipariş</p>
                  <p className="text-2xl font-black text-blue-700">{orders.filter(o => o.status === 'PAID').length}</p>
               </div>
            </div>
          </div>

          {loading ? (
             <div className="flex justify-center py-32"><div className="w-10 h-10 border-4 border-[#0141a0] border-t-transparent rounded-full animate-spin"></div></div>
          ) : (
            <div className="space-y-6">
              {orders.map(order => (
                <div key={order.id} className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
                   <div className="flex flex-col lg:flex-row gap-10">
                     
                     {/* Order Info */}
                     <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                              <Package className="w-6 h-6" />
                           </div>
                           <div>
                              <div className="flex items-center gap-2 mb-0.5">
                                 <h3 className="text-lg font-black text-gray-900">{order.post?.title || 'Ürün'}</h3>
                                 <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded font-bold text-gray-500 uppercase">#{order.id.split('-')[0]}</span>
                              </div>
                              <p className="text-sm text-gray-400 font-semibold flex items-center gap-1">
                                <span className="text-blue-600">{order.buyer?.name || 'Müşteri'}</span> tarafından sipariş edildi
                              </p>
                           </div>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-50">
                           <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Ödeme Tutarı</p>
                              <p className="font-black text-gray-900">{order.amount.toLocaleString('tr-TR')} {order.currency}</p>
                           </div>
                           <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Sipariş Tarihi</p>
                              <p className="font-bold text-gray-600">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</p>
                           </div>
                           <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Durum</p>
                              <div className="flex items-center gap-1.5">
                                 {order.status === 'PAID' && <span className="flex items-center gap-1 text-emerald-600 text-xs font-black"><CheckCircle2 className="w-3.5 h-3.5"/> ÖDEME ALINDI</span>}
                                 {order.status === 'SHIPPING' && <span className="flex items-center gap-1 text-blue-600 text-xs font-black"><Ship className="w-3.5 h-3.5"/> YOLDA</span>}
                                 {order.status === 'COMPLETED' && <span className="flex items-center gap-1 text-gray-500 text-xs font-black"><Check className="w-3.5 h-3.5"/> TESLİM EDİLDİ</span>}
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Actions */}
                     <div className="lg:w-72 flex flex-col justify-center gap-3">
                        {order.status === 'PAID' && (
                           <button 
                             onClick={() => updateOrderStatus(order.id, 'SHIPPING')}
                             className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                           >
                              <Ship className="w-5 h-5" /> Kargoya Ver
                           </button>
                        )}
                        {order.status === 'SHIPPING' && (
                           <button 
                             onClick={() => updateOrderStatus(order.id, 'COMPLETED')}
                             className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                           >
                              <CheckCircle2 className="w-5 h-5" /> Teslimatı Onayla
                           </button>
                        )}
                        <button className="w-full py-3 bg-white border border-gray-200 text-gray-500 font-bold rounded-2xl hover:bg-gray-50 transition-all text-xs">
                           Detaylı Bilgi & Adres
                        </button>
                     </div>

                   </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
