'use client';

import { 
  Building2, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  Star, 
  CheckCircle2, 
  Package, 
  History, 
  Award, 
  Users, 
  Truck, 
  Activity, 
  ArrowUpRight, 
  MessageSquare,
  Share2,
  MoreHorizontal,
  Mail,
  Phone,
  FileText,
  AlertCircle
} from "lucide-react";
import { useState, useEffect, use } from "react";
import Link from "next/link";

export default function CompanyProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');
  const [isFollowing, setIsFollowing] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [docs, setDocs] = useState<any[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);

  useEffect(() => {
    fetchCompany();
    if (typeof window !== 'undefined') {
      const myId = localStorage.getItem('companyId');
      if (myId && myId !== id) {
        checkFollowStatus(myId);
      }
    }
    fetchDocs();
  }, [id]);

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab, id]);

  async function fetchCompany() {
    try {
      const res = await fetch(`/api/companies/${id}`);
      const data = await res.json();
      setCompany(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function checkFollowStatus(myId: string) {
    try {
      const res = await fetch(`/api/companies/${id}/is-following?followerId=${myId}`);
      const data = await res.json();
      setIsFollowing(data);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchHistory() {
    setHistoryLoading(true);
    try {
      const res = await fetch(`/api/companies/${id}/history`);
      const data = await res.json();
      setHistory(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setHistoryLoading(false);
    }
  }

  async function fetchDocs() {
    setDocsLoading(true);
    try {
      const res = await fetch(`/api/documents/company/${id}`);
      const data = await res.json();
      setDocs(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); }
    finally { setDocsLoading(false); }
  }

  async function handleFollow() {
    const myId = localStorage.getItem('companyId');
    if (!myId) return alert('Takip etmek için giriş yapmalısın!');
    
    try {
      const method = isFollowing ? 'DELETE' : 'POST';
      const url = isFollowing 
        ? `/api/companies/${id}/follow?followerId=${myId}`
        : `/api/companies/${id}/follow`;
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: isFollowing ? undefined : JSON.stringify({ followerId: myId })
      });
      if (res.ok) {
        setIsFollowing(!isFollowing);
      }
    } catch (e) {
      console.error(e);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p suppressHydrationWarning className="text-slate-400 font-black uppercase tracking-widest text-xs">Profil Yükleniyor...</p>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-10 text-center">
        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-2xl">
           <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
           <h3 className="text-2xl font-black text-slate-900 mb-2">Firma Bulunamadı kanka!</h3>
           <p className="text-slate-400 font-bold mb-8">Aradığın firma platform kayıtlarında bulunmuyor.</p>
           <Link href="/" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest">Ana Sayfaya Dön</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Header Section */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
           <div className="flex items-center gap-8">
              <div className="w-28 h-28 bg-white border-4 border-slate-50 rounded-[2.5rem] shadow-2xl flex items-center justify-center p-6 relative group overflow-hidden">
                 <Building2 className="w-12 h-12 text-slate-300 group-hover:scale-110 transition-transform" />
                 {company.logoUrl && <img src={company.logoUrl} className="absolute inset-0 w-full h-full object-cover" />}
              </div>
              <div className="space-y-2">
                 <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter">{company.name}</h1>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                       <ShieldCheck className="w-3.5 h-3.5" /> Doğrulanmış Üye
                    </div>
                 </div>
                 <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-400">
                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                       <MapPin className="w-4 h-4 text-indigo-500" />
                       <span className="text-slate-600">İstanbul, Türkiye</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Globe className="w-4 h-4 text-slate-300" />
                       <span className="hover:text-indigo-600 transition-colors cursor-pointer">www.{company.name?.toLowerCase().replace(/\s/g, '')}.com</span>
                    </div>
                    <div className="flex items-center gap-2 py-2">
                       <div className="flex items-center gap-0.5 text-amber-500">
                          <Star className="w-4 h-4 fill-amber-500" />
                          <Star className="w-4 h-4 fill-amber-500" />
                          <Star className="w-4 h-4 fill-amber-500" />
                          <Star className="w-4 h-4 fill-amber-500" />
                          <Star className="w-4 h-4 text-slate-200" />
                       </div>
                       <span className="font-black text-slate-900 text-base">{company.rating || '4.0'}</span>
                       <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">(28 İnceleme)</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="flex items-center gap-4">
              <button 
               onClick={handleFollow}
               className={`flex items-center gap-3 px-10 py-5 ${isFollowing ? 'bg-white border-2 border-indigo-600 text-indigo-600' : 'bg-indigo-600 text-white'} rounded-[2rem] font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all shadow-2xl shadow-indigo-600/20`}>
                 {isFollowing ? 'Takibi Bırak' : 'Takip Et'}
              </button>
              <button className="p-5 bg-white border border-slate-200 text-slate-400 rounded-[1.5rem] hover:text-indigo-600 transition-all shadow-sm">
                 <MoreHorizontal className="w-5 h-5" />
              </button>
           </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex gap-10">
              <TabButton active={activeTab === 'about'} onClick={() => setActiveTab('about')} label="Genel Bakış" />
              <TabButton active={activeTab === 'requests'} onClick={() => setActiveTab('requests')} label="Aktif Talepler" count={company?.posts?.length || "0"} />
              <TabButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} label="Ticaret Geçmişi" count={history.length > 0 ? history.length : undefined} />
              <TabButton active={activeTab === 'docs'} onClick={() => setActiveTab('docs')} label="Belge & Sertifika" />
           </div>
        </div>
      </div>

      {/* Main Grid Scope */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
         
         {/* Left Container: Stats & Dashboard */}
         <div className="lg:col-span-2 space-y-12">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <MetricCard icon={<CheckCircle2 />} label="Teslimat Başarısı" value="%98" color="emerald" />
               <MetricCard icon={<Package />} label="Tamamlanan İş" value="1.2k+" color="indigo" />
               <MetricCard icon={<Activity />} label="Yanıt Hızı" value="2 saat" color="blue" />
            </div>

            {/* Active Content Body */}
            {activeTab === 'about' && (
               <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
                  <section className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-900/5">
                     <h3 className="text-2xl font-black text-slate-900 mb-6 font-geist tracking-tighter">Firma Hakkında</h3>
                     <p className="text-slate-500 leading-[1.8] font-bold text-base">
                        {company.name} kanka, sektörde global tedarik zinciri yönetiminde derin bir tecrübeye sahip öncü bir kuruluştur. 
                        Özellikle lojistik, hammadde tedariği ve kalite standartları konusunda UTA platformunun en güvenilir üyelerindendir. 
                        Uçtan uca şeffaflık vizyonu ile hareket eden firma, havacılık, medikal ve sürdürülebilir enerji sektörlerine 
                        yıllardır yüksek hassasiyetli çözümler sunmaktadır.
                     </p>
                     <div className="grid grid-cols-2 gap-8 mt-12">
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                           <Award className="w-8 h-8 text-indigo-500" />
                           <div>
                              <p className="font-black text-slate-900 uppercase text-[10px] tracking-widest">ISO 9001:2015</p>
                              <p className="text-[10px] text-slate-400 font-bold">Kalite Belgesi Aktif</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                           <Users className="w-8 h-8 text-indigo-500" />
                           <div>
                              <p className="font-black text-slate-900 uppercase text-[10px] tracking-widest">12k+ Çalışan</p>
                              <p className="text-[10px] text-slate-400 font-bold">Global Operasyon Gücü</p>
                           </div>
                        </div>
                     </div>
                  </section>
               </div>
            )}

            {activeTab === 'requests' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
                  {company?.posts?.length > 0 ? (
                    company.posts.map((post: any) => (
                      <RequestCard 
                        key={post.id}
                        title={post.title} 
                        category={post.category || 'Genel'} 
                        quantity={post.content.slice(0, 50) + "..."} 
                        urgent={false}
                      />
                    ))
                  ) : (
                    <div className="bg-white p-20 rounded-[3rem] border border-dashed border-slate-200 text-center">
                       <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Aktif talep bulunmuyor kanka.</p>
                    </div>
                  )}
               </div>
            )}

            {activeTab === 'history' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
                  {historyLoading ? (
                    <div className="flex justify-center p-20"><Activity className="w-10 h-10 animate-spin text-indigo-500" /></div>
                  ) : history.length > 0 ? (
                    history.map((order: any) => (
                      <div key={order.id} className="bg-white p-8 rounded-[3rem] border border-slate-200 flex items-center justify-between group hover:border-indigo-200 transition-all">
                         <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-500">
                               <Package className="w-8 h-8" />
                            </div>
                            <div>
                               <h4 className="text-lg font-black text-slate-900 tracking-tight">{order.post?.title}</h4>
                               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                  {order.sellerId === id ? 'SATIŞ' : 'ALIM'} • {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                               </p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-xl font-black text-indigo-600">{order.amount.toLocaleString('tr-TR')} {order.currency}</p>
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">TAMAMLANDI</span>
                         </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-white p-20 rounded-[3rem] border border-dashed border-slate-200 text-center">
                       <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Ticaret geçmişi henüz boş kanka.</p>
                    </div>
                  )}
               </div>
            )}

            {activeTab === 'docs' && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
                  {docsLoading ? (
                    <div className="col-span-2 flex justify-center p-20"><Activity className="w-10 h-10 animate-spin text-indigo-500" /></div>
                  ) : docs.length > 0 ? (
                    docs.map((doc: any) => (
                      <DocCard 
                        key={doc.id} 
                        icon={doc.type === 'TAX_ID' ? <ShieldCheck /> : doc.type === 'CERTIFICATE' ? <Award /> : <FileText />} 
                        title={doc.title}
                        type={doc.type}
                        status={doc.status}
                        fileUrl={doc.fileUrl}
                      />
                    ))
                  ) : (
                    <div className="col-span-2 bg-white p-20 rounded-[3rem] border border-dashed border-slate-200 text-center">
                       <p className="text-slate-400 font-black uppercase text-xs tracking-widest">Henüz doğrulanmış belge bulunmuyor kanka.</p>
                    </div>
                  )}
               </div>
            )}
         </div>

         {/* Right Sidebar: Contact & Network */}
         <div className="space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5">
               <h4 className="text-xl font-black text-slate-900 mb-8 tracking-tight">İletişim & Network</h4>
               
               <div className="space-y-4">
                  <ContactAction icon={<Mail />} label="Teklif İste" color="bg-indigo-600" />
                  <ContactAction icon={<MessageSquare />} label="Mesaj Gönder" color="bg-slate-900" />
               </div>

               <div className="mt-10 pt-10 border-t border-slate-100 space-y-6">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Öne Çıkan Uzmanlıklar</h5>
                  <div className="flex flex-wrap gap-2">
                     <Tag label="Global Lojistik" />
                     <Tag label="Hammade" />
                     <Tag label="ISO-9001" />
                     <Tag label="Just-In-Time" />
                     <Tag label="Gümrükleme" />
                  </div>
               </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
               <h4 className="text-xl font-black mb-6 relative z-10">Bağlantılı Network</h4>
               <div className="space-y-4 relative z-10">
                  <NetworkItem name="Maersk Digital" role="Lojistik Partneri" />
                  <NetworkItem name="Atlas Procurement" role="Onaylı Tedarikçi" />
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
            </div>
         </div>

      </div>
    </div>
  );
}

function TabButton({ active, label, count, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`py-8 text-sm font-black uppercase tracking-widest relative transition-all ${active ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
       <div className="flex items-center gap-2">
          {label}
          {count && <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">{count}</span>}
       </div>
       {active && <div className="absolute bottom-0 left-0 right-0 h-1bg-indigo-600 rounded-t-full shadow-lg shadow-indigo-600/50"></div>}
    </button>
  )
}

function MetricCard({ icon, label, value, color }: any) {
  const colors: any = {
    emerald: "bg-emerald-50 text-emerald-600",
    indigo: "bg-indigo-50 text-indigo-600",
    blue: "bg-blue-50 text-blue-600"
  };

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-900/5 group hover:-translate-y-1 transition-all">
       <div className={`w-12 h-12 ${colors[color]} rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform`}>{icon}</div>
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
       <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{value}</h4>
    </div>
  )
}

function RequestCard({ title, category, quantity, urgent }: any) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 hover:border-indigo-200 transition-all shadow-lg shadow-slate-900/5 group">
       <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
             <div className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${urgent ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                {urgent ? 'Acil Öncelik' : 'Normal'}
             </div>
             <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Süresi Doluyor: 04:12:35</span>
          </div>
          <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-all translate-x-0 group-hover:translate-x-1 group-hover:-translate-y-1" />
       </div>
       <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tighter group-hover:text-indigo-600 transition-colors">{title}</h4>
       <div className="flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-slate-400">
          <div className="space-y-1">
             <span className="block opacity-50">Miktar</span>
             <span className="text-slate-900">{quantity}</span>
          </div>
          <div className="space-y-1">
             <span className="block opacity-50">Kategori</span>
             <span className="text-slate-900">{category}</span>
          </div>
       </div>
    </div>
  )
}

function ContactAction({ icon, label, color }: any) {
  return (
    <button className={`w-full flex items-center justify-center gap-3 py-5 rounded-[1.8rem] text-white font-black text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl ${color} shadow-slate-900/10`}>
       {icon} {label}
    </button>
  )
}

function Tag({ label }: any) {
  return (
    <span className="px-5 py-2.5 bg-slate-50 border border-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-600 transition-all cursor-default shadow-sm">{label}</span>
  )
}

function NetworkItem({ name, role }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white/50"><Building2 className="w-5 h-5" /></div>
          <div>
             <p className="text-sm font-black tracking-tight">{name}</p>
             <p className="text-[10px] font-bold text-white/30 uppercase">{role}</p>
          </div>
       </div>
       <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white transition-all" />
    </div>
  )
}

function DocCard({ icon, title, type, status, fileUrl }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-center justify-between group hover:border-indigo-200 transition-all shadow-sm">
       <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-all">{icon}</div>
          <div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{type}</p>
             <h4 className="text-sm font-black text-slate-900 tracking-tight leading-none">{title}</h4>
             <div className="flex items-center gap-2 mt-2">
                <div className={`w-1.5 h-1.5 rounded-full ${status === 'VERIFIED' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">
                   {status === 'VERIFIED' ? 'Doğrulandı' : 'Beklemede'}
                </span>
             </div>
          </div>
       </div>
       <a href={fileUrl} target="_blank" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:bg-slate-900 hover:text-white transition-all">
          <ArrowUpRight className="w-4 h-4" />
       </a>
    </div>
  )
}
