'use client';

import { 
  Bell, 
  CheckCheck, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  AlertCircle,
  Clock,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

export default function NotificationCenter({ companyId }: { companyId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (companyId) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 60000); // 1 dakikada bir güncelle
      return () => clearInterval(interval);
    }
  }, [companyId]);

  async function fetchNotifications() {
    try {
      const res = await fetch(`/api/notifications?companyId=${companyId}`);
      const data = await res.json();
      const notificationArray = Array.isArray(data) ? data : [];
      setNotifications(notificationArray);
      setUnreadCount(notificationArray.filter((n: any) => !n.isRead).length);
    } catch (err) {
      console.error(err);
    }
  }

  async function markAsRead(id: string) {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'PATCH' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
       console.error(err);
    }
  }

  async function markAllAsRead() {
    try {
       await fetch(`/api/notifications/read-all`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyId })
       });
       setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
       setUnreadCount(0);
    } catch (err) {
       console.error(err);
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'ORDER': return <ShoppingBag className="w-4 h-4 text-emerald-500" />;
      case 'BID': return <Tag className="w-4 h-4 text-indigo-500" />;
      case 'SYSTEM': return <ShieldCheck className="w-4 h-4 text-amber-500" />;
      default: return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm group">
        <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[100]" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-4 w-96 bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-900/10 z-[101] overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Bildirimler</h3>
               <button onClick={markAllAsRead} className="flex items-center gap-1.5 text-[10px] font-black text-indigo-600 hover:text-indigo-700 transition-colors uppercase tracking-widest leading-none">
                  <CheckCheck className="w-3 h-3" /> Hepsini Oku
               </button>
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
               {notifications.length > 0 ? (
                 <div className="divide-y divide-slate-50">
                    {notifications.map((n) => (
                       <div key={n.id} 
                            onClick={() => !n.isRead && markAsRead(n.id)}
                            className={`p-5 flex items-start gap-4 hover:bg-slate-50 transition-all cursor-pointer relative group ${!n.isRead ? 'bg-indigo-50/10' : ''}`}>
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                             {getIcon(n.type)}
                          </div>
                          <div className="space-y-1">
                             <p className={`text-xs font-bold leading-relaxed ${!n.isRead ? 'text-slate-900' : 'text-slate-500'}`}>
                                {n.message}
                             </p>
                             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                                <Clock className="w-3 h-3" /> {new Date(n.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                             </div>
                          </div>
                          {!n.isRead && <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-indigo-500 rounded-full" />}
                       </div>
                    ))}
                 </div>
               ) : (
                 <div className="p-16 text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-200">
                       <Bell className="w-8 h-8" />
                    </div>
                    <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Henüz bildirim yok kanka</p>
                 </div>
               )}
            </div>

            <div className="p-5 border-t border-slate-50 text-center">
               <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">Tüm Geçmişi Gör</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
