'use client';

import { 
  Building2, 
  Mail, 
  MapPin, 
  Globe, 
  Camera, 
  Save, 
  ArrowLeft, 
  CheckCircle2, 
  Info,
  ShieldCheck,
  Hash,
  Briefcase,
  AlertCircle,
  Loader2
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CompanyProfileSettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Örn: Mevcut bir firmayı düzenlediğimizi varsayalım (Gedik Holding örneği üzerinden)
  // Normalde bu ID session'dan veya Auth'dan gelir
  const companyId = "06041cf9-301e-4693-b1d1-97cb3472df39";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    taxNumber: "",
    sector: "",
    logoUrl: "",
    description: "UTA platformunda global tedarik zinciri yönetiminde lider kuruluş."
  });

  useEffect(() => {
    fetchCompanyData();
  }, []);

  async function fetchCompanyData() {
    try {
      const res = await fetch(`/api/companies/${companyId}`);
      if (res.ok) {
        const data = await res.json();
        setFormData(prev => ({ ...prev, ...data }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
       // Backend API PATCH /companies/:id çağrısı
       const res = await fetch(`http://localhost:3000/companies/${companyId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
       });

       if (res.ok) {
          setSuccess(true);
          setTimeout(() => setSuccess(false), 3000);
       }
    } catch (err) {
       console.error(err);
       alert("Güncelleme sırasında hata oluştu!");
    } finally {
       setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
        <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Profil Düzenleyicisi Hazırlanıyor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
         <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
            <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-black text-[10px] uppercase tracking-widest">
               <ArrowLeft className="w-4 h-4" /> Geri Dön
            </button>
            <div className="flex items-center gap-3">
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">Profil Düzenleme Paneli</p>
            </div>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-12">
         
         <form onSubmit={handleSubmit} className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            {/* Header Section */}
            <div className="flex items-center justify-between">
               <div className="space-y-1">
                  <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Firma Profil Bilgileri</h1>
                  <p className="text-slate-500 font-bold">Platform üzerindeki kurumsal kimliğinizi buradan yönetin.</p>
               </div>
               <button 
                  type="submit" 
                  disabled={saving}
                  className={`flex items-center gap-2 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all shadow-2xl ${success ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-black active:scale-95 shadow-slate-900/20'}`}>
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : success ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {success ? 'GÜNCELLENDİ' : 'DEĞİŞİKLİKLERİ KAYDET'}
               </button>
            </div>

            {/* Profile Picture Section */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-900/5 relative overflow-hidden group">
               <div className="flex items-center gap-10">
                  <div className="relative">
                     <div className="w-32 h-32 bg-slate-100 rounded-[2.5rem] flex items-center justify-center p-6 border-4 border-slate-50 overflow-hidden relative shadow-lg">
                        {formData.logoUrl ? <img src={formData.logoUrl} className="w-full h-full object-cover" /> : <Building2 className="w-12 h-12 text-slate-300" />}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                           <Camera className="w-6 h-6 text-white" />
                        </div>
                     </div>
                  </div>
                  <div className="space-y-4 max-w-lg">
                     <h4 className="text-xl font-black text-slate-900 tracking-tight">Kurumsal Logo</h4>
                     <p className="text-sm text-slate-500 font-medium italic">En iyi görüntü için 512x512px boyutunda, şeffaf PNG veya yüksek kaliteli JPEG kullanılması önerilir kanka.</p>
                     <input 
                        type="text" 
                        placeholder="Logo URL'si yapıştırın..." 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-6 text-sm font-bold focus:outline-none focus:border-indigo-300 transition-all"
                        value={formData.logoUrl}
                        onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                     />
                  </div>
               </div>
            </div>

            {/* Main Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               
               <InputGroup label="Firma Tam Adı" icon={<Building2 />} placeholder="Örn: Gedik Holding v.b.">
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  />
               </InputGroup>

               <InputGroup label="Kurumsal E-Posta" icon={<Mail />} placeholder="info@firma.com">
                  <input 
                    type="email" 
                    className="input-field" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  />
               </InputGroup>

               <InputGroup label="Vergi Numarası" icon={<Hash />} placeholder="1234567890">
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.taxNumber} 
                    onChange={(e) => setFormData({...formData, taxNumber: e.target.value})} 
                  />
               </InputGroup>

               <InputGroup label="Sektör" icon={<Briefcase />} placeholder="Savunma, Lojistik v.b.">
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.sector} 
                    onChange={(e) => setFormData({...formData, sector: e.target.value})} 
                  />
               </InputGroup>

            </div>

            {/* Long Description Area */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-900/5 space-y-6">
                <div className="flex items-center gap-3">
                   <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Info className="w-5 h-5" /></div>
                   <h4 className="text-xl font-black text-slate-900 tracking-tight">Firma Tanıtımı</h4>
                </div>
                <textarea 
                  rows={6}
                  placeholder="Firmanızı kısaca tanıtın, kanka neler yapıyorsunuz?"
                  className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-8 text-slate-600 font-bold leading-relaxed focus:outline-none focus:border-indigo-300 transition-all resize-none shadow-inner"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                <div className="flex items-center gap-2 p-4 bg-amber-50 text-amber-600 border border-amber-100 rounded-2xl">
                   <AlertCircle className="w-5 h-5 flex-shrink-0" />
                   <p className="text-[10px] font-black uppercase tracking-widest">PRO TİP: Tanıtım metni ne kadar profesyonel olursa, ihale kazanma şansınız o kadar artar!</p>
                </div>
            </div>

         </form>

      </div>

      <style jsx>{`
        .input-field {
          width: 100%;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 1.25rem;
          padding: 1rem 1.5rem;
          font-weight: 700;
          font-size: 0.875rem;
          transition: all 0.3s ease;
        }
        .input-field:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.05);
          background: #fff;
        }
      `}</style>

    </div>
  );
}

function InputGroup({ label, icon, children }: any) {
   return (
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-900/5 space-y-4">
         <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
            <span className="p-2 bg-slate-50 rounded-lg text-slate-400">{icon}</span>
            {label}
         </div>
         {children}
      </div>
   )
}
