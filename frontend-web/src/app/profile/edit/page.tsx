'use client';

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Globe, 
  FileText, 
  Camera, 
  Loader2, 
  ArrowLeft, 
  Save,
  CheckCircle2,
  Trash2,
  AlertCircle,
  ShieldCheck,
  Plus,
  Files,
  ArrowRight,
  ExternalLink,
  ShieldAlert
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

export default function EditProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'documents'>('general');
  const [documents, setDocuments] = useState<any[]>([]);
  const [addingDoc, setAddingDoc] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    sector: "",
    logoUrl: "",
    description: "",
    address: "",
    website: ""
  });

  const [docFormData, setDocFormData] = useState({
    title: "",
    type: "CERTIFICATE",
    fileUrl: ""
  });

  useEffect(() => {
    const loadDocuments = async (compId: string) => {
      try {
        const res = await fetch(`/api/documents/company/${compId}`);
        const data = await res.json();
        setDocuments(data);
      } catch (e) { console.error("Docs load failed", e); }
    };

    async function loadCompany() {
      try {
        const res = await fetch('/api/companies');
        const data = await res.json();
        const companies = Array.isArray(data) ? data : (data.data || []);
        
        if (companies && companies.length > 0) {
          const comp = companies[0]; // Demo: First company
          setCompany(comp);
          setFormData({
            name: comp.name || "",
            sector: comp.sector || "",
            logoUrl: comp.logoUrl || "",
            description: comp.description || "",
            address: comp.address || "",
            website: comp.website || ""
          });
          loadDocuments(comp.id);
        }
      } catch (err) {
        console.error("Failed to load company", err);
      } finally {
        setLoading(false);
      }
    }
    loadCompany();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const body = new FormData();
    body.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setFormData(prev => ({ ...prev, logoUrl: data.url }));
        showToast("Logo başarıyla yüklendi!");
      } else {
        showToast(data.message || "Yükleme hatası");
      }
    } catch (err) {
      showToast("Sunucu bağlantı hatası");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company?.id) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/companies/${company.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        showToast("Profil başarıyla güncellendi!");
        setTimeout(() => router.push('/profile'), 1500);
      } else {
        showToast("Güncelleme başarısız oldu");
      }
    } catch (err) {
      showToast("Bağlantı hatası");
    } finally {
      setSaving(false);
    }
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company?.id || !docFormData.title || !docFormData.fileUrl) return;

    setAddingDoc(true);
    try {
      const res = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...docFormData, companyId: company.id })
      });
      if (res.ok) {
        const newDoc = await res.json();
        setDocuments([newDoc, ...documents]);
        setDocFormData({ title: "", type: "CERTIFICATE", fileUrl: "" });
        showToast("Belge başarıyla eklendi!");
      }
    } catch (e) { showToast("Belge eklenemedi"); }
    finally { setAddingDoc(false); }
  };

  const handleDeleteDocument = async (docId: string) => {
    if (!confirm("Bu belgeyi silmek istediğinize emin misiniz?")) return;
    try {
      const res = await fetch(`/api/documents/${docId}/${company.id}`, { method: 'DELETE' });
      if (res.ok) {
        setDocuments(documents.filter(d => d.id !== docId));
        showToast("Belge silindi");
      }
    } catch (e) { showToast("Silme hatası"); }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-40 gap-4">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Veriler Hazırlanıyor...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {toast && (
        <div className="fixed top-24 right-10 z-[100] animate-in slide-in-from-right-4 fade-in duration-300">
           <div className="bg-[#111827] text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700/50">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div>
              <span className="text-xs font-bold tracking-tight">{toast}</span>
           </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-10 py-12">
        {/* Header Area */}
        <div className="flex items-center justify-between mb-12">
           <div className="flex items-center gap-6">
              <Link href="/profile" className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-all shadow-sm">
                 <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                 <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Profilini Düzenle</h1>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Kurumsal kimliğini ve detayları güncelle</p>
              </div>
           </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-8 border-b border-slate-200 mb-10">
           <button 
             onClick={() => setActiveTab('general')}
             className={`text-xs font-black uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'general' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-900'}`}
           >
              Genel Bilgiler
              {activeTab === 'general' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></div>}
           </button>
           <button 
             onClick={() => setActiveTab('documents')}
             className={`text-xs font-black uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'documents' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-900'}`}
           >
              Belgeler ve Sertifikalar
              {activeTab === 'documents' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></div>}
           </button>
        </div>

        {activeTab === 'general' ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
             
             {/* Left Column: Visuals */}
             <div className="lg:col-span-1 space-y-8">
                <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 text-center relative overflow-hidden group">
                   <div className="relative z-10">
                      <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-8">Kurumsal Logo</h3>
                      
                      <div className="relative mx-auto w-40 h-40 rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-8 group/logo">
                         {formData.logoUrl ? (
                            <img 
                              src={formData.logoUrl} 
                              className="w-full h-full object-cover transition-transform group-hover/logo:scale-110" 
                              alt="Preview" 
                            />
                         ) : (
                            <Building2 className="w-12 h-12 text-slate-200" />
                         )}
                         
                         {uploading && (
                            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                               <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                            </div>
                         )}
                      </div>

                      <input 
                         type="file" 
                         ref={fileInputRef} 
                         onChange={handleFileUpload} 
                         className="hidden" 
                         accept="image/*"
                      />
                      
                      <button 
                         type="button"
                         onClick={() => fileInputRef.current?.click()}
                         disabled={uploading}
                         className="w-full py-4 bg-indigo-600 hover:bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
                      >
                         <Camera className="w-4 h-4" />
                         Yeni Logo Yükle
                      </button>
                      <p className="text-[9px] text-slate-400 font-bold uppercase mt-4">Max 2MB, JPG veya PNG</p>
                   </div>
                   <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
                </div>

                {/* Status Card (Read Only) */}
                <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl">
                   <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Hesap Durumu</h3>
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                   </div>
                   <p className="text-xl font-black uppercase tracking-tighter mb-2">{company?.status === 'VERIFIED' ? 'Onaylı Kurum' : 'Onay Bekliyor'}</p>
                   <div className="py-4 border-t border-slate-800 mt-6 space-y-2">
                      <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                         <AlertCircle className="w-3 h-3" />
                         Vergi No Düzenlenemez
                      </div>
                      <p className="text-[8px] text-slate-500 font-bold leading-relaxed">
                         Güvenlik nedeniyle vergi dairesi ve numara bilgileri sadece UTA yönetimi tarafından güncellenebilir.
                      </p>
                   </div>
                </div>
             </div>

             {/* Right Column: Fields */}
             <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 space-y-10">
                   
                   {/* Section 1: Basic Info */}
                   <div className="space-y-6">
                      <div className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                         <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Temel Bilgiler</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <InputField 
                            label="Şirket Adı" 
                            name="name" 
                            value={formData.name} 
                            onChange={handleInputChange} 
                            placeholder="Örn: UTA Savunma Teknolojileri" 
                         />
                         <InputField 
                            label="Sektör" 
                            name="sector" 
                            value={formData.sector} 
                            onChange={handleInputChange} 
                            placeholder="Örn: Havacılık ve Savunma" 
                         />
                      </div>

                      <InputField 
                         label="Web Sitesi" 
                         name="website" 
                         value={formData.website} 
                         onChange={handleInputChange} 
                         placeholder="https://www.sirketiniz.com" 
                         icon={<Globe className="w-4 h-4" />}
                      />
                   </div>

                   {/* Section 2: Details */}
                   <div className="space-y-6">
                      <div className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                         <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Kurumsal Detaylar</h3>
                      </div>

                      <div className="space-y-4">
                         <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-2">Şirket Hakkında</label>
                         <div className="relative group">
                            <textarea 
                               name="description" 
                               value={formData.description} 
                               onChange={handleInputChange} 
                               placeholder="Firmanızın faaliyetlerini ve vizyonunu anlatın..." 
                               className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 text-sm font-medium outline-none ring-indigo-500/10 focus:ring-8 focus:border-indigo-500 transition-all min-h-[150px] placeholder:opacity-30"
                            />
                            <FileText className="absolute right-6 top-6 w-5 h-5 text-slate-200 group-focus-within:text-indigo-500 transition-colors" />
                         </div>
                      </div>

                      <InputField 
                         label="Resmi Adres" 
                         name="address" 
                         value={formData.address} 
                         onChange={handleInputChange} 
                         placeholder="Sokak, Mahalle, İlçe/İl" 
                         icon={<MapPin className="w-4 h-4" />}
                      />
                   </div>

                   {/* Submit Footer */}
                   <div className="pt-10 border-t border-slate-100 flex items-center justify-between">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tüm değişiklikler anında işlenecektir.</p>
                      <button 
                         type="submit"
                         disabled={saving}
                         className="px-10 py-5 bg-slate-900 hover:bg-indigo-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-2xl transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                      >
                         {saving ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                         ) : (
                            <>
                               <span>PROFİLİ KAYDET</span>
                               <Save className="w-4 h-4" />
                            </>
                         )}
                      </button>
                   </div>
                </div>
             </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {/* Left: Add Doc Form */}
             <div className="lg:col-span-1">
                <form onSubmit={handleAddDocument} className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-xl space-y-6">
                   <div className="flex items-center gap-3 mb-4">
                      <Plus className="w-5 h-5 text-indigo-600" />
                      <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Belge Ekle</h3>
                   </div>

                   <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Belge Başlığı</label>
                        <input 
                           type="text" 
                           value={docFormData.title}
                           onChange={(e) => setDocFormData({...docFormData, title: e.target.value})}
                           placeholder="Örn: ISO 9001 Sertifikası"
                           className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Belge Türü</label>
                        <select 
                           value={docFormData.type}
                           onChange={(e) => setDocFormData({...docFormData, type: e.target.value})}
                           className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-indigo-500 transition-all"
                        >
                           <option value="CERTIFICATE">Sertifika / ISO</option>
                           <option value="TAX_ID">Vergi Levhası</option>
                           <option value="TRADE_REGISTRY">Ticaret Sicil Gazetesi</option>
                           <option value="OTHER">Diğer</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Dosya Linki</label>
                        <input 
                           type="text" 
                           value={docFormData.fileUrl}
                           onChange={(e) => setDocFormData({...docFormData, fileUrl: e.target.value})}
                           placeholder="https://..."
                           className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-xs font-bold outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                   </div>

                   <button 
                      type="submit"
                      disabled={addingDoc}
                      className="w-full py-4 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all"
                   >
                      {addingDoc ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Plus className="w-4 h-4" /> LİSTEYE EKLE</>}
                   </button>
                </form>
             </div>

             {/* Right: Docs List */}
             <div className="lg:col-span-2 space-y-6">
                {documents.length > 0 ? (
                  documents.map((doc) => (
                    <div key={doc.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-xl hover:border-indigo-100 transition-all">
                       <div className="flex items-center gap-5">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                            doc.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'
                          }`}>
                             <Files className="w-6 h-6" />
                          </div>
                          <div>
                             <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{doc.title}</h4>
                             <div className="flex items-center gap-3 mt-1">
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{doc.type}</span>
                                <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                                  doc.status === 'VERIFIED' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                                }`}>
                                   {doc.status === 'VERIFIED' ? 'Doğrulandı' : 'Beklemede'}
                                </span>
                             </div>
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-2 pr-2">
                          <a href={doc.fileUrl} target="_blank" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all">
                             <ExternalLink className="w-4 h-4" />
                          </a>
                          <button 
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                          >
                             <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white p-20 rounded-[3rem] border-2 border-dashed border-slate-100 flex flex-col items-center text-center">
                     <ShieldAlert className="w-12 h-12 text-slate-100 mb-6" />
                     <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Henüz Belge Eklenmedi</h4>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 max-w-xs leading-relaxed">
                        Sertifikalarınızı ekleyerek potansiyel iş ortaklarınız için güven oluşturun.
                     </p>
                  </div>
                )}
             </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function InputField({ label, name, value, onChange, placeholder, icon }: any) {
  return (
    <div className="space-y-3">
       <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-2">{label}</label>
       <div className="relative group/input">
          <input 
             type="text" 
             name={name} 
             value={value} 
             onChange={onChange}
             placeholder={placeholder}
             className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none ring-indigo-500/10 focus:ring-8 focus:border-indigo-500 transition-all placeholder:opacity-30"
          />
          {icon && (
             <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within/input:text-indigo-500 transition-colors">
                {icon}
             </div>
          )}
       </div>
    </div>
  );
}
