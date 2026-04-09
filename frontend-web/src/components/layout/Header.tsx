'use client';

import React, { useState } from 'react';
import { Mail, Search, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import NotificationDropdown from "../notifications/NotificationDropdown";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter(); // router importu eklenecek
  const [searchTerm, setSearchTerm] = useState('');
  const [companyName, setCompanyName] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  React.useEffect(() => {
    setCompanyName(localStorage.getItem('companyName') || 'Firma Girişi');
    setIsLoggedIn(!!localStorage.getItem('companyId'));
  }, []);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      router.push(`/feed?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <header className="h-[72px] bg-white border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-50">
      {/* Brand */}
      <div className="w-64 shrink-0 font-extrabold text-[#0056cc] text-lg tracking-tight">
        National Procurement Network
      </div>
      
      {/* Center Nav */}
      <nav className="flex-1 flex justify-center items-center gap-8">
        <Link href="/feed" className={`text-sm font-semibold transition-colors ${pathname === '/feed' ? 'text-[#0056cc]' : 'text-gray-500 hover:text-gray-900'}`}>Tedarik Akışı</Link>
        <Link href="/network" className={`text-sm font-semibold transition-colors ${pathname === '/network' ? 'text-[#0056cc]' : 'text-gray-500 hover:text-gray-900'}`}>Ağım</Link>
        <Link href="/bids" className={`text-sm font-semibold transition-colors ${pathname === '/bids' ? 'text-[#0056cc]' : 'text-gray-500 hover:text-gray-900'}`}>Tekliflerim</Link>
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="İhtiyaç veya firma ara..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-gray-100 border-none rounded-full py-2 pl-9 pr-4 text-xs font-semibold w-64 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all text-gray-800 placeholder:text-gray-400" 
          />
        </div>
        
        <NotificationDropdown />
        <Link href="/messages" className="text-gray-500 hover:text-indigo-600 transition-colors p-2">
           <Mail className="w-5 h-5" />
        </Link>
        
        <Link href="/profile" className="ml-2 flex items-center gap-3 bg-white border border-slate-100 rounded-2xl py-2 px-4 shadow-sm hover:border-indigo-200 transition-all group">
           <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <User className="w-4 h-4" />
           </div>
           <div className="hidden lg:block">
              <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest leading-none mb-1">Hesap</p>
              <p className="text-[10px] font-black uppercase text-slate-800 tracking-tight leading-none truncate max-w-[120px]">
                {companyName || '...'}
              </p>
           </div>
        </Link>
        {isLoggedIn && (
          <button 
            onClick={() => {
              localStorage.removeItem('companyId');
              localStorage.removeItem('companyName');
              window.location.href = '/';
            }}
            className="p-2 text-gray-400 hover:text-rose-600 transition-colors ml-2"
            title="Çıkış Yap"
          >
             <LogOut className="w-5 h-5 transition-transform hover:scale-110" />
          </button>
        )}
      </div>
    </header>
  );
}
