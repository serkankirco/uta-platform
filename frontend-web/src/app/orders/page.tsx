'use client';

import { ChevronRight, Package, CheckCircle2, Clock, MapPin, ExternalLink, Download, ArrowLeft, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";

export default function MyOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.success && data.data) {
          // MVP: Tüm siparişleri gösteriyoruz (Giriş yapanınkiler olmalı normalde)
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

  return (
    <AppLayout breadcrumbs={
      <h1 className="text-xl font-bold text-gray-800">Sipariş Yönetimi</h1>
    }>
      <div className="p-10 max-w-[1400px]">
        
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-[#1e293b] tracking-tight mb-2">Mevcut Siparişleriniz</h2>
            <p className="text-gray-500 font-medium">Güvenli ödeme alt yapısı ile gerçekleştirdiğiniz tüm işlemler.</p>
          </div>
          <div className="flex gap-3">
             <button className="px-5 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">Filtrele</button>
             <button className="px-5 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">Dışa Aktar (CSV)</button>
          </div>
        </div>

        {loading ? (
           <div className="flex justify-center py-32"><div className="w-10 h-10 border-4 border-[#0141a0] border-t-transparent rounded-full animate-spin"></div></div>
        ) : orders.length === 0 ? (
           <div className="bg-white p-32 rounded-3xl border border-gray-100 text-center shadow-sm">
              <Package className="w-16 h-16 text-gray-100 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-400">Henüz bir siparişiniz yok</h3>
              <p className="text-gray-400 mt-2 max-w-sm mx-auto">Teklifleri onaylayıp güvenli ödeme yaparak sipariş oluşturabilirsiniz.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
                 {/* Status Accent Bar */}
                 <div className={`absolute top-0 left-0 w-1.5 h-full ${order.status === 'PAID' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                 
                 <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                   
                   {/* Main Info */}
                   <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                         <span className="text-[10px] font-black uppercase tracking-widest text-[#0141a0] px-2 py-1 bg-blue-50 rounded">Sipariş No: {order.id.split('-')[0].toUpperCase()}</span>
                         <span className="text-xs text-gray-400 font-bold">•</span>
                         <div className="flex items-center gap-1.5 text-xs text-gray-500 font-bold uppercase tracking-wider">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            {order.status === 'PAID' ? 'Ödendi / Hazırlanıyor' : order.status}
                         </div>
                      </div>
                      
                      <div>
                         <h3 className="text-xl font-black text-gray-900 mb-1">{order.post?.title || 'Ürün / Hizmet'}</h3>
                         <p className="text-sm text-gray-400 font-medium">Satıcı: <span className="text-gray-700 font-bold ml-1">TeknoLojistik A.Ş.</span></p>
                      </div>

                      <div className="flex items-center gap-8 pt-2">
                         <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase mb-0.5">Tarih</span>
                            <span className="font-bold text-gray-800 text-sm">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</span>
                         </div>
                         <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase mb-0.5">Teslimat Adresi</span>
                            <span className="font-bold text-gray-800 text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gray-300" /> İstanbul, Türkiye</span>
                         </div>
                      </div>
                   </div>

                   {/* Price & Actions */}
                   <div className="lg:w-64 text-right flex flex-col items-end gap-6">
                      <div>
                         <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Toplam İşlem Tutarı</p>
                         <p className="text-3xl font-black text-[#0141a0] tracking-tighter">
                            {order.amount.toLocaleString('tr-TR')} <span className="text-xl">{order.currency}</span>
                         </p>
                      </div>
                      <div className="flex gap-2 w-full justify-end">
                         <button className="flex-1 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 border border-gray-100">
                            <Download className="w-3.5 h-3.5" /> Fatura
                         </button>
                         <button className="flex-1 px-4 py-2.5 bg-[#0141a0] hover:bg-blue-800 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-900/10 transition-all flex items-center justify-center gap-2">
                            Takibi Gör <ChevronRight className="w-3.5 h-3.5" />
                         </button>
                      </div>
                   </div>

                 </div>

                 {/* Micro Progress Bar (Visual only) */}
                 <div className="mt-8 pt-6 border-t border-gray-50 flex items-center gap-4">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden flex gap-1">
                       <div className="h-full bg-emerald-500 w-1/4"></div>
                       <div className="h-full bg-gray-200 w-1/4"></div>
                       <div className="h-full bg-gray-200 w-1/4"></div>
                       <div className="h-full bg-gray-200 w-1/4"></div>
                    </div>
                    <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest whitespace-nowrap">Aşama 1 / 4: Paketleme</div>
                 </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </AppLayout>
  );
}
