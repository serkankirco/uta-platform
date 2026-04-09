'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from "@/components/layout/AppLayout";
import { 
  Building2, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Clock3,
  MessageSquare,
  FileText,
  Search,
  Filter,
  Loader2,
  Package,
  ArrowUpRight,
  TrendingUp,
  ChevronRight,
  Zap,
  X,
  Info,
  Trash2,
  AlertTriangle,
  CalendarDays,
  CreditCard,
  Hash
} from "lucide-react";

export default function MyBidsPage() {
  const [bids, setBids] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBid, setSelectedBid] = useState<any>(null);
  const [bidToCancel, setBidToCancel] = useState<any>(null);

  async function fetchMyBids() {
    setLoading(true);
    const companyId = localStorage.getItem('companyId');
    if (!companyId) return;

    try {
      const res = await fetch(`/api/bids?companyId=${companyId}`);
      if (!res.ok) {
         console.error("Backend error when fetching bids:", res.status);
         setBids([]);
         return;
      }
      const data = await res.json();
      const bidsArray = Array.isArray(data) ? data : (data?.data || []);
      setBids(bidsArray);
    } catch (err) {
      console.error("Bids fetch failed (syntax or network)", err);
      setBids([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMyBids();
  }, []);

  const handleCancelBid = async (id: string) => {
    try {
      const res = await fetch(`/api/bids/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBids(bids.filter(b => b.id !== id));
        setBidToCancel(null);
      }
    } catch (error) {
      console.error("Failed to cancel bid", error);
    }
  };

  const filteredBids = bids.filter(bid => 
    bid.post?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bid.note?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-10 py-12 space-y-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 animate-in fade-in slide-in-from-top-4 duration-700">
           <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-full border border-indigo-100">
                 <Zap className="w-3 h-3 text-indigo-500 fill-current" />
                 <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">Finans & Operasyon</span>
              </div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                Tekliflerim <br/>
                <span className="text-slate-300">Ve Başvurularım</span>
              </h1>
              <p className="text-sm text-slate-400 font-medium max-w-md"> platform üzerinden gönderdiğiniz tüm resmi teklifleri buradan takip edebilir, durumu güncelleyebilirsiniz.</p>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                 <input 
                    type="text" 
                    placeholder="İlan başlığı veya notu ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-6 text-xs font-bold focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 outline-none transition-all shadow-sm w-full md:w-80"
                 />
              </div>
              <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm">
                 <Filter className="w-5 h-5" />
              </button>
           </div>
        </div>

        {/* Bids Grid */}
        <div className="grid grid-cols-1 gap-8">
           {loading ? (
             <div className="flex flex-col items-center justify-center py-40 gap-4">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Teklifler Yükleniyor...</p>
             </div>
           ) : filteredBids.length > 0 ? (
             filteredBids.map((bid) => (
                <BidCard 
                   key={bid.id} 
                   bid={bid} 
                   onView={() => setSelectedBid(bid)} 
                   onCancel={() => setBidToCancel(bid)}
                />
             ))
           ) : (
             <div className="bg-white rounded-[3rem] p-24 text-center border-2 border-dashed border-slate-100 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200 mx-auto mb-8 shadow-inner">
                   <Package className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">Henüz Teklifiniz Yok</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-10">Tedarik akışındaki ilanlara teklif vererek burada görebilirsiniz.</p>
                <a href="/feed" className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-slate-900 text-white px-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
                   İlanları İncele <ArrowUpRight className="w-4 h-4" />
                </a>
             </div>
           )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedBid && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-white animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter">Teklif Detayları</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {selectedBid.id.slice(0,8)}...</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedBid(null)}
                className="w-10 h-10 rounded-full hover:bg-white flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-4">
                <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] border-b border-indigo-100 pb-2">İlan Bilgileri</h4>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-6">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm grow-0 shrink-0">
                      <Building2 className="w-8 h-8 text-slate-300" />
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{selectedBid.post?.company?.name}</p>
                      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{selectedBid.post?.title}</h3>
                   </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] border-b border-indigo-100 pb-2">Teklif Şartlarınız</h4>
                <div className="grid grid-cols-2 gap-6">
                    <DetailItem icon={<TrendingUp />} label="Birim Fiyat" value={`${selectedBid.amount.toLocaleString()} ${selectedBid.currency}`} isIndigo />
                    <DetailItem icon={<Hash />} label="Ölçü / Birim" value={selectedBid.unit || 'Adet'} />
                    <DetailItem icon={<CalendarDays />} label="Teslimat Süresi" value={selectedBid.deliveryTime || 'Hemen'} />
                    <DetailItem icon={<CreditCard />} label="Ödeme Şekli" value={selectedBid.paymentTerms || 'Nakit'} />
                </div>
              </div>

              {selectedBid.note && (
                <div className="space-y-4">
                  <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] border-b border-indigo-100 pb-2">Notunuz</h4>
                  <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-100/50 italic text-sm font-medium text-slate-700 leading-relaxed shadow-inner">
                    "{selectedBid.note}"
                  </div>
                </div>
              )}

              {selectedBid.status === 'COUNTERED' && (
                <div className="p-8 bg-indigo-600 rounded-[2.5rem] text-white space-y-4 shadow-xl shadow-indigo-600/30">
                   <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Karşı Teklif Geldi</span>
                   </div>
                   <div className="flex items-center justify-between border-t border-indigo-500 pt-4">
                      <div>
                         <p className="text-[9px] font-medium opacity-70 uppercase tracking-widest">Önerilen Fiyat</p>
                         <p className="text-2xl font-black">{selectedBid.counterAmount?.toLocaleString()} {selectedBid.currency}</p>
                      </div>
                      <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-slate-900 hover:text-white transition-all">
                         İncele
                      </button>
                   </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex gap-4">
              <button 
                onClick={() => setSelectedBid(null)}
                className="flex-1 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-slate-900 transition-all shadow-sm active:scale-95"
              >
                Kapat
              </button>
              <button 
                 className="flex-1 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/20 active:scale-95"
              >
                Mesaj Gönder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {bidToCancel && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl space-y-8 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center text-rose-500 mx-auto border border-rose-100 shadow-inner">
                 <AlertTriangle className="w-10 h-10" />
              </div>
              <div className="text-center space-y-2">
                 <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Emin misiniz?</h2>
                 <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                    Bu teklifi iptal etmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
                 </p>
              </div>
              <div className="flex gap-4 pt-4">
                 <button 
                    onClick={() => setBidToCancel(null)}
                    className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95"
                 >
                    Vazgeç
                 </button>
                 <button 
                    onClick={() => handleCancelBid(bidToCancel.id)}
                    className="flex-1 py-4 bg-rose-500 hover:bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-rose-500/30 transition-all active:scale-95"
                 >
                    Teklifi İptal Et
                 </button>
              </div>
           </div>
        </div>
      )}
    </AppLayout>
  );
}

function BidCard({ bid, onView, onCancel }: any) {
  const date = new Date(bid.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  
  const getStatusComponent = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <div className="flex items-center gap-2 text-amber-500 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100"><Clock3 className="w-4 h-4" /><span className="text-[10px] font-black uppercase tracking-widest">İnceleniyor</span></div>;
      case 'ACCEPTED':
        return <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100"><CheckCircle2 className="w-4 h-4" /><span className="text-[10px] font-black uppercase tracking-widest">Onaylandı</span></div>;
      case 'REJECTED':
        return <div className="flex items-center gap-2 text-rose-500 bg-rose-50 px-4 py-2 rounded-xl border border-rose-100"><XCircle className="w-4 h-4" /><span className="text-[10px] font-black uppercase tracking-widest">Reddedildi</span></div>;
      case 'COUNTERED':
        return <div className="flex items-center gap-2 text-indigo-500 bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100"><TrendingUp className="w-4 h-4" /><span className="text-[10px] font-black uppercase tracking-widest">Karşı Teklif</span></div>;
      default:
        return <span className="text-[10px] font-black uppercase">{status}</span>;
    }
  };

  return (
    <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 group hover:shadow-2xl hover:shadow-indigo-600/5 transition-all overflow-hidden flex flex-col xl:flex-row animate-in slide-in-from-bottom-4 duration-500">
       <div className="w-full xl:w-72 bg-slate-50 p-8 flex flex-col justify-between border-b xl:border-b-0 xl:border-r border-slate-100 grow-0 shrink-0">
          <div className="space-y-4">
             <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100">
                <FileText className="w-7 h-7" />
             </div>
             <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Teklif Tarihi</h4>
                <p className="text-sm font-black text-slate-900">{date}</p>
             </div>
          </div>
          <div className="pt-8">
             {getStatusComponent(bid.status)}
          </div>
       </div>

       <div className="flex-1 p-10 flex flex-col md:flex-row gap-10">
          <div className="flex-1 space-y-6">
             <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                   <Building2 className="w-3 h-3" />
                   <span>Talep Sahibi: {bid.post?.company?.name || 'Firma Bilgisi Yok'}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase group-hover:text-indigo-600 transition-colors underline-offset-8 decoration-indigo-600/30 line-clamp-2">
                   {bid.post?.title || 'İlan Silinmiş veya Hatalı'}
                </h3>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-slate-100">
                <DataPoint label="Birim Fiyat" value={`${bid.amount?.toLocaleString()} ${bid.currency}`} highlight />
                <DataPoint label="Ölçü" value={bid.unit || 'Adet'} />
                <DataPoint label="Teslimat" value={bid.deliveryTime || 'Belirtilmedi'} />
                <DataPoint label="Ödeme" value={bid.paymentTerms || 'Belirtilmedi'} />
             </div>

             {bid.note && (
               <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative">
                  <MessageSquare className="absolute -top-3 -right-3 w-8 h-8 text-white fill-slate-200 stroke-none" />
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Sizin Notunuz:</p>
                  <p className="text-sm text-slate-700 italic font-medium leading-relaxed">"{bid.note}"</p>
               </div>
             )}
          </div>

          <div className="w-full md:w-48 flex flex-col gap-3 justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-8 md:pt-0 md:pl-10">
             <button 
                onClick={onView}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all active:scale-95"
             >
                Detayları Gör
             </button>
             <button 
                onClick={onCancel}
                className="w-full py-4 bg-white border border-slate-100 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95"
             >
                Teklifi İptal Et
             </button>
          </div>
       </div>
    </div>
  );
}

function DetailItem({ icon, label, value, isIndigo }: any) {
    return (
        <div className="flex items-start gap-4 grow">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center grow-0 shrink-0 ${isIndigo ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400'}`}>
                {React.cloneElement(icon, { size: 18 })}
            </div>
            <div className="space-y-0.5">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">{label}</p>
                <p className={`text-xs font-black uppercase tracking-tight ${isIndigo ? 'text-indigo-600' : 'text-slate-900'}`}>{value}</p>
            </div>
        </div>
    );
}

function DataPoint({ label, value, highlight }: any) {
  return (
    <div className="space-y-1">
       <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{label}</span>
       <p className={`text-xs font-black uppercase tracking-tight ${highlight ? 'text-indigo-600' : 'text-slate-700'}`}>{value}</p>
    </div>
  );
}
