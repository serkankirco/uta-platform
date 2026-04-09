'use client';

import { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { 
  Package, 
  ChevronDown, 
  ChevronUp, 
  Calendar, 
  MapPin, 
  Briefcase, 
  CheckCircle2, 
  Clock,
  Eye,
  Loader2,
  FileSignature
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MyRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function loadRequests() {
      try {
        const res = await fetch('/api/posts');
        const text = await res.text();
        const data = text ? JSON.parse(text) : {};
        if (data.success && data.data) {
          // MVP: Normalde sadece giriş yapanın ilanları çekilir
          setRequests(data.data);
        }
      } catch (err) {
        console.error("Failed to load requests:", err);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  const toggleExpand = (id: string) => {
    if (expandedId === id) setExpandedId(null);
    else setExpandedId(id);
  };

  return (
    <AppLayout breadcrumbs={
      <div className="flex items-center gap-2">
         <h1 className="text-xl font-bold text-gray-800 tracking-tight">İsteklerim</h1>
      </div>
    }>
      <div className="p-10 max-w-[1400px]">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-[#1e293b] tracking-tight mb-2">Taleplerim & İlanlarım</h2>
            <p className="text-gray-500 font-medium">Oluşturduğunuz alım ve satım taleplerini buradan yönetebilirsiniz.</p>
          </div>
          <div>
            <button 
              onClick={() => router.push('/posts/new')}
              className="px-6 py-3.5 bg-[#0056cc] hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-blue-600/20 active:scale-95 flex items-center gap-2"
            >
              <Package className="w-4 h-4" /> Yeni İlan
            </button>
          </div>
        </div>

        {loading ? (
           <div className="flex justify-center items-center py-40 flex-col gap-4">
             <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
             <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Yükleniyor...</span>
           </div>
        ) : requests.length === 0 ? (
           <div className="bg-white p-32 rounded-3xl border border-gray-100 text-center shadow-sm">
              <Package className="w-16 h-16 text-gray-200 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-500 mb-2">Henüz bir ilanınız yok</h3>
              <p className="text-gray-400 mb-8 max-w-sm mx-auto">Platformdaki fırsatları değerlendirmek için ilk talebinizi oluşturun veya satış ilanınızı yayınlayın.</p>
              <button 
                onClick={() => router.push('/posts/new')}
                className="px-8 py-4 bg-gray-50 hover:bg-blue-50 text-blue-600 font-black text-xs uppercase tracking-widest rounded-2xl transition-all"
              >
                Hemen Başla
              </button>
           </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
             {/* List Header */}
             <div className="hidden md:grid grid-cols-12 gap-4 p-6 bg-slate-50 border-b border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500">
               <div className="col-span-5">İlan Detayı</div>
               <div className="col-span-2">Durum</div>
               <div className="col-span-2">Yayın Tarihi</div>
               <div className="col-span-2 text-right">Miktar</div>
               <div className="col-span-1 text-center">İşlem</div>
             </div>

             {/* List Items */}
             <div className="divide-y divide-gray-50">
               {requests.map(req => {
                 const isExpanded = expandedId === req.id;
                 const isBuyRequest = req.type === 'BUY_REQUEST';

                 return (
                   <div key={req.id} className="transition-all hover:bg-gray-50/30 group">
                     {/* Row Content */}
                     <div 
                       className="p-6 cursor-pointer md:grid md:grid-cols-12 md:gap-4 md:items-center flex flex-col gap-4"
                       onClick={() => toggleExpand(req.id)}
                     >
                        <div className="col-span-5 flex gap-4 items-center">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${isBuyRequest ? 'bg-orange-50 text-orange-500 border-orange-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                             {isBuyRequest ? <Package className="w-5 h-5" /> : <FileSignature className="w-5 h-5" />}
                          </div>
                          <div>
                            <div className="flex gap-2 items-center mb-1">
                               <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${isBuyRequest ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                                 {isBuyRequest ? 'ALIM TALEBİ' : 'SATIŞ İLANI'}
                               </span>
                            </div>
                            <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#0056cc] transition-colors">{req.title}</h3>
                          </div>
                        </div>

                        <div className="col-span-2 hidden md:flex items-center gap-1.5">
                           <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                           <span className="text-xs font-bold text-gray-700">Aktif</span>
                        </div>

                        <div className="col-span-2 hidden md:flex items-center gap-2 text-xs font-bold text-gray-500">
                           <Calendar className="w-4 h-4 opacity-40" />
                           {new Date(req.createdAt).toLocaleDateString('tr-TR')}
                        </div>

                        <div className="col-span-2 hidden md:block text-right font-bold text-gray-900 text-sm">
                           {req.units || 'Belirtilmedi'}
                        </div>

                        <div className="col-span-1 hidden md:flex justify-center items-center">
                           <div className={`p-2 rounded-full transition-colors ${isExpanded ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}>
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                           </div>
                        </div>
                     </div>

                     {/* Expanded Details Panel */}
                     {isExpanded && (
                       <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2 duration-300">
                          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                             <div className="lg:col-span-2 space-y-6">
                                <div>
                                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Detaylı Açıklama</p>
                                   <p className="text-sm text-gray-700 font-medium leading-relaxed">
                                     {req.content || 'Bu ilan için detaylı açıklama girilmemiştir.'}
                                   </p>
                                </div>
                                <div className="flex flex-wrap gap-6">
                                   <div className="flex gap-2 items-center text-sm font-bold text-gray-600">
                                      <MapPin className="w-4 h-4 opacity-40" /> 
                                      {req.location || 'Lokasyon Belirtilmedi'}
                                   </div>
                                   <div className="flex gap-2 items-center text-sm font-bold text-gray-600">
                                      <Briefcase className="w-4 h-4 opacity-40" /> 
                                      {req.category || 'Genel'}
                                   </div>
                                   <div className="flex gap-2 items-center text-sm font-bold text-gray-600">
                                      <Clock className="w-4 h-4 opacity-40" /> 
                                      {new Date(req.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                                   </div>
                                </div>
                             </div>

                             <div className="space-y-4">
                                <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Gelen Teklifler (Bids)</p>
                                   <p className="text-2xl font-black text-[#0056cc] mb-3">Tümünü Gör</p>
                                   <button 
                                      onClick={(e) => { e.stopPropagation(); router.push('/bids'); }}
                                      className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-2"
                                   >
                                      <Eye className="w-3.5 h-3.5" /> Teklifleri İncele
                                   </button>
                                </div>
                                <div className="text-center text-[10px] font-black uppercase text-gray-400 tracking-widest cursor-pointer hover:text-gray-600 transition-colors">
                                   + İlanı Düzenle veya Kapat
                                </div>
                             </div>
                          </div>
                       </div>
                     )}
                   </div>
                 );
               })}
             </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
