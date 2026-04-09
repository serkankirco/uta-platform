'use client';

import { Bell, Search, LayoutDashboard, FileText, FileBadge, Truck, Settings, LifeBuoy, ChevronRight, XCircle, CheckCircle2, MessageSquare, ArrowLeft, Download, Building2, MapPin, Globe, Star, Clock, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SellerBidsPage() {
  const router = useRouter();
  const [bids, setBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBids() {
      try {
        const res = await fetch('/api/bids');
        const data = await res.json();
        if (data.success && data.data) {
          // MVP: Tüm teklifleri gösteriyoruz, gerçekte sadece bu firmanınkiler gösterilmeli
          setBids(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadBids();
  }, []);

  async function handleUpdateStatus(bidId: string, status: string) {
    try {
      const res = await fetch(`/api/bids/${bidId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setBids(prev => prev.map(b => b.id === bidId ? { ...b, status: status } : b));
        alert(status === 'ACCEPTED' ? 'Teklif Kabul Edildi!' : 'Teklif Reddedildi.');
      } else {
        alert('Hata: ' + data.message);
      }
    } catch (err) {
      alert('Sistemsel hata');
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <span className="font-bold text-xl tracking-tight text-[#0f172a]">U.T.A Satıcı Paneli</span>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-blue-700">TeknoLojistik A.Ş.</h3>
            <p className="text-xs text-gray-500">Gold Tedarikçi</p>
          </div>

          <nav className="space-y-1">
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Marketplace
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <FileText className="w-5 h-5" />
              Aktif İhaleler
            </a>
            <a href="/seller/bids" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold transition-colors">
              <FileBadge className="w-5 h-5" />
              Verdiğim Teklifler
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <Settings className="w-5 h-5" />
              Firma Ayarları
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-xl font-bold text-gray-800">Verilen Tekliflerin Yönetimi</h1>
          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-gray-700 relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 cursor-pointer font-bold text-xs">
               TL
            </div>
          </div>
        </header>

        {/* Page Body */}
        <div className="p-10 flex-1 max-w-[1400px]">
          
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-[#1e293b] tracking-tight mb-2">Tekliflerinizi Takip Edin</h2>
            <p className="text-gray-500 font-medium">Alıcılardan gelen karşı teklifleri (Counter Offer) buradan yanıtlayabilirsiniz.</p>
          </div>

          {loading ? (
             <div className="flex justify-center py-32"><div className="w-10 h-10 border-4 border-[#0141a0] border-t-transparent rounded-full animate-spin"></div></div>
          ) : bids.length === 0 ? (
             <div className="bg-white p-20 rounded-3xl border border-gray-100 text-center shadow-sm">
                <FileBadge className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-700">Henüz teklif vermediniz</h3>
                <p className="text-gray-400 max-w-xs mx-auto mt-2">Marketplace üzerinden ilanlara teklif vererek ticarete başlayabilirsiniz.</p>
             </div>
          ) : (
            <div className="space-y-6">
              {bids.map(bid => (
                <div key={bid.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:border-blue-200 transition-all group">
                   <div className="flex flex-col lg:flex-row justify-between gap-6">
                     
                     {/* Info Sec */}
                     <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                           <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 px-2 py-0.5 bg-blue-50 rounded">İlan: {bid.post?.title || 'Başlıksız'}</span>
                           <span className="text-xs text-gray-400 font-medium">{new Date(bid.createdAt).toLocaleDateString('tr-TR')}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate max-w-md">{bid.post?.title || 'İlan Başlığı'}</h3>
                        <div className="flex items-center gap-6 mt-4">
                           <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Verilen Teklif</p>
                              <p className="font-bold text-gray-900 text-lg">{bid.amount.toLocaleString('tr-TR')} {bid.currency}</p>
                           </div>
                           <div className="w-px h-8 bg-gray-100"></div>
                           <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Durum</p>
                              <div className="flex items-center gap-1.5">
                                 {bid.status === 'PENDING' && <span className="flex items-center gap-1.5 text-yellow-600 text-sm font-bold"><Clock className="w-4 h-4"/> Beklemede</span>}
                                 {bid.status === 'ACCEPTED' && <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold"><CheckCircle2 className="w-4 h-4"/> Kabul Edildi</span>}
                                 {bid.status === 'REJECTED' && <span className="flex items-center gap-1.5 text-red-600 text-sm font-bold"><XCircle className="w-4 h-4"/> Reddedildi</span>}
                                 {bid.status === 'COUNTERED' && <span className="flex items-center gap-1.5 text-blue-600 text-sm font-bold"><AlertCircle className="w-4 h-4"/> Karşı Teklif Geldi</span>}
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Counter Offer Box (Special) */}
                     {bid.status === 'COUNTERED' && (
                        <div className="lg:w-80 bg-blue-50/50 border border-blue-100 rounded-2xl p-5 relative overflow-hidden">
                           <div className="absolute top-0 right-0 w-16 h-16 bg-blue-600/5 -mr-8 -mt-8 rounded-full"></div>
                           <h4 className="text-[11px] font-bold text-blue-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                             <MessageSquare className="w-3.5 h-3.5" /> Alıcıdan Karşı Teklif
                           </h4>
                           <div className="mb-4">
                              <p className="text-xs text-gray-500 font-medium mb-1">Alıcının İstediği Fiyat:</p>
                              <p className="text-2xl font-black text-blue-700">{bid.counterAmount?.toLocaleString('tr-TR')} {bid.currency}</p>
                              {bid.counterNote && (
                                <p className="text-xs text-blue-600 italic mt-2 bg-white/60 p-2 rounded-lg leading-relaxed">
                                  "{bid.counterNote}"
                                </p>
                              )}
                           </div>
                           <div className="flex gap-2">
                              <button 
                                onClick={() => handleUpdateStatus(bid.id, 'ACCEPTED')}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 rounded-lg transition-colors shadow-lg shadow-blue-900/10"
                              >
                                Kabul Et
                              </button>
                              <button 
                                onClick={() => handleUpdateStatus(bid.id, 'REJECTED')}
                                className="flex-1 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold py-2.5 rounded-lg transition-colors"
                              >
                                Reddet
                              </button>
                           </div>
                        </div>
                     )}

                     {/* Regular Actions */}
                     {bid.status !== 'COUNTERED' && (
                        <div className="flex items-center gap-3">
                           <button className="px-6 py-2.5 border border-gray-200 text-gray-700 text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors">Detaylar</button>
                        </div>
                     )}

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
