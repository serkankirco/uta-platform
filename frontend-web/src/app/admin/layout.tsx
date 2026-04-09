'use client';

import { LayoutDashboard, Building2, ListChecks, Users, Settings, ShieldAlert, Database, Search, Bell, LifeBuoy, LogOut, ShoppingBag, Banknote, CreditCard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NotificationCenter from "@/components/NotificationCenter";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col fixed h-full z-30 shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-black text-lg tracking-tighter">UTA CONTROL</span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Root Admin</span>
            </div>
          </div>

          <nav className="space-y-1">
            <NavItem href="/admin" active={pathname === '/admin'} label="Kontrol Paneli" icon={<LayoutDashboard className="w-5 h-5" />} />
            <NavItem href="/admin/trades" active={pathname === '/admin/trades'} label="Ticaret Takip" icon={<ShoppingBag className="w-5 h-5" />} />
            <NavItem href="/admin/finance" active={pathname === '/admin/finance'} label="Finans & Hakediş" icon={<Banknote className="w-5 h-5" />} />
            <NavItem href="/admin/membership" active={pathname === '/admin/membership'} label="Üyelik Paketleri" icon={<CreditCard className="w-5 h-5" />} />
            <NavItem href="/admin/companies" active={pathname === '/admin/companies'} label="Firma Onayları" icon={<Building2 className="w-5 h-5" />} badge="8" />
            <NavItem href="/admin/settings" active={pathname === '/admin/settings'} label="Kategori & Tanım" icon={<ListChecks className="w-5 h-5" />} />
            <NavItem href="/admin/users" active={pathname === '/admin/users'} label="Sistem Yöneticileri" icon={<Users className="w-5 h-5" />} />
            <NavItem href="/admin/settings#system" active={false} label="Sistem Ayarları" icon={<Settings className="w-5 h-5" />} />
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-800 flex flex-col gap-4">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700">SA</div>
              <div className="flex flex-col">
                 <span className="text-sm font-bold">Admin Panel</span>
                 <span className="text-[10px] text-emerald-500 font-black">ONLINE</span>
              </div>
           </div>
           <Link href="/login" className="flex items-center gap-3 text-slate-500 hover:text-red-400 transition-colors text-xs font-bold uppercase tracking-widest mt-2">
              <LogOut className="w-4 h-4" /> Güvenli Çıkış
           </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-10 flex items-center justify-between sticky top-0 z-20">
          <div className="relative">
              <Search className="w-5 h-5 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Global Sistem Araması..." className="bg-slate-50 border border-slate-100 rounded-full py-2.5 pl-10 pr-6 text-sm w-96 focus:outline-none focus:border-indigo-300 transition-all font-medium" />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> DB: 001-Primary
            </div>
            <NotificationCenter companyId="ADMIN_SYSTEM" />
          </div>
        </header>

        <main className="p-10 flex-1 max-w-[1400px] w-full">{children}</main>
      </div>
    </div>
  );
}

function NavItem({ href, active, label, icon, badge }: any) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all group relative ${active ? 'bg-indigo-600 text-white font-bold shadow-xl shadow-indigo-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
      <span className={`transition-transform ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</span>
      <span className="text-sm tracking-tight">{label}</span>
      {badge && (
        <span className={`ml-auto w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${active ? 'bg-white text-indigo-600' : 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'}`}>
          {badge}
        </span>
      )}
      {active && <div className="absolute right-[-1px] top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white rounded-l-full"></div>}
    </Link>
  )
}
