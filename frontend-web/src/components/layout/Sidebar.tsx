'use client';

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { 
  LayoutGrid, 
  Settings, 
  HelpCircle,
  PlusCircle,
  Shirt,
  HardHat,
  Monitor,
  Truck,
  Zap,
  UsersRound,
  LogOut,
  FileText,
  Building2
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('companyId');
    localStorage.removeItem('companyName');
    document.cookie = "companyId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push('/');
  };

  const [membership, setMembership] = useState<any>(null);
  const [companyName, setCompanyName] = useState<string | null>(null);
  const [companyId, setCompanyId] = useState<string | null>(null);

  React.useEffect(() => {
    async function fetchStatus() {
      const cId = localStorage.getItem('companyId');
      const cName = localStorage.getItem('companyName');
      setCompanyId(cId);
      setCompanyName(cName);

      if (cId) {
        try {
          const res = await fetch(`/api/membership/status/${cId}`);
          if (res.ok) {
            const data = await res.json();
            setMembership(data);
          }
        } catch (e) {
          console.error("Membership fetch failed", e);
        }
      }
    }
    fetchStatus();
  }, [pathname]); // Refresh on navigation

  return (
    <>
      <aside className="w-64 bg-[#f8fafc] border-r border-gray-100 flex flex-col fixed h-[calc(100vh-72px)] top-[72px] z-30 overflow-y-auto">
        <div className="p-6 pb-2">
          <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-1">Kategoriler</h3>
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-6">Sektörel Filtreleme</p>
          
          <nav className="space-y-1">
            <SidebarLink href="/feed" icon={<LayoutGrid />} label="Tüm Talepler" active={pathname === "/feed" && !currentCategory} />
            <SidebarLink href="/bids" icon={<FileText />} label="Tekliflerim" active={pathname === "/bids"} />
            <SidebarLink href="/network" icon={<UsersRound />} label="Ağım" active={pathname === "/network"} />
            <div className="py-2"></div>
            <SidebarLink href="/feed?category=textile" icon={<Shirt />} label="Tekstil" active={currentCategory === "textile"} />
            <SidebarLink href="/feed?category=construction" icon={<HardHat />} label="İnşaat" active={currentCategory === "construction"} />
            <SidebarLink href="/feed?category=technology" icon={<Monitor />} label="Teknoloji" active={currentCategory === "technology"} />
            <SidebarLink href="/feed?category=logistics" icon={<Truck />} label="Lojistik" active={currentCategory === "logistics"} />
            <SidebarLink href="/feed?category=energy" icon={<Zap />} label="Enerji" active={currentCategory === "energy"} />
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-6">
          <Link href="/posts/new" className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#0056cc] hover:bg-blue-800 text-white font-bold text-xs rounded-full shadow-lg shadow-blue-600/20 active:scale-95 transition-all">
            <PlusCircle className="w-4 h-4" /> Talep Oluştur
          </Link>
          
          <nav className="space-y-1 pb-4 border-b border-gray-100/50">
            <SidebarLink href="/membership" icon={<Zap />} label="Premium Üyelik" active={pathname === "/membership"} />
            <SidebarLink href="/support" icon={<HelpCircle />} label="Support" />
          </nav>

          {/* Misafir Profil Göstergesi */}
          {!companyId ? (
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 animate-in fade-in slide-in-from-bottom-2 duration-700">
               <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                  <span className="text-[9px] font-black text-amber-700 uppercase tracking-widest">Misafir Modu</span>
               </div>
               <p className="text-[10px] text-amber-600 font-bold leading-tight">Demo verilerini görüyorsunuz. Kendi teklifleriniz için lütfen kayıt olun.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3">
               <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Bağlı Firma</span>
                  </div>
                  {membership?.membershipType && (
                    <span className={`text-[8px] font-black uppercase tracking-[0.1em] px-2 py-0.5 rounded-full ${
                      membership.membershipType === 'Pro' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' :
                      membership.membershipType === 'Enterprise' ? 'bg-slate-900 text-white shadow-lg' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {membership.membershipType}
                    </span>
                  )}
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                     <Building2 className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="overflow-hidden">
                     <p className="text-[10px] font-black text-slate-900 uppercase truncate">
                        {companyName || 'İsimsiz Firma'}
                     </p>
                     <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Profil Onaylandı</p>
                  </div>
               </div>
            </div>
          )}

          <button 
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-black text-sm group text-gray-400 hover:bg-rose-50 hover:text-rose-600 w-full text-left"
          >
            <LogOut className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full shadow-2xl shadow-slate-900/10 border border-white/50 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center text-rose-500 mx-auto mb-8 shadow-inner">
                 <LogOut className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 text-center tracking-tighter uppercase mb-2">Emin Misiniz?</h3>
              <p className="text-xs text-slate-400 font-bold text-center uppercase tracking-widest leading-relaxed mb-10">
                 Oturumunuz sonlandırılacaktır. <br/>Devam etmek istiyor musunuz?
              </p>
              
              <div className="space-y-3">
                 <button 
                    onClick={handleLogout}
                    className="w-full py-5 bg-rose-600 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-rose-600/20 transition-all active:scale-95"
                 >
                    Evet, Çıkış Yap
                 </button>
                 <button 
                    onClick={() => setShowLogoutModal(false)}
                    className="w-full py-5 bg-white hover:bg-slate-50 text-slate-400 font-black text-xs uppercase tracking-widest rounded-2xl transition-all active:scale-95 border border-slate-100"
                 >
                    Vazgeç
                 </button>
              </div>
           </div>
        </div>
      )}
    </>
  );
}

function SidebarLink({ href, icon, label, active }: any) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-medium text-sm group ${
        active 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className={`shrink-0 ${active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'} transition-colors`}>
        {React.cloneElement(icon, { className: 'w-5 h-5' })}
      </span>
      {label}
    </Link>
  );
}
