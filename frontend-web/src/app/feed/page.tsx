'use client';

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AppLayout from "@/components/layout/AppLayout";
import { 
  CheckCircle2, 
  Bookmark, 
  MoreHorizontal, 
  TrendingUp, 
  Zap, 
  Loader2,
  Package,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Truck,
  CreditCard,
  FileText,
  Activity,
  ArrowUp,
  ArrowDown,
  Layers,
  UsersRound,
  Lock,
  Crown,
  FileDigit,
  Cpu,
  Target,
  MessageSquare
} from "lucide-react";

export default function FeedPage() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  
  const [activeBidId, setActiveBidId] = useState<string | null>(null);
  const [activeDetailsId, setActiveDetailsId] = useState<string | null>(null);
  const [savedPostIds, setSavedPostIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [matchingCompanies, setMatchingCompanies] = useState<any[]>([]);
  const [membership, setMembership] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [biddingId, setBiddingId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      try {
        let url = '/api/posts?';
        if (categoryFilter) url += `category=${categoryFilter}&`;
        if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;
        
        const res = await fetch(url);
        const data = await res.json();
        const postsArray = Array.isArray(data) ? data : (data?.data || []);
        setPosts(postsArray);

        // Fetch matching companies if searching
        if (searchQuery) {
          const compRes = await fetch(`/api/companies?search=${encodeURIComponent(searchQuery)}`);
          if (compRes.ok) {
            const compData = await compRes.json();
            setMatchingCompanies(Array.isArray(compData) ? compData : []);
          }
        } else {
          setMatchingCompanies([]);
        }
      } catch (err) {
        console.error("Fetch failed", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();

    // Oturum Kontrolü (Veritabanı sıfırlandıysa temizler)
    async function checkSession() {
      const companyId = localStorage.getItem('companyId');
      if (companyId && companyId !== 'undefined') {
        try {
          const res = await fetch(`/api/companies/${companyId}`);
          if (res.status === 404) {
            console.warn("Ghost session detected. Clearing...");
            localStorage.removeItem('companyId');
            localStorage.removeItem('companyName');
          }
        } catch (e) {
          console.error("Session check failed", e);
        }
      }
    }
    checkSession();
    // Membership Kontrolü
    async function fetchMembership() {
      const companyId = localStorage.getItem('companyId');
      if (companyId) {
        try {
          const res = await fetch(`/api/membership/status/${companyId}`);
          if (res.ok) {
            const data = await res.json();
            setMembership(data);
          }
        } catch (e) {
          console.error("Membership fetch failed", e);
        }
      }
    }
    fetchMembership();
  }, [categoryFilter, searchQuery]);

  const toggleBid = (id: string) => {
    setActiveBidId(activeBidId === id ? null : id);
    setActiveDetailsId(null);
  };

  const toggleDetails = (id: string) => {
    setActiveDetailsId(activeDetailsId === id ? null : id);
    setActiveBidId(null);
  };

  const toggleSave = (id: string) => {
    const newSaved = new Set(savedPostIds);
    if (newSaved.has(id)) {
      newSaved.delete(id);
      showToast("İlan kaydedilenlerden çıkarıldı");
    } else {
      newSaved.add(id);
      showToast("İlan kaydedildi");
    }
    setSavedPostIds(newSaved);
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const submitBid = async (postId: string, bidData: any) => {
    const companyId = localStorage.getItem('companyId');
    
    if (!companyId) {
      showToast("Teklif vermek için giriş yapmalısınız!");
      setTimeout(() => window.location.href = '/login', 2000);
      return;
    }

    if (!bidData.amount || isNaN(bidData.amount) || bidData.amount <= 0) {
      showToast("Lütfen 0'dan büyük, geçerli bir tutar giriniz");
      return;
    }

    setBiddingId(postId);
    try {
      const res = await fetch('/api/bids', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId,
          companyId,
          ...bidData,
          currency: 'TRY'
        })
      });
      const data = await res.json();
      if (res.ok) {
        showToast("Resmi teklifiniz kaydedildi ve firmaya iletildi!");
        setActiveBidId(null);
      } else {
        // Backend'den gelen özel hata mesajlarını göster (P2003 koruması)
        const errorMessage = data?.message || "Teklif gönderilemedi";
        showToast(errorMessage);
        
        // Eğer oturum hatasıysa login'e at
        if (res.status === 401 || (errorMessage && errorMessage.includes("oturum"))) {
          localStorage.removeItem('companyId');
          setTimeout(() => window.location.href = '/login', 2500);
        }
      }
    } catch (err) {
      showToast("Bağlantı hatası");
    } finally {
      setBiddingId(null);
    }
  };

  const SpecRow = ({ label, value }: any) => (
    <div className="flex items-center justify-between py-2 border-b border-slate-200/50">
       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
       <span className="text-[11px] font-black text-slate-900 uppercase">{value}</span>
    </div>
  );

  const FileCard = ({ title, size, icon }: any) => (
    <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all group shadow-sm">
       <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
             {icon}
          </div>
          <div>
             <p className="text-[9px] font-black text-slate-900 uppercase tracking-tight truncate max-w-[120px]">{title}</p>
             <p className="text-[8px] text-slate-400 font-bold">{size}</p>
          </div>
       </div>
       <button className="text-slate-200 group-hover:text-indigo-600 transition-colors p-1">
          <ArrowUpRight className="w-4 h-4" />
       </button>
    </div>
  );

  const PostCard = ({ id, company, title, content, mediaUrl, category, createdAt, type }: any) => {
    const isBidActive = activeBidId === id;
    const isDetailActive = activeDetailsId === id;
    const isSaved = savedPostIds.has(id);
    
    const [bidAmount, setBidAmount] = useState('');
    const [deliveryTime, setDeliveryTime] = useState('3-5 İş Günü');
    const [paymentTerms, setPaymentTerms] = useState('Peşin (Nakit)');
    const [unitType, setUnitType] = useState('Adet');
    const [bidNote, setBidNote] = useState('');

    const date = new Date(createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });

    return (
      <article className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden group transition-all hover:shadow-2xl">
         <div className="p-6 pb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <Link href={`/companies/${company?.id}`} className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden shadow-inner hover:border-indigo-300 transition-all active:scale-95 group/logo">
                  {company?.logoUrl ? (
                    <img src={company.logoUrl} alt="Logo" className="w-full h-full object-cover group-hover/logo:scale-110 transition-transform" />
                  ) : (
                    <Building2 className="w-6 h-6 text-slate-300 group-hover/logo:text-indigo-500 transition-colors" />
                  )}
               </Link>
               <div>
                  <Link href={`/companies/${company?.id}`} className="flex items-center gap-1.5 group/name">
                     <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase group-hover/name:text-indigo-600 transition-colors">{company?.name || 'İsimsiz Firma'}</h4>
                     {company?.status === 'VERIFIED' && <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />}
                  </Link>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{date} • {company?.sector || 'Sektörel'}</div>
               </div>
            </div>
         </div>

         <div className="px-8 pb-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase mb-2 line-clamp-2">{title}</h3>
            <p className="text-sm text-slate-600 font-medium leading-relaxed line-clamp-3">{content}</p>
         </div>

         <div className="relative w-full aspect-[16/9] bg-slate-100 overflow-hidden">
            <img 
               src={mediaUrl || `https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=2070&auto=format&fit=crop`} 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
               alt={title} 
            />
         </div>

         <div className="p-6 space-y-6">
            <div className="flex items-center gap-3">
               <button 
                  onClick={() => toggleBid(id)}
                  className={`flex-1 py-4 font-black text-[10px] uppercase tracking-widest transition-all rounded-2xl flex items-center justify-center gap-2 ${isBidActive ? 'bg-slate-900 text-white' : 'bg-indigo-600 text-white hover:bg-slate-900 shadow-xl shadow-indigo-600/10'}`}
               >
                  {isBidActive ? 'Kapat' : <><Zap className="w-4 h-4 fill-current" /> Teklif Ver</>}
               </button>
               <button 
                  onClick={() => toggleDetails(id)}
                  className={`px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all`}
               >
                  Detaylar
               </button>
                {company?.id && (
                  <Link 
                    href={`/messages?with=${company.id}`}
                    className="px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all"
                  >
                    Mesaj
                  </Link>
                )}
               <button 
                  onClick={() => toggleSave(id)}
                  className={`w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center transition-all ${isSaved ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
               >
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
               </button>
            </div>

            {isBidActive && (
               <div className="mx-6 mb-8 p-10 bg-slate-50 border border-slate-200 rounded-[3rem] animate-in slide-in-from-top-4 duration-500 shadow-inner">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                     {/* Specs Section */}
                     <div className="space-y-6">
                        <div className="flex items-center gap-3">
                           <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                           <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">İlave Teknik Detaylar</h4>
                        </div>
                        <div className="space-y-1">
                           <SpecRow label="Materyal" value="Aluminum 7075-T6" />
                           <SpecRow label="Tolerans" value="± 0.01mm" />
                           <SpecRow label="Miktar" value="500 Adet" />
                           <SpecRow label="Teslimat" value="Istanbul / TR" />
                        </div>
                     </div>

                     {/* Files Section */}
                     <div className="space-y-6">
                        <div className="flex items-center gap-3">
                           <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                           <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Dökümanlar ve Çizimler</h4>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                           <FileCard title="Teknik_Sartname.pdf" size="2.4 MB" icon={<FileText className="w-4 h-4" />} />
                           <FileCard title="3D_Model_V1.stp" size="14.8 MB" icon={<Package className="w-4 h-4" />} />
                        </div>
                     </div>
                  </div>

                  <div className="h-px bg-slate-200 mb-10"></div>

                  <div className="space-y-8">
                      <div className="flex items-center gap-3">
                         <Zap className="w-5 h-5 text-indigo-600" />
                         <h4 className="text-xl font-black text-slate-900 tracking-tighter">Resmi Teklifini Oluştur</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm focus-within:border-indigo-600 transition-all">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-2">BİRİM FİYAT (TRY)</label>
                            <div className="relative">
                               <input 
                                  type="number" 
                                  value={bidAmount} 
                                  onChange={(e) => setBidAmount(e.target.value)} 
                                  placeholder="0.00"
                                  className="w-full bg-transparent text-3xl font-black text-slate-900 outline-none placeholder:text-slate-100" 
                               />
                               <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-200 font-black text-2xl">₺</span>
                            </div>
                         </div>

                         <div className="grid grid-cols-1 gap-4">
                            <div className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm flex items-center justify-between">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">TESLİMAT</label>
                               <select value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} className="bg-transparent text-[11px] font-black text-slate-900 outline-none text-right">
                                  <option>3-5 İş Günü</option><option>7-14 İş Günü</option><option>30 Gün</option>
                               </select>
                            </div>
                            <div className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm flex items-center justify-between">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">ÖDEME</label>
                               <select value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className="bg-transparent text-[11px] font-black text-slate-900 outline-none text-right">
                                  <option>Peşin (Nakit)</option><option>30 Gün Vadeli</option><option>Akreeditif</option>
                               </select>
                            </div>
                         </div>
                      </div>

                      <div className="space-y-4">
                         <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-4">İlave Notlar (Opsiyonel)</label>
                         <textarea 
                           value={bidNote} 
                           onChange={(e) => setBidNote(e.target.value)} 
                           placeholder="Teslimat detayları, kalite standartları veya özel notlarınız..." 
                           className="w-full p-8 bg-white border border-slate-100 rounded-[2.5rem] text-sm font-bold text-slate-900 outline-none focus:border-indigo-600 transition-all resize-none min-h-[120px] shadow-sm" 
                         />
                      </div>

                      <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
                         <div className="flex items-center gap-6">
                            <div className="px-6 py-4 bg-slate-100/50 rounded-2xl border border-slate-200 flex flex-col">
                               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Toplam Tutar (500 Adet)</span>
                               <span className="text-xl font-black text-indigo-600 font-mono">{(parseFloat(bidAmount || '0') * 500).toLocaleString('tr-TR')} ₺</span>
                            </div>
                         </div>
                         <button 
                            onClick={() => submitBid(id, { amount: parseFloat(bidAmount || '0'), deliveryTime, paymentTerms, unit: unitType, note: bidNote })}
                            disabled={biddingId === id}
                            className="px-12 py-6 bg-slate-900 hover:bg-indigo-600 text-white font-black uppercase tracking-[0.2em] text-[11px] rounded-[1.8rem] shadow-2xl shadow-slate-900/20 transition-all flex items-center justify-center gap-4 disabled:opacity-50 active:scale-95"
                         >
                            {biddingId === id ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Zap className="w-4 h-4 fill-current" /> TEKLİFİ ŞİMDİ GÖNDER</>}
                         </button>
                      </div>

                      <div className="flex items-center justify-center gap-2 pt-4">
                         <ShieldCheck className="w-4 h-4 text-emerald-500" />
                         <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Teklifiniz uçtan uca şifrelenir ve sadece firma tarafından görülür.</p>
                      </div>
                  </div>
               </div>
            )}

            {isDetailActive && (
              <div className="mx-6 mb-8 p-10 bg-slate-50/80 border border-slate-200 rounded-[3rem] animate-in slide-in-from-top-4 duration-500 shadow-inner relative overflow-hidden group/dossier">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <FileDigit className="w-32 h-32 text-slate-900" />
                </div>
                
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-10 border-b border-slate-200 pb-6">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 shadow-sm">
                            <FileText className="w-6 h-6" />
                         </div>
                         <div>
                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">Teknik Dosya Arşivi</h4>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">DOSYA NO: #UTA-RFQ-{id.slice(0, 4)}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
                         <ShieldCheck className="w-4 h-4" />
                         <span className="text-[9px] font-black uppercase tracking-widest">Onaylı Veri</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                      <div className="space-y-8">
                         <div className="flex items-center gap-3">
                            <Cpu className="w-4 h-4 text-indigo-600" />
                            <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Spesifikasyon Matrisi</h5>
                         </div>
                         <div className="grid grid-cols-1 gap-2 bg-white/50 p-6 rounded-[2rem] border border-slate-100">
                            <SpecRow label="Ana Materyal" value="SAE 1040 / S235JR" />
                            <SpecRow label="Yüzey İşlem" value="Elektrostatik Toz Boya" />
                            <SpecRow label="Tolerans" value="ISO 2768-m" />
                            <SpecRow label="Sertifikasyon" value="ISO 9001 / CE" />
                            <SpecRow label="Kritik Ölçü" value="Bkz. Teknik Çizim Sayfa 4" />
                         </div>
                      </div>

                      <div className="space-y-8">
                         <div className="flex items-center gap-3">
                            <Target className="w-4 h-4 text-indigo-600" />
                            <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Lojistik & Operasyon</h5>
                         </div>
                         <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl border border-slate-100">
                               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                  <Clock className="w-4 h-4" />
                               </div>
                               <div>
                                  <p className="text-[9px] font-black text-slate-900 uppercase">Teslimat Prosedürü</p>
                                  <p className="text-[10px] text-slate-500 font-medium">Sipariş onayından sonra maksimum 15 takvim günü içinde sevkiyata hazır olmalıdır.</p>
                               </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl border border-slate-100">
                               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                  <Layers className="w-4 h-4" />
                               </div>
                               <div>
                                  <p className="text-[9px] font-black text-slate-900 uppercase">Paketleme Standardı</p>
                                  <p className="text-[10px] text-slate-500 font-medium">Euro Palet (80x120), streçli ve köşebent korumalı sevkiyat zorunludur.</p>
                                </div>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="mt-12 pt-8 border-t border-slate-200">
                      <div className="flex items-center gap-3 mb-6">
                         <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                         <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Ekli Dökümanlar</h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                         <FileCard title="Teknik_Sartname_V2.pdf" size="1.8 MB" icon={<FileText className="w-4 h-4" />} />
                         <FileCard title="CAD_Model_Assembly.zip" size="24.5 MB" icon={<Package className="w-4 h-4" />} />
                         <FileCard title="Kalite_Kontrol_Plani.pdf" size="0.9 MB" icon={<ShieldCheck className="w-4 h-4" />} />
                      </div>
                   </div>
                </div>
              </div>
            )}
         </div>
      </article>
    );
  };

  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'saved'>('all');
  const filteredPosts = Array.isArray(posts) ? posts.filter(post => {
    if (activeTab === 'saved') return savedPostIds.has(post.id);
    if (activeTab === 'new') {
      const oneDayAgo = new Date();
      oneDayAgo.setDate(oneDayAgo.getDate() - 1);
      return new Date(post.createdAt) > oneDayAgo;
    }
    return true;
  }) : [];

  return (
    <AppLayout>
      {toast && (
        <div className="fixed top-24 right-10 z-[100] animate-in slide-in-from-right-4 fade-in duration-300">
           <div className="bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-800">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div>
              <span className="text-xs font-bold">{toast}</span>
           </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-10 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center gap-8 border-b border-slate-200 mb-2">
             {['all', 'new', 'saved'].map(t => (
               <button key={t} onClick={() => setActiveTab(t as any)} className={`text-xs font-black uppercase tracking-widest pb-4 px-2 transition-all relative ${activeTab === t ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-900'}`}>
                 {t === 'all' ? 'Tüm' : t === 'new' ? 'Yeni' : 'Kaydedilenler'}
                 {activeTab === t && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></div>}
               </button>
             ))}
          </div>

          <div className="space-y-12">
             {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                </div>
             ) : (
                <>
                  {/* Matching Companies Section */}
                  {searchQuery && matchingCompanies.length > 0 && (
                    <section className="animate-in fade-in slide-in-from-top-4 duration-700">
                      <div className="flex items-center justify-between mb-6 px-2">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <UsersRound className="w-4 h-4 text-indigo-600" />
                          Eşleşen Şirketler ({matchingCompanies.length})
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {matchingCompanies.map((comp: any) => (
                          <Link 
                            key={comp.id} 
                            href={`/companies/${comp.id}`}
                            className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group flex items-center gap-4"
                          >
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden group-hover:border-indigo-200 transition-all">
                              {comp.logoUrl ? (
                                <img src={comp.logoUrl} className="w-full h-full object-cover" alt="Logo" />
                              ) : (
                                <Building2 className="w-6 h-6 text-slate-300" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-1.5">
                                  <h4 className="text-sm font-black text-slate-900 uppercase truncate tracking-tight">{comp.name}</h4>
                                  {comp.status === 'VERIFIED' && <ShieldCheck className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
                               </div>
                               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest truncate">{comp.sector || 'Genel Sektör'}</p>
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                          </Link>
                        ))}
                      </div>
                      <div className="h-px bg-slate-100 my-10"></div>
                    </section>
                  )}

                  {/* Posts Section */}
                  <div className="flex items-center justify-between mb-6 px-2">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
                      {searchQuery ? 'Eşleşen İlanlar' : 'Güncel İlan Akışı'}
                    </h3>
                  </div>

                  {filteredPosts.length > 0 ? (
                    filteredPosts.map(post => <PostCard key={post.id} {...post} />)
                  ) : (
                    <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100 shadow-xl">
                      <Package className="w-12 h-12 text-slate-100 mx-auto mb-4" />
                      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">İlan Bulunamadı</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 px-10">
                        {searchQuery ? `"${searchQuery}" aramasıyla eşleşen bir sonuç yok.` : 'Henüz aktif bir ilan girilmemiş.'}
                      </p>
                    </div>
                  )}
                </>
             )}
          </div>
        </div>

        <div className="space-y-10">
           <section className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Market Pulse</h3>
                 <p className="text-4xl font-black tracking-tighter">94.8%</p>
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Genel Piyasa Sağlığı</p>
              </div>
           </section>

           <section className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-xl relative overflow-hidden">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8">Trend Analizi</h3>
              
              {!membership?.membershipType || membership.membershipType === 'Standart' ? (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center p-8 text-center">
                   <Lock className="w-8 h-8 text-indigo-600 mb-4" />
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900 mb-2">Premium Gerekli</h4>
                   <p className="text-[9px] text-slate-400 font-bold uppercase leading-relaxed mb-6">Detaylı pazar trendlerini görmek için Pro pakete geçin.</p>
                   <Link href="/membership" className="px-6 py-3 bg-indigo-600 text-white text-[8px] font-black uppercase tracking-widest rounded-xl shadow-lg">YÜKSELT</Link>
                </div>
              ) : null}

              <div className="space-y-6">
                 <AnalysisItem label="Savunma & Uzay" value="+12%" up />
                 <AnalysisItem label="İnşaat" value="-2.4%" />
                 <AnalysisItem label="Enerji" value="+18.5%" up />
              </div>
           </section>

           <section className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[3rem] text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden">
              <Activity className="w-10 h-10 mb-4 opacity-50" />
              <h3 className="text-xl font-black mb-4 uppercase tracking-tighter leading-none">İhracat Odaklı Büyüme Analizi</h3>
              
              {!membership?.membershipType || membership.membershipType === 'Standart' ? (
                <div className="absolute inset-0 bg-indigo-900/80 backdrop-blur-md z-20 flex flex-col items-center justify-center p-8 text-center">
                   <Crown className="w-8 h-8 text-amber-400 mb-4" />
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-2">Özel Kurumsal İçerik</h4>
                   <Link href="/membership" className="px-6 py-3 bg-white text-indigo-600 text-[8px] font-black uppercase tracking-widest rounded-xl">PAKETLERİ GÖR</Link>
                </div>
              ) : (
                <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-widest">Detayı Gör</button>
              )}
           </section>
        </div>
      </div>
    </AppLayout>
  );
}

function AnalysisItem({ label, value, up }: any) {
  return (
    <div className="flex items-center justify-between group">
       <div>
          <h5 className="text-[11px] font-black text-slate-900 uppercase">{label}</h5>
          <span className={`text-[9px] font-black ${up ? 'text-emerald-500' : 'text-rose-500'}`}>{value} Trend</span>
       </div>
       <TrendingUp className={`w-5 h-5 ${up ? 'text-emerald-500' : 'text-rose-500 opacity-50'}`} />
    </div>
  );
}
