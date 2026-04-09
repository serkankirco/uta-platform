'use client';

import { Building2, Search, Filter, ShieldCheck, ShieldAlert, XCircle, CheckCircle2, FileText, ChevronRight, MoreHorizontal, Download, Eye, ExternalLink, Mail, Phone, Calendar, ArrowUpRight, Loader2, X, MapPin, Globe, CreditCard, Hash, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminCompaniesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);

  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetchCompanies();
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await fetch('/api/companies/stats');
      const data = await res.json();
      setStats(data);
    } catch (err) { console.error(err); }
  }

  async function fetchCompanies() {
    try {
      const res = await fetch('/api/companies');
      const data = await res.json();
      setCompanies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(id: string, newStatus: string) {
    if (!confirm('Bu firmanın durumunu değiştirmek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch(`/api/companies/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setCompanies(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const filteredCompanies = Array.isArray(companies) ? companies.filter(c => {
    const matchesSearch = (c.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (c.taxNumber && c.taxNumber.includes(searchTerm)));
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'pending') return matchesSearch && c.status === 'PENDING_APPROVAL';
    if (filter === 'active') return matchesSearch && c.status === 'APPROVED';
    if (filter === 'rejected') return matchesSearch && c.status === 'REJECTED';
    return matchesSearch;
  }) : [];

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 fade-in duration-700">
       
       <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Firma Onay Yönetimi</h2>
             <div className="flex gap-4 mt-2">
                <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm border border-slate-100">Başvuru Havuzu: {companies.length} Kayıt</p>
                <div className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-1.5 rounded-2xl shadow-lg shadow-indigo-600/20 text-xs font-black uppercase tracking-widest">
                   <CreditCard className="w-4 h-4" /> Ücretli Üye: {stats?.proMembers || 0}
                </div>
             </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
                <Search className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Firma Adı, Vergi No..." 
                  className="bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-6 text-sm w-80 focus:outline-none focus:border-indigo-300 shadow-sm transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 hover:shadow-md transition-all">
                <Filter className="w-6 h-6" />
             </button>
          </div>
       </div>

       {/* Quick Status Tabs */}
       <div className="flex gap-4">
          <StatusTab label="Tümü" count={companies.length} active={filter === 'all'} onClick={() => setFilter('all')} />
          <StatusTab label="Onay Bekleyenler" count={companies.filter(c => c.status === 'PENDING_APPROVAL').length} color="text-red-600 bg-red-50 border-red-100" active={filter === 'pending'} onClick={() => setFilter('pending')} />
          <StatusTab label="Aktif Üyeler" count={companies.filter(c => c.status === 'APPROVED').length} color="text-emerald-600 bg-emerald-50 border-emerald-100" active={filter === 'active'} onClick={() => setFilter('active')} />
          <StatusTab label="Reddedilenler" count={companies.filter(c => c.status === 'REJECTED').length} color="text-slate-600 bg-slate-50 border-slate-100" active={filter === 'rejected'} onClick={() => setFilter('rejected')} />
       </div>

       {/* Companies Table */}
       <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden">
          {loading ? (
             <div className="p-20 flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Veriler Yükleniyor...</p>
             </div>
          ) : (
            <>
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100">
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Firma Profili</th>
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Vergi / Finans</th>
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Üyelik Durumu</th>
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Başvuru Tarihi</th>
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Durum</th>
                       <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">İşlemler</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {filteredCompanies.map((company) => (
                      <CompanyRow 
                        key={company.id}
                        company={company}
                        onUpdateStatus={handleStatusUpdate}
                        onView={() => setSelectedCompany(company)}
                      />
                    ))}
                    {filteredCompanies.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-10 text-center text-slate-400 font-medium italic">Kayıt bulunamadı.</td>
                      </tr>
                    )}
                 </tbody>
              </table>
            </>
          )}
          <div className="p-8 bg-slate-50/30 flex justify-between items-center">
             <p className="text-xs font-bold text-slate-400">Toplam {filteredCompanies.length} sonuç listeleniyor</p>
          </div>
       </div>

       {/* Company Detail Modal */}
       {selectedCompany && (
         <CompanyDetailModal 
            company={selectedCompany} 
            onClose={() => setSelectedCompany(null)} 
            onUpdateStatus={handleStatusUpdate}
         />
       )}

    </div>
  );
}

function CompanyDetailModal({ company, onClose, onUpdateStatus }: any) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-20 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
       <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row animate-in slide-in-from-bottom-10 duration-500 max-h-[90vh]">
          
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-8 right-8 w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all z-10 border border-slate-100 shadow-sm">
             <X className="w-6 h-6" />
          </button>

          {/* Left Panel: Profile */}
          <div className="w-full md:w-[40%] bg-slate-50 p-12 flex flex-col items-center text-center border-r border-slate-100 overflow-y-auto">
             <div className="w-32 h-32 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 flex items-center justify-center overflow-hidden mb-8 group shrink-0">
                {company.logoUrl ? (
                   <img src={company.logoUrl} alt="Logo" className="w-full h-full object-contain p-4 transition-transform group-hover:scale-110" />
                ) : (
                   <Building2 className="w-12 h-12 text-slate-200" />
                )}
             </div>
             <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight mb-2">{company.name}</h3>
             <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100 mb-8">{company.sector || 'Sektör Belirtilmedi'}</span>

             <div className="w-full space-y-4">
                <DetailInfo label="E-Posta" value={company.email} icon={<Mail className="w-4 h-4" />} />
                <DetailInfo label="Vergi No" value={company.taxNumber} icon={<Hash className="w-4 h-4" />} />
                <DetailInfo label="Üyelik Tipi" value={company.membershipType || 'Standart'} icon={<CreditCard className="w-4 h-4" />} />
                <DetailInfo label="Bitiş Tarihi" value={company.membershipExpiresAt ? new Date(company.membershipExpiresAt).toLocaleDateString('tr-TR') : '-'} icon={<Clock className="w-4 h-4" />} />
                <DetailInfo label="Kayıt Tarihi" value={new Date(company.createdAt).toLocaleDateString('tr-TR')} icon={<Calendar className="w-4 h-4" />} />
             </div>

             <div className="mt-auto pt-12 shrink-0">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Mevcut Durum</p>
                <div className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest border ${company.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : company.status === 'REJECTED' ? 'bg-slate-50 text-slate-400 border-slate-200' : 'bg-red-50 text-red-600 border-red-100 animate-pulse'}`}>
                   {company.status === 'APPROVED' ? 'Doğrulandı' : company.status === 'REJECTED' ? 'Reddedildi' : 'Onay Bekliyor'}
                </div>
             </div>
          </div>

          {/* Right Panel: Docs & Actions */}
          <div className="flex-1 p-12 overflow-y-auto bg-white">
             <h4 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-500" /> Kurumsal Evraklar & Doğrulama
             </h4>

             <div className="grid grid-cols-1 gap-4 mb-12">
                <DocumentCard label="Vergi Levhası (Güncel)" />
                <DocumentCard label="İmza Sirküleri" />
                <DocumentCard label="Faaliyet Belgesi" />
             </div>

             <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                   <ShieldAlert className="w-6 h-6 text-indigo-500 shrink-0" />
                   <div>
                      <p className="text-sm font-extrabold text-slate-700 mb-1">Doğrulama Notu</p>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">Firmanın yukarıdaki belgeleri platform güvenliği için elzemdir. Onaylama işlemi öncesi belgelerin tutarlılığını kontrol ettiğinizden emin olun.</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <button 
                     disabled={company.status === 'REJECTED'}
                     onClick={() => { onUpdateStatus(company.id, 'REJECTED'); onClose(); }}
                     className="py-4 rounded-2xl border-2 border-slate-100 text-slate-400 font-black text-xs uppercase tracking-widest hover:border-red-500 hover:text-red-500 transition-all flex items-center justify-center gap-2 disabled:opacity-30"
                   >
                      <XCircle className="w-5 h-5" /> Başvuruyu Reddet
                   </button>
                   <button 
                     disabled={company.status === 'APPROVED'}
                     onClick={() => { onUpdateStatus(company.id, 'APPROVED'); onClose(); }}
                     className="py-4 bg-indigo-600 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 disabled:opacity-30 shadow-inner"
                   >
                      <CheckCircle2 className="w-5 h-5" /> Şirketi Doğrula
                   </button>
                </div>
             </div>
          </div>

       </div>
    </div>
  )
}

function DetailInfo({ label, value, icon }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-2xl">
       <div className="flex items-center gap-3 text-slate-400">{icon} <span className="text-[10px] font-black uppercase tracking-widest">{label}</span></div>
       <span className="text-xs font-bold text-slate-900 truncate max-w-[120px]" title={value}>{value || '-'}</span>
    </div>
  )
}

function DocumentCard({ label }: any) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
        setDownloading(false);
        alert(`${label} başarıyla indirildi. (Sistem Entegrasyonunda S3 bağlantısı gerektirir)`);
    }, 1500);
  }

  return (
    <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group hover:border-indigo-300 transition-all cursor-pointer" onClick={handleDownload}>
       <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-50 text-slate-300 rounded-xl flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
             <FileText className="w-5 h-5" />
          </div>
          <div>
             <p className="text-xs font-black text-slate-700 tracking-tight">{label}</p>
             <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">PDF / 2.4 MB</p>
          </div>
       </div>
       <button className="w-8 h-8 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-sm">
          {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
       </button>
    </div>
  )
}

function StatusTab({ label, count, color, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`px-6 py-4 rounded-[1.5rem] border transition-all flex items-center gap-3 ${active ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20 font-black' : (color || 'bg-white text-slate-400 border-slate-200') + ' hover:shadow-md font-bold'}`}
    >
       <span className="text-sm tracking-tight">{label}</span>
       <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>{count}</span>
    </button>
  )
}

function CompanyRow({ company, onUpdateStatus, onView }: any) {
  const { id, name, email, taxNumber, createdAt, status } = company;
  const date = new Date(createdAt).toLocaleDateString('tr-TR');

  return (
    <tr className="hover:bg-slate-50/50 transition-all group">
       <td className="px-8 py-8">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-indigo-50 text-indigo-400 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                <Building2 className="w-6 h-6" />
             </div>
             <div className="flex flex-col">
                <span className="text-base font-black text-slate-900 tracking-tight">{name}</span>
                <span className="text-xs text-slate-400 font-bold">{email}</span>
             </div>
          </div>
       </td>
       <td className="px-8 py-8">
          <div className="flex flex-col">
             <span className="text-sm font-black text-slate-700 tracking-tighter">{taxNumber || 'Belirtilmedi'}</span>
             <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Vergi No</span>
          </div>
       </td>
       <td className="px-8 py-8">
          {company.membershipType ? (
            <div className="flex flex-col">
               <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100 w-fit mb-1">{company.membershipType} Üye</span>
               <span className="text-[10px] text-slate-400 font-bold">Bitiş: {new Date(company.membershipExpiresAt).toLocaleDateString('tr-TR')}</span>
            </div>
          ) : (
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest border border-slate-100 px-3 py-1 rounded-lg">Standart</span>
          )}
       </td>
       <td className="px-8 py-8">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100/50 px-3 py-1.5 rounded-lg border border-slate-100 w-fit">
             <Calendar className="w-3.5 h-3.5" /> {date}
          </div>
       </td>
       <td className="px-8 py-8">
          {status === 'PENDING_APPROVAL' && (
            <div className="flex items-center gap-2 text-red-600 font-black text-[10px] uppercase tracking-widest bg-red-50 px-3 py-1.5 rounded-full border border-red-100 w-fit">
               <ShieldAlert className="w-3.5 h-3.5" /> Onay Bekliyor
            </div>
          )}
          {status === 'APPROVED' && (
            <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 w-fit">
               <ShieldCheck className="w-3.5 h-3.5" /> Doğrulandı
            </div>
          )}
          {status === 'REJECTED' && (
            <div className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 w-fit">
               <XCircle className="w-3.5 h-3.5" /> Reddedildi
            </div>
          )}
       </td>
       <td className="px-8 py-8 text-right">
          <div className="flex items-center justify-end gap-2">
             {status === 'PENDING_APPROVAL' && (
               <>
                  <button onClick={() => onUpdateStatus(id, 'APPROVED')} className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center shadow-sm border border-emerald-100" title="Onayla">
                     <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button onClick={() => onUpdateStatus(id, 'REJECTED')} className="w-10 h-10 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all flex items-center justify-center shadow-sm border border-red-100" title="Reddet">
                     <XCircle className="w-5 h-5" />
                  </button>
               </>
             )}
             <button onClick={onView} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center shadow-sm border border-slate-100">
                <Eye className="w-5 h-5" />
             </button>
          </div>
       </td>
    </tr>
  )
}
