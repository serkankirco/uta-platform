'use client';

import React, { useState, useEffect } from 'react';
import { Bell, Check, Trash2, Clock, CheckCircle2, Zap, UsersRound, FileText } from 'lucide-react';

interface Notification {
  id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationDropdown() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const fetchNotifications = async () => {
    const companyId = localStorage.getItem('companyId');
    if (!companyId) return;

    try {
      const res = await fetch(`/api/notifications?companyId=${companyId}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data || []);
      }
    } catch (err) {
      console.error('Failed to fetch notifications', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // 30 saniyede bir poll yap
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const markAllAsRead = async () => {
    const companyId = localStorage.getItem('companyId');
    if (!companyId) return;

    try {
      await fetch(`/api/notifications/read-all`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId })
      });
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all as read', err);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error('Failed to mark as read', err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'BID_RECEIVED': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'BID_ACCEPTED': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'BID_COUNTERED': return <Zap className="w-4 h-4 text-amber-500" />;
      case 'CONNECTION_REQUESTED': return <UsersRound className="w-4 h-4 text-indigo-500" />;
      case 'CONNECTION_ACCEPTED': return <CheckCircle2 className="w-4 h-4 text-indigo-500" />;
      default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffInMins = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffInMins < 1) return 'Az önce';
    if (diffInMins < 60) return `${diffInMins}dk önce`;
    const diffInHours = Math.floor(diffInMins / 60);
    if (diffInHours < 24) return `${diffInHours}sa önce`;
    return date.toLocaleDateString('tr-TR');
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-500 hover:text-gray-900 transition-colors p-2 relative group"
      >
        <Bell className={`w-5 h-5 transition-transform ${isOpen ? 'scale-110' : 'group-hover:rotate-12'}`} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full border-2 border-white flex items-center justify-center animate-bounce">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-4 w-96 bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-900/10 border border-white/50 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 origin-top-right">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter">Bildirimler</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  className="flex items-center gap-1.5 text-[9px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700 transition-colors"
                >
                  <Check className="w-3 h-3" /> Tümünü Oku
                </button>
              )}
            </div>

            <div className="max-h-[450px] overflow-y-auto custom-scrollbar">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <div 
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={`p-5 border-b border-slate-50 flex gap-4 cursor-pointer transition-all hover:bg-indigo-50/30 ${!notification.isRead ? 'bg-indigo-50/10' : ''}`}
                  >
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${!notification.isRead ? 'bg-white border border-indigo-100' : 'bg-slate-50 border border-slate-100'}`}>
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className={`text-xs leading-relaxed ${!notification.isRead ? 'text-slate-900 font-bold' : 'text-slate-500 font-medium'}`}>
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        {formatTime(notification.createdAt)}
                      </div>
                    </div>
                    {!notification.isRead && (
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1 shadow-[0_0_8px_#6366f1]"></div>
                    )}
                  </div>
                ))
              ) : (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center text-slate-200 mx-auto mb-4">
                    <Bell className="w-8 h-8" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Henüz bildirim yok</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50/50 text-center border-t border-slate-100">
              <button className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">
                Tüm Bildirimleri Gör
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
