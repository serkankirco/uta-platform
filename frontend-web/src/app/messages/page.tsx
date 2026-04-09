'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';
import { 
  Send, 
  Search, 
  MoreVertical, 
  ArrowLeft, 
  Building2, 
  ShieldCheck, 
  Zap, 
  Loader2,
  Package,
  Clock,
  User,
  MessageSquare
} from 'lucide-react';

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const withCompanyId = searchParams.get('with');

  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConversation, setActiveConversation] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [companyId, setCompanyId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = localStorage.getItem('companyId');
    setCompanyId(id);
    if (!id) {
       window.location.href = '/login';
       return;
    }
    initPage(id);
  }, []);

  const initPage = async (id: string) => {
    // Basic safety against "null" or "undefined" strings
    if (id === 'null' || id === 'undefined') {
      window.location.href = '/login';
      return;
    }

    const convs = await fetchConversations(id);
    
    if (withCompanyId && withCompanyId !== id && withCompanyId !== 'undefined' && withCompanyId !== 'null') {
      const existing = convs.find((c: any) => c.otherCompany?.id === withCompanyId);
      if (existing) {
        setActiveConversation(existing);
      } else {
        try {
          const res = await fetch(`/api/companies/${withCompanyId}`);
          if (!res.ok) throw new Error("Firma bulunamadı");
          const otherComp = await res.json();
          
          if (otherComp && (otherComp.id || otherComp.data?.id)) {
            setActiveConversation({
              id: 'new',
              otherCompany: otherComp.data || otherComp,
              messages: []
            });
          }
        } catch (err) {
          console.error("Firma bilgisi alınamadı:", err);
        }
      }
    }
  };

  useEffect(() => {
    if (activeConversation && companyId && activeConversation.id !== 'new') {
      fetchMessages(activeConversation.id, companyId);
      const interval = setInterval(() => {
        fetchMessages(activeConversation.id, companyId);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activeConversation, companyId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  const fetchConversations = async (id: string) => {
    try {
      const res = await fetch(`/api/messages/conversations?companyId=${id}`);
      const data = await res.json();
      
      if (!res.ok || !Array.isArray(data)) {
        console.error("Konuşmalar yüklenemedi:", data);
        setConversations([]);
        return [];
      }
      
      setConversations(data);
      return data;
    } catch (err) {
      console.error("Mesajlaşma listesi hatası:", err);
      setConversations([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (convId: string, id: string) => {
    try {
      const res = await fetch(`/api/messages/conversations/${convId}?companyId=${id}`);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const receiverId = activeConversation?.otherCompany?.id;
    
    if (!companyId || companyId === 'undefined' || !receiverId || receiverId === 'undefined') {
      console.error("Geçersiz gönderici veya alıcı ID'si", { companyId, receiverId });
      return;
    }

    try {
      const res = await fetch(`/api/messages/send?senderId=${companyId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          receiverId: receiverId,
          content: newMessage
        })
      });
      
      if (res.ok) {
        const data = await res.json();
        setNewMessage('');
        
        // If it was a new conversation, we now have a real ID
        if (activeConversation.id === 'new') {
           const newActive = { ...activeConversation, id: data.conversationId };
           setActiveConversation(newActive);
           fetchMessages(data.conversationId, companyId);
        } else {
           fetchMessages(activeConversation.id, companyId);
        }
        fetchConversations(companyId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex h-[calc(100vh-80px)] items-center justify-center">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto h-[calc(100vh-120px)] mt-6 px-4">
        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl h-full flex overflow-hidden">
          
          {/* Sidebar */}
          <div className={`w-full md:w-96 border-r border-slate-100 flex flex-col ${activeConversation ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-8 border-b border-slate-50">
               <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Mesajlaşma</h2>
               <div className="mt-6 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Firma veya mesaj ara..." 
                    className="w-full pl-12 pr-6 py-4 bg-slate-50 rounded-2xl text-xs font-bold text-slate-900 outline-none focus:ring-2 ring-indigo-600/10 border-none"
                  />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {conversations.length > 0 ? conversations.map((conv) => (
                <button 
                  key={conv.id}
                  onClick={() => setActiveConversation(conv)}
                  className={`w-full p-4 rounded-3xl flex items-center gap-4 transition-all ${activeConversation?.id === conv.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'hover:bg-slate-50 text-slate-900'}`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center overflow-hidden shrink-0 ${activeConversation?.id === conv.id ? 'border-transparent' : ''}`}>
                    {conv.otherCompany.logoUrl ? (
                      <img src={conv.otherCompany.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Building2 className={`w-6 h-6 ${activeConversation?.id === conv.id ? 'text-indigo-600' : 'text-slate-300'}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between gap-2">
                       <h4 className={`text-xs font-black uppercase truncate tracking-tight ${activeConversation?.id === conv.id ? 'text-white' : 'text-slate-900'}`}>{conv.otherCompany.name}</h4>
                       <span className={`text-[8px] font-bold uppercase opacity-60 ${activeConversation?.id === conv.id ? 'text-white' : 'text-slate-400'}`}>
                         {new Date(conv.updatedAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                       </span>
                    </div>
                    <p className={`text-[10px] font-bold truncate mt-0.5 ${activeConversation?.id === conv.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                       {conv.lastMessage?.content || 'Yeni bir konuşma'}
                    </p>
                  </div>
                </button>
              )) : (
                <div className="flex flex-col items-center justify-center py-20 text-center px-6">
                   <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 mb-4">
                      <Zap className="w-8 h-8" />
                   </div>
                   <h5 className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-relaxed">Sektördeki firmalarla doğrudan iletişime geçin.</h5>
                </div>
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className={`flex-1 flex flex-col bg-slate-50/30 ${!activeConversation ? 'hidden md:flex' : 'flex'}`}>
            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="bg-white p-6 border-b border-slate-100 flex items-center justify-between shadow-sm relative z-10">
                   <div className="flex items-center gap-4">
                      <button onClick={() => setActiveConversation(null)} className="md:hidden p-2 text-slate-400">
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden">
                        {activeConversation.otherCompany.logoUrl ? (
                          <img src={activeConversation.otherCompany.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                      <div>
                         <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{activeConversation.otherCompany.name}</h3>
                            <ShieldCheck className="w-4 h-4 text-indigo-500" />
                         </div>
                         <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{activeConversation.otherCompany.sector || 'Tedarikçi'}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-2">
                      <button className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-slate-400 transition-all">
                        <Package className="w-4 h-4" />
                      </button>
                      <button className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-slate-400 transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                   </div>
                </div>

                {/* Messages Area */}
                <div 
                   ref={scrollRef}
                   className="flex-1 overflow-y-auto p-10 space-y-8 scroll-smooth"
                >
                   {messages.map((msg, i) => {
                     const isSelf = msg.senderId === companyId;
                     return (
                       <div key={msg.id} className={`flex ${isSelf ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                          <div className={`max-w-[80%] lg:max-w-md ${isSelf ? 'order-1' : 'order-2'}`}>
                             <div className={`p-6 rounded-[2rem] text-sm font-bold shadow-sm ${isSelf ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white text-slate-900 rounded-tl-none border border-slate-100'}`}>
                                {msg.content}
                             </div>
                             <div className={`flex items-center gap-2 mt-2 px-2 italic text-[9px] text-slate-400 uppercase tracking-widest ${isSelf ? 'flex-row-reverse' : 'flex-row'}`}>
                                {new Date(msg.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                             </div>
                          </div>
                       </div>
                     );
                   })}
                </div>

                {/* Input Area */}
                <div className="p-8 bg-white border-t border-slate-100 rounded-b-[3rem]">
                   <form onSubmit={handleSendMessage} className="relative group">
                      <input 
                        type="text" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Mesajınızı buraya yazın..."
                        className="w-full pl-8 pr-24 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm font-black text-slate-900 outline-none focus:border-indigo-600 focus:bg-white transition-all shadow-inner"
                      />
                      <button 
                        type="submit"
                        className="absolute right-4 top-1/2 -translate-y-1/2 px-6 py-3.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-2xl transition-all flex items-center gap-2 shadow-xl shadow-indigo-600/20 group-hover:scale-105 active:scale-95 disabled:opacity-50"
                        disabled={!newMessage.trim()}
                      >
                        <Zap className="w-4 h-4 fill-current" />
                        <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">GÖNDER</span>
                      </button>
                   </form>
                   <div className="mt-4 flex items-center justify-center gap-4">
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight flex items-center gap-1.5">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        Uçtan uca şifreli güvenli B2B kanalı
                      </p>
                   </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-20 text-center">
                 <div className="w-32 h-32 rounded-[3.5rem] bg-white border border-slate-100 shadow-2xl flex items-center justify-center mb-8 animate-pulse">
                    <Zap className="w-12 h-12 text-indigo-600 shadow-indigo-500" />
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase mb-4">Negosiasyon Başlatın</h3>
                 <p className="text-xs text-slate-400 font-bold uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
                   Tedarik akışını hızlandırmak için diğer firmalarla doğrudan ve güvenli bir şekilde görüşün.
                 </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
