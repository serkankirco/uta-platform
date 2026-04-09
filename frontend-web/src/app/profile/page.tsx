'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShieldCheck,
  CheckCircle2,
  MoreHorizontal,
  Package,
  Star,
  MapPin,
  Globe,
  Users,
  Building2,
  ChevronRight,
  Loader2,
  Clock,
  Zap
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('About Us');
  const [company, setCompany] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [stats, setStats] = useState({ requests: 0, orders: 0, success: "98%" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileData() {
      try {
        const compRes = await fetch('/api/companies');
        const compData = await compRes.json();
        
        // Handle response
        const companies = Array.isArray(compData) ? compData : (compData.data || []);
        
        let targetCompany = null;
        if (companies && companies.length > 0) {
          targetCompany = companies[0];
          setCompany(targetCompany);
        } else {
          setCompany({
            name: "Global Logistics Corp",
            sector: "International Logistics",
            status: "VERIFIED",
            rating: 4.9
          });
        }

        const currentCompanyId = targetCompany?.id || "";

        const postsRes = await fetch('/api/posts');
        const postsData = await postsRes.json();
        const postsList = Array.isArray(postsData) ? postsData : (postsData.data || []);
        
        if (Array.isArray(postsList)) {
          const companyPosts = postsList.filter((p: any) => p.companyId === currentCompanyId);
          setPosts(companyPosts);
          setStats(prev => ({ ...prev, requests: companyPosts.length }));
        }

        const ordersRes = await fetch('/api/orders');
        const ordersData = await ordersRes.json();
        const ordersList = Array.isArray(ordersData) ? ordersData : (ordersData.data || []);
        
        if (Array.isArray(ordersList)) {
          const companyOrders = ordersList.filter((o: any) => o.buyerId === currentCompanyId || o.sellerId === currentCompanyId);
          setStats(prev => ({ ...prev, orders: companyOrders.length }));
        }

      } catch (err) {
        console.error("Failed to load profile data", err);
      } finally {
        setLoading(false);
      }
    }
    loadProfileData();
  }, []);


  return (
    <AppLayout>
      {loading || !company ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 min-h-[50vh]">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Veriler Yükleniyor...</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {/* Header Image & Info */}
          <section className="relative">
            <div className="w-full h-80 relative overflow-hidden bg-gray-200">
               <Image 
                src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200" 
                alt="Cover" 
                fill 
                className="object-cover opacity-90"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent"></div>
            </div>

            <div className="px-10 -mt-16 relative z-10">
              <div className="bg-white/70 backdrop-blur-3xl border border-white/40 rounded-[3rem] p-10 shadow-2xl flex flex-col md:flex-row items-end justify-between gap-8">
                <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] bg-[#1a4a44] border-4 border-white shadow-xl flex items-center justify-center shrink-0 -mt-20 overflow-hidden group">
                     {company.logoUrl ? (
                        <Image src={company.logoUrl} alt="Logo" fill className="object-cover" />
                     ) : (
                        <div className="p-8 text-emerald-400 group-hover:scale-110 transition-transform duration-500">
                           <Building2 className="w-full h-full" strokeWidth={1.5} />
                        </div>
                     )}
                  </div>
                  
                  <div className="space-y-1 flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row items-center gap-3">
                      <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">{company.name}</h1>
                      {company.status === 'VERIFIED' && (
                        <div className="px-3 py-1 bg-blue-50 text-[#0056cc] border border-blue-100 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5">
                           <CheckCircle2 className="w-3 h-3 fill-blue-600/10" strokeWidth={3} /> Verified Supplier
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-[11px] font-bold text-gray-500 mt-2">
                       <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 opacity-40" /> {company.city || company.location || 'Rotterdam, Netherlands'}</span>
                       <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 opacity-40" /> {company.website || 'gl-corp.com'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <a href="/profile/edit" className="flex-1 md:px-10 py-4 bg-indigo-600 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-full transition-all shadow-xl shadow-indigo-600/20 active:scale-95 text-center cursor-pointer relative z-40">
                       Profili Düzenle
                    </a>
                    <button className="p-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors">
                       <MoreHorizontal className="w-5 h-5" />
                    </button>
                </div>
              </div>
            </div>
          </section>

          {/* Statistics Grid */}
          <div className="px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
             <StatCard label="Orders Completed" value={stats.orders} />
             <StatCard label="Active Requests" value={stats.requests} />
             <StatCard label="Company Rating" value={company.rating || 4.9} icon={<Star className="w-4 h-4 fill-orange-400 text-orange-400" />} />
          </div>

          <div className="px-10 mt-12 pb-20 flex flex-col lg:flex-row gap-10">
            <div className="flex-1 space-y-10">
               <div className="flex items-center gap-10 border-b border-gray-100 overflow-x-auto no-scrollbar">
                  {['About Us', 'Active Requests', 'History', 'Certificates'].map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      {tab}
                      {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>}
                    </button>
                  ))}
               </div>

               <div className="space-y-6">
                  {activeTab === 'About Us' ? (
                     <div className="space-y-6 animate-in fade-in duration-500">
                        <h3 className="text-lg font-black text-gray-900 tracking-tight">Company Overview</h3>
                        <p className="text-gray-500 font-bold text-sm leading-relaxed max-w-2xl">
                           {company.description || `${company.name}, ${company.sector || 'Savunma ve Lojistik'} alanında lider çözümler sunan, yüksek standartlarda tedarik zinciri yönetimi sağlayan kurumsal bir kuruluştur.`}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <InfoCard label="Sektör" value={company.sector || 'Savunma ve Lojistik'} />
                           <InfoCard label="Kayıt Tarihi" value={new Date(company.createdAt).toLocaleDateString('tr-TR')} />
                        </div>
                     </div>
                  ) : activeTab === 'Active Requests' ? (
                     <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                        <h3 className="text-lg font-black text-gray-900 tracking-tight mb-2">My Active Requests</h3>
                        {posts.length === 0 ? (
                           <div className="p-16 bg-white border border-dashed border-gray-200 rounded-[2.5rem] text-center">
                              <Package className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                              <p className="text-gray-400 font-bold">No active requests found.</p>
                           </div>
                        ) : (
                           posts.map(post => (
                              <article key={post.id} className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-blue-600/5 transition-all group">
                                 <div className="flex flex-col sm:flex-row justify-between gap-6 mb-8">
                                    <div>
                                       <div className={`inline-flex px-3 py-1.5 ${post.type === 'BUY_REQUEST' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'} text-[9px] font-black uppercase tracking-widest rounded-lg mb-4 border border-blue-100`}>
                                          {post.type === 'BUY_REQUEST' ? 'BUY REQUEST' : 'SELL REQUEST'}
                                       </div>
                                       <h4 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors uppercase">{post.title}</h4>
                                    </div>
                                    <div className="text-right">
                                       <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Status</p>
                                       <p className="text-2xl font-black text-blue-600 tracking-tighter">Active</p>
                                    </div>
                                 </div>

                                 <div className="grid grid-cols-2 gap-8 py-6 border-t border-gray-50 mb-8 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                                    <div className="space-y-1">
                                       <p className="opacity-60">Category</p>
                                       <p className="text-gray-900">{post.category || 'Genel'}</p>
                                    </div>
                                    <div className="space-y-1">
                                       <p className="opacity-60">Budget Range</p>
                                       <p className="text-gray-900">{post.budgetRange || 'Contact for Price'}</p>
                                    </div>
                                 </div>

                                 <div className="flex items-center justify-between pt-2">
                                    <div className="flex items-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                                       <Clock className="w-4 h-4 opacity-40" /> {new Date(post.createdAt).toLocaleDateString('tr-TR')}
                                    </div>
                                    <Link href={`/posts`} className="text-xs font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest transition-colors font-sans px-6 py-3 bg-blue-50 rounded-full">
                                       Manage Request
                                    </Link>
                                 </div>
                              </article>
                           ))
                        )}
                     </div>
                  ) : (
                     <div className="p-20 text-center text-gray-300 font-bold">Coming Soon...</div>
                  )}
               </div>
            </div>

            {/* Right Sidebar */}
            <aside className="w-full lg:w-[320px] space-y-8">
               <div className="bg-[#f1f5f9]/50 border border-gray-100 rounded-[3rem] p-8 space-y-8">
                  <div className="space-y-4">
                     <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest opacity-80">Connect with us</h3>
                     <p className="text-xs font-bold text-gray-500 leading-relaxed">
                        {company.name}, global çapta güvenilir iş ağları kurarak büyümenize ve tedarik vizyonunuza katkı sağlar.
                     </p>
                     <div className="space-y-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-3">
                           <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl"><Zap className="w-4 h-4" /></div>
                           <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">Verified Network Partner</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest opacity-80">Top Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                       {[company.sector, 'International Trade', 'Security First', 'Smart Supply'].filter(Boolean).map(tag => (
                          <span key={tag} className="px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-black text-gray-500 uppercase tracking-tighter hover:border-blue-200 hover:text-blue-600 transition-all cursor-default">
                             {tag}
                          </span>
                       ))}
                    </div>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-gray-100">
                    <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest opacity-80">Connected Network</h3>
                    <div className="space-y-4">
                       <Link href="/profile" className="flex items-center justify-between group">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center font-black text-[10px] text-emerald-400">GH</div>
                             <div>
                                <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-tighter leading-none group-hover:text-blue-600 transition-colors">Gedik Holding</h4>
                                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Sister Company</p>
                             </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />
                       </Link>
                    </div>
                  </div>
               </div>
            </aside>
          </div>
        </div>
      )}
    </AppLayout>
  );
}



function StatCard({ label, value, icon }: any) {
  return (
    <div className="bg-white border border-gray-100 rounded-[3rem] p-8 space-y-1 text-center shadow-sm hover:shadow-xl hover:shadow-gray-900/5 transition-all">
       <div className="flex items-center justify-center gap-2">
          <p className="text-[2.5rem] font-black text-gray-900 tracking-tighter leading-none">{value}</p>
          {icon}
       </div>
       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
    </div>
  );
}

function InfoCard({ label, value }: any) {
  return (
    <div className="p-4 bg-white border border-gray-100 rounded-2xl">
       <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
       <p className="text-xs font-bold text-gray-800">{value}</p>
    </div>
  );
}

function UserPlaceholder({ className }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <Users className="w-full h-full" />
    </div>
  );
}
