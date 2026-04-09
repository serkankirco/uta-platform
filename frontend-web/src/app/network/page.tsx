'use client';

import { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { 
  Users, 
  UserPlus, 
  Eye, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Building2,
  Globe,
  Plus,
  Loader2,
  XCircle
} from "lucide-react";

export default function NetworkPage() {
  const [currentCompany, setCurrentCompany] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [pending, setPending] = useState<any[]>([]);
  const [myNetwork, setMyNetwork] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function initNetwork() {
      try {
        const compRes = await fetch('/api/companies');
        const compData = await compRes.json();
        
        // Handle both response formats
        const companies = Array.isArray(compData) ? compData : (compData.data || []);
        
        if (companies && companies.length > 0) {
          const me = companies[0];
          setCurrentCompany(me);
          await refreshData(me.id);
        }
      } catch (err) {
        console.error("Network init failed", err);
      } finally {
        setLoading(false);
      }
    }
    initNetwork();
  }, []);

  const refreshData = async (companyId: string) => {
    try {
      const [sugRes, penRes, netRes] = await Promise.all([
        fetch(`/api/connections/suggestions/${companyId}`),
        fetch(`/api/connections/pending/${companyId}`),
        fetch(`/api/connections/my-network/${companyId}`)
      ]);
      
      const sugData = await sugRes.json();
      const penData = await penRes.json();
      const netData = await netRes.json();

      setSuggestions(sugData || []);
      setPending(penData || []);
      setMyNetwork(netData || []);
    } catch (err) {
      console.error("Data refresh failed", err);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleConnect = async (receiverId: string) => {
    if (!currentCompany) return;
    try {
      const res = await fetch('/api/connections/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senderId: currentCompany.id, receiverId })
      });
      if (res.ok) {
        setSentRequests(prev => new Set(prev).add(receiverId));
        showToast("Bağlantı isteği gönderildi");
      }
    } catch (err) {
      showToast("İşlem başarısız oldu");
    }
  };

  const handleRespond = async (connectionId: string, status: 'ACCEPTED' | 'REJECTED') => {
    try {
      const res = await fetch(`/api/connections/respond/${connectionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        showToast(status === 'ACCEPTED' ? "Bağlantı kabul edildi" : "İstek reddedildi");
        refreshData(currentCompany.id);
      }
    } catch (err) {
      showToast("İşlem başarısız oldu");
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {toast && (
        <div className="fixed top-24 right-10 z-[100] animate-in slide-in-from-right-4 fade-in duration-300">
           <div className="bg-[#111827] text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700/50">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
              <span className="text-xs font-bold tracking-tight">{toast}</span>
           </div>
        </div>
      )}

      <div className="flex justify-center w-full max-w-[1400px] mx-auto px-6 py-8 gap-10">
        
        <div className="flex-1 max-w-[900px]">
          
          {/* Header Stats */}
          <div className="grid grid-cols-3 gap-6 mb-10">
             <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                   <Users className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-black text-gray-900">{myNetwork.length}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Bağlantılarım</p>
             </div>
             <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-4">
                   <UserPlus className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-black text-gray-900">{pending.length}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">BEKLEYEN İSTEKLER</p>
             </div>
             <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4">
                   <Eye className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-black text-gray-900">86</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">PROFİL GÖRÜNTÜLEME</p>
             </div>
          </div>

          {/* Pending Invitations Section */}
          {pending.length > 0 && (
            <div className="mb-10">
              <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-6">BEKLEYEN BAĞLANTI İSTEKLERİ ({pending.length})</h3>
              <div className="space-y-4">
                {pending.map(inv => (
                   <div key={inv.id} className="bg-white rounded-[2.5rem] p-8 border border-blue-100 shadow-sm bg-gradient-to-br from-white to-blue-50/30 flex items-center gap-6">
                      <div className="w-16 h-16 rounded-3xl bg-gray-900 text-white flex items-center justify-center font-black text-lg uppercase">{inv.sender?.name?.substring(0,2)}</div>
                      <div className="flex-1">
                         <div className="flex items-center gap-2">
                           <h4 className="font-extrabold text-gray-900">{inv.sender?.name}</h4>
                           <CheckCircle2 className="w-4 h-4 text-blue-600" />
                         </div>
                         <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">{inv.sender?.sector}</p>
                      </div>
                      <div className="flex gap-3">
                         <button onClick={() => handleRespond(inv.id, 'ACCEPTED')} className="px-6 py-3 bg-[#0056cc] text-white font-bold text-[10px] rounded-xl hover:bg-blue-800 transition-all uppercase tracking-widest">Onayla</button>
                         <button onClick={() => handleRespond(inv.id, 'REJECTED')} className="px-6 py-3 bg-white border border-gray-200 text-gray-500 font-bold text-[10px] rounded-xl hover:bg-gray-50 transition-all uppercase tracking-widest">Yoksay</button>
                      </div>
                   </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Companies Grid */}
          <div>
            <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-6">SİZİN İÇİN ÖNERİLEN FİRMALAR</h3>
            <div className="grid grid-cols-3 gap-6">
               {suggestions.map(company => (
                  <div key={company.id} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center">
                     <div className="w-20 h-20 rounded-[2rem] bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-xl mb-4 text-gray-700 uppercase">
                        {company.name?.substring(0,2)}
                     </div>
                     <h4 className="font-extrabold text-gray-900 text-sm">{company.name}</h4>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{company.sector || 'Genel Sektör'}</p>
                     <div className="w-full h-px bg-gray-50 my-5"></div>
                     <button 
                        onClick={() => handleConnect(company.id)}
                        disabled={sentRequests.has(company.id)}
                        className={`w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                          sentRequests.has(company.id) 
                          ? 'bg-gray-100 text-gray-400' 
                          : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                        }`}
                     >
                        {sentRequests.has(company.id) ? (
                          <span className="flex items-center justify-center gap-2"><Clock className="w-3 h-3"/> İstek Gönderildi</span>
                        ) : (
                          <span className="flex items-center justify-center gap-2"><Plus className="w-3 h-3"/> Bağlantı Kur</span>
                        )}
                     </button>
                  </div>
               ))}
               {suggestions.length === 0 && (
                 <div className="col-span-3 py-20 text-center bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
                    <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Şu an önerilecek yeni firma bulunamadı.</p>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="w-[320px] hidden xl:block shrink-0 space-y-10">
           <div className="bg-[#111827] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-blue-400">AĞDA SON GELİŞMELER</h3>
              <div className="space-y-8">
                 <div className="relative pl-6">
                    <div className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
                    <p className="text-xs font-medium opacity-90">Sistem ağınız için 12 yeni tedarikçi keşfetti.</p>
                    <p className="text-[9px] font-bold opacity-40 uppercase mt-1 tracking-widest">Az önce</p>
                 </div>
                 <div className="relative pl-6">
                    <div className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
                    <p className="text-xs font-medium opacity-90">Anadolu Cam profilini görüntüledi.</p>
                    <p className="text-[9px] font-bold opacity-40 uppercase mt-1 tracking-widest">5sa önce</p>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
              <h3 className="text-[10px] font-black text-gray-800 uppercase tracking-widest mb-6">AĞINIZIN GÜCÜ</h3>
              <div className="flex items-center gap-4 mb-4">
                 <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[78%] h-full bg-[#0056cc]"></div>
                 </div>
                 <span className="text-xs font-black text-blue-600">%78</span>
              </div>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
