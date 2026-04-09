'use client';

import { Bell, Search, LayoutDashboard, FileText, FileBadge, Truck, Settings, LifeBuoy, ChevronRight, ShieldCheck, CheckCircle2, XCircle, MessageSquare, ArrowLeft, Download, Building2, MapPin, Globe, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function BidDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  const [bid, setBid] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [isCounterModalOpen, setIsCounterModalOpen] = useState(false);
  const [counterAmount, setCounterAmount] = useState<number>(0);
  const [counterNote, setCounterNote] = useState('');
  const [isSubmittingCounter, setIsSubmittingCounter] = useState(false);

  useEffect(() => {
    async function loadBid() {
      try {
        const res = await fetch('/api/bids');
        const data = await res.json();
        if (data.success && data.data) {
          // Normalde direkt API'dan spesifik ID çekilir (GET /api/bids/:id)
          // Şimdilik liste içinden buluyoruz:
          const found = data.data.find((b: any) => b.id.toLowerCase() === (params.id as string).toLowerCase());
          setBid(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadBid();
  }, [params.id]);

  async function handleSendCounterOffer() {
    if (!bid) return;
    setIsSubmittingCounter(true);
    try {
      const res = await fetch(`/api/bids/${bid.id}/counter`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ counterAmount, counterNote }),
      });
      const data = await res.json();
      if (data.success) {
        setBid(data.data); // Güncel bid verisini state'e yaz
        setIsCounterModalOpen(false);
        alert('Alt teklifiniz başarıyla satıcıya iletildi!');
      } else {
        alert('Hata: ' + data.message);
      }
    } catch (err) {
      alert('Sistemsel bir hata oluştu');
    } finally {
      setIsSubmittingCounter(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <span className="font-bold text-xl tracking-tight text-[#0f172a]">Ulusal Tedarik Ağı</span>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-blue-700">Global Logistics Corp</h3>
            <p className="text-xs text-gray-500">Verified Supplier</p>
          </div>

          <nav className="space-y-1">
            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Feed
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <FileText className="w-5 h-5" />
              My Requests
            </a>
            <a href="/bids" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold transition-colors">
              <FileBadge className="w-5 h-5" />
              Bids
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <Truck className="w-5 h-5" />
              Logistics
            </a>
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
          <button className="w-full py-3 px-4 bg-[#0141a0] hover:bg-blue-800 text-white font-semibold rounded-full transition-colors shadow-sm">
            Create Request
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex gap-4 items-center">
             <button onClick={() => router.back()} className="p-2 hover:bg-gray-50 rounded-full text-gray-500 transition-colors">
               <ArrowLeft className="w-5 h-5" />
             </button>
             <div className="text-sm font-medium text-gray-400 hidden lg:flex items-center gap-2">
                <a href="/bids" className="hover:text-blue-600 transition-colors">Teklif Değerlendirme</a>
                <ChevronRight className="w-4 h-4" />
                <span className="text-blue-700 font-semibold border-b-2 border-blue-700 pb-[26px] -mb-[26px]">Teklif Detayı</span>
             </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-gray-700 relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 cursor-pointer">
               <span className="text-xs font-bold">G</span>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <div className="p-10 flex-1 max-w-[1400px]">
          
          {loading ? (
             <div className="flex justify-center py-32"><div className="w-10 h-10 border-4 border-[#0141a0] border-t-transparent rounded-full animate-spin"></div></div>
          ) : !bid ? (
             <div className="text-center py-32 text-gray-500 font-medium">Teklif bulunamadı.</div>
          ) : (
             <>
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 mb-2">
                      <span className="px-2 py-1 bg-white border border-gray-200 rounded text-gray-600">Teklif ID: {bid.id.split('-')[0].toUpperCase()}</span>
                      <span className="text-gray-400">•</span>
                      <span>{new Date(bid.createdAt).toLocaleDateString('tr-TR')}</span>
                      {bid.status === 'COUNTERED' && (
                         <>
                           <span className="text-gray-400">•</span>
                           <span className="text-blue-600 px-2 py-0.5 bg-blue-50 border border-blue-100 rounded">Alt Teklif Beklemede</span>
                         </>
                      )}
                    </div>
                    <h1 className="text-3xl font-extrabold text-[#1e293b] tracking-tight">{bid.post?.title || 'İlan'}</h1>
                  </div>
                  
                  <div className="flex items-center gap-3">
                     {bid.status === 'ACCEPTED' && (
                        <div className="px-6 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl font-bold flex items-center gap-2 animate-pulse">
                           <CheckCircle2 className="w-5 h-5" />
                           Teklif Onaylandı!
                        </div>
                     )}
                     {bid.status === 'REJECTED' && (
                        <div className="px-6 py-2 bg-red-50 text-red-700 border border-red-200 rounded-xl font-bold flex items-center gap-2">
                           <XCircle className="w-5 h-5" />
                           Teklif Reddedildi
                        </div>
                     )}
                     <button className="px-4 py-2 bg-white text-gray-700 text-sm font-bold border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        PDF İndir
                     </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column (Company & Details) */}
                  <div className="lg:col-span-2 space-y-8">
                    
                    {/* Company Card */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
                       <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6">Tedarikçi Firma Profilİ</h3>
                       
                       <div className="flex flex-col sm:flex-row gap-6">
                          <div className="w-24 h-24 bg-[#0f172a] rounded-2xl flex items-center justify-center text-white font-bold text-2xl shrink-0">
                             {bid.company?.name ? bid.company.name.substring(0,2).toUpperCase() : 'CO'}
                          </div>
                          
                          <div className="flex-1">
                             <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                    {bid.company?.name || 'Bilinmeyen Firma'}
                                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                                  </h2>
                                  <p className="text-sm font-medium text-gray-500 mt-1">Sertifikalı Üretici & İhracatçı</p>
                                </div>
                                <div className="text-right">
                                   <div className="flex items-center justify-end gap-1 text-yellow-500 font-bold mb-1">
                                      <Star className="w-4 h-4 fill-yellow-500" /> 4.9
                                   </div>
                                   <div className="text-[11px] text-gray-400 font-medium tracking-wide">124 Değerlendirme</div>
                                </div>
                             </div>

                             <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                   <MapPin className="w-4 h-4 text-gray-400" />
                                   <div className="text-sm font-medium text-gray-700">İstanbul, TR</div>
                                </div>
                                <div className="flex items-center gap-3">
                                   <Building2 className="w-4 h-4 text-gray-400" />
                                   <div className="text-sm font-medium text-gray-700">2010'dan beri üye</div>
                                </div>
                                <div className="flex items-center gap-3">
                                   <Globe className="w-4 h-4 text-gray-400" />
                                   <div className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">www.firma.com</div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Commercial Terms */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
                       <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6">Ticari Şartlar & Notlar</h3>
                       
                       <div className="space-y-6">
                         <div className="p-5 bg-[#f8fafc] border border-blue-100 rounded-xl leading-relaxed text-sm text-gray-700 font-medium">
                            <span className="font-bold text-[#0141a0]">Satıcı Notu: </span> 
                            {bid.note || 'Özel bir not belirtilmemiş. Ürünler stoktan hemen teslim edilecektir. Fiyatlarımıza nakliye ve KDV dahil değildir.'}
                         </div>

                         <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 pt-6">
                            <div>
                               <div className="text-xs text-gray-400 font-medium mb-1">Teslimat</div>
                               <div className="font-bold text-gray-900">3 İş Günü</div>
                            </div>
                            <div>
                               <div className="text-xs text-gray-400 font-medium mb-1">Lojistik Türü</div>
                               <div className="font-bold text-gray-900">EXW (Fabrika Teslim)</div>
                            </div>
                            <div>
                               <div className="text-xs text-gray-400 font-medium mb-1">Geçerlilik</div>
                               <div className="font-bold text-gray-900">7 Gün</div>
                            </div>
                            <div>
                               <div className="text-xs text-gray-400 font-medium mb-1">Ödeme</div>
                               <div className="font-bold text-gray-900">Havale / EFT</div>
                            </div>
                         </div>
                       </div>
                    </div>

                    {/* Chat Mockup */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col h-80 overflow-hidden">
                       <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                          <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                             <MessageSquare className="w-4 h-4" /> Temsilciye Soru Sor
                          </h3>
                       </div>
                       <div className="flex-1 p-6 overflow-y-auto bg-[#f8fafc] flex flex-col justify-end">
                          <div className="text-center text-xs font-medium text-gray-400 mb-4">Sohbeti Başlatın</div>
                       </div>
                       <div className="p-4 bg-white border-t border-gray-100 flex items-center gap-3">
                          <input type="text" placeholder="Firma temsilcisine bir mesaj yaz..." className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-blue-300" />
                          <button className="w-10 h-10 bg-[#0141a0] rounded-full flex items-center justify-center text-white flex-shrink-0 hover:bg-blue-800 transition-colors shadow-md">
                             <ChevronRight className="w-5 h-5" />
                          </button>
                       </div>
                    </div>

                  </div>

                  {/* Right Column (Action Box) */}
                  <div className="space-y-6 lg:col-span-1">
                    
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#0141a0] to-blue-400"></div>
                       
                       <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6 mt-2">Teklif Özeti</h3>
                       
                       <div className="text-center pb-6 border-b border-gray-100 mb-6">
                         <div className="text-sm font-medium text-gray-500 mb-1">Toplam Tutar</div>
                         <div className={`text-4xl font-extrabold tracking-tight ${bid.status === 'COUNTERED' ? 'text-gray-400 line-through' : 'text-[#0141a0]'}`}>
                           {bid.amount.toLocaleString('tr-TR')} 
                           <span className="text-lg ml-1 text-gray-600">{bid.currency === 'USD' ? '$' : bid.currency === 'EUR' ? '€' : '₺'}</span>
                         </div>
                         {bid.status === 'COUNTERED' && bid.counterAmount && (
                            <div className="text-3xl font-extrabold text-blue-600 mt-2">
                               {bid.counterAmount.toLocaleString('tr-TR')} 
                               <span className="text-lg ml-1 text-gray-600">{bid.currency === 'USD' ? '$' : bid.currency === 'EUR' ? '€' : '₺'}</span>
                            </div>
                         )}
                         <div className="text-xs font-bold text-gray-400 mt-2 tracking-wide">+ KDV Dahil Değil</div>
                       </div>

                       <div className="space-y-3 mb-6">
                         <div className="flex justify-between text-sm">
                           <span className="text-gray-500">Birim Fiyat</span>
                           <span className="font-bold text-gray-900">{bid.amount.toLocaleString('tr-TR')} {bid.currency}</span>
                         </div>
                         <div className="flex justify-between text-sm">
                           <span className="text-gray-500">Miktar</span>
                           <span className="font-bold text-gray-900">1 Adet / Paket</span>
                         </div>
                         <div className="flex justify-between text-sm">
                           <span className="text-gray-500">Komisyon (%0.5)</span>
                           <span className="font-bold text-emerald-600">Alıcı Ödemez</span>
                         </div>
                       </div>

                       <div className="space-y-3">
                         {bid.status === 'ACCEPTED' ? (
                            <button 
                              onClick={() => router.push(`/checkout/${bid.id}`)}
                              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 transition-all text-sm"
                            >
                               <ShieldCheck className="w-5 h-5" />
                               Güvenli Ödemeyi Tamamla
                            </button>
                         ) : bid.status === 'REJECTED' ? (
                            <button disabled className="w-full py-3.5 bg-gray-100 text-gray-400 font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm cursor-not-allowed">
                               <XCircle className="w-4 h-4" />
                               Süreç Sona Erdi
                            </button>
                         ) : (
                           <>
                              <button className="w-full py-3.5 bg-[#0141a0] hover:bg-blue-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 transition-all text-sm">
                                <CheckCircle2 className="w-5 h-5" />
                                {bid.status === 'COUNTERED' ? 'Yeni Teklifi Onayla (Alıcı)' : 'Teklifi Onayla & Devam Et'}
                              </button>
                              {bid.status !== 'COUNTERED' && (
                                <button 
                                  onClick={() => {
                                    setCounterAmount(Math.floor(bid.amount * 0.95)); 
                                    setCounterNote(bid.note || '');
                                    setIsCounterModalOpen(true);
                                  }}
                                  className="w-full py-3.5 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
                                >
                                  <MessageSquare className="w-4 h-4 text-gray-500" />
                                  Alt Teklif İlet (-%5)
                                </button>
                              )}
                              <button className="w-full py-3.5 bg-transparent text-gray-400 hover:text-red-600 font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm">
                                <XCircle className="w-4 h-4" />
                                Teklifi Reddet
                              </button>
                           </>
                         )}
                       </div>
                    </div>

                  </div>

                </div>
             </>
          )}

        </div>
      </main>

      {/* Alt Teklif Modali */}
      {isCounterModalOpen && bid && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
             
             <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
               <h2 className="text-lg font-bold text-gray-900">Alt Teklif İlet</h2>
               <button onClick={() => setIsCounterModalOpen(false)} className="text-gray-400 hover:text-gray-900 transition-colors p-1">
                 <XCircle className="w-5 h-5" />
               </button>
             </div>
             
             <div className="p-6 space-y-6">
               <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100/50">
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-xs font-semibold text-gray-500 uppercase">Mevcut Teklif</span>
                     <span className="text-sm font-bold text-gray-900">{bid.amount.toLocaleString('tr-TR')} {bid.currency}</span>
                  </div>
                  <div className="text-[10px] text-gray-500">Satıcı: {bid.company?.name || 'Bilinmeyen Firma'}</div>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Yeni Teklif Edeceğiniz Miktar</label>
                 <div className="relative">
                    <input 
                      type="number" 
                      value={counterAmount}
                      onChange={(e) => setCounterAmount(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl font-bold text-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors pl-14"
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-gray-400">{bid.currency === 'USD' ? '$' : bid.currency === 'EUR' ? '€' : '₺'}</span>
                 </div>
                 <p className="text-xs font-medium text-emerald-600">%5 İndirimli hali otomatik hesaplandı. Değiştirebilirsiniz.</p>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700">Satıcıya İletilecek Not (Opsiyonel)</label>
                 <textarea 
                   rows={3} 
                   value={counterNote}
                   onChange={(e) => setCounterNote(e.target.value)}
                   className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none"
                   placeholder="Fiyatı 10.000 düşürürseniz hemen onaylayacağım..."
                 ></textarea>
               </div>
             </div>

             <div className="p-5 border-t border-gray-100 flex gap-3 bg-gray-50">
               <button 
                 onClick={() => setIsCounterModalOpen(false)}
                 className="flex-1 py-3 bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-sm"
               >
                 İptal
               </button>
               <button 
                 onClick={handleSendCounterOffer}
                 disabled={isSubmittingCounter}
                 className="flex-[2] py-3 bg-[#0141a0] hover:bg-blue-800 disabled:opacity-60 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all text-sm"
               >
                 {isSubmittingCounter ? 'İletiliyor...' : 'Teklifi İlet'}
               </button>
             </div>

           </div>
         </div>
      )}

    </div>
  );
}
