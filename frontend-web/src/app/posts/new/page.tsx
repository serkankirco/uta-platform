'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { 
  Info,
  Clock,
  Image as ImageIcon,
  ChevronDown,
  Calendar,
  Camera,
  MoreHorizontal,
  Lightbulb,
  CheckCircle2,
  Package,
  Zap,
  Loader2,
  ArrowLeft,
  ShieldCheck,
  Cpu,
  FileDigit,
  Layers,
  UploadCloud,
  Plus,
  Trash2,
  Lock,
  Target,
  FileText,
  AlertCircle
} from "lucide-react";

const CATEGORIES = [
  { id: 'construction', name: 'İnşaat & Yapı', icon: <Layers className="w-4 h-4" /> },
  { id: 'textile', name: 'Tekstil & Deri', icon: <Layers className="w-4 h-4" /> },
  { id: 'technology', name: 'Savunma & Teknoloji', icon: <Cpu className="w-4 h-4" /> },
  { id: 'energy', name: 'Enerji & Maden', icon: <Zap className="w-4 h-4" /> },
  { id: 'logistics', name: 'Lojistik & Depolama', icon: <Target className="w-4 h-4" /> }
];

const BUDGET_RANGES = [
  "5.000 - 25.000 ₺",
  "25.000 - 100.000 ₺",
  "100.000 - 500.000 ₺",
  "500.000 - 2.000.000 ₺",
  "2.000.000 ₺ +",
  "Bütçe Belirtmek İstemiyorum"
];

export default function CreatePostPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  
  const [form, setForm] = useState({
    type: 'BUY_REQUEST', 
    title: '',
    category: 'construction',
    content: '',
    budgetRange: BUDGET_RANGES[0],
    mediaUrl: 'https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200'
  });

  const [specs, setSpecs] = useState([{ key: 'Malzeme', value: '' }, { key: 'Miktar', value: '' }]);

  const addSpec = () => setSpecs([...specs, { key: '', value: '' }]);
  const removeSpec = (index: number) => setSpecs(specs.filter((_, i) => i !== index));
  const updateSpec = (index: number, field: 'key' | 'value', val: string) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = val;
    setSpecs(newSpecs);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      showToast("Lütfen tüm zorunlu alanları doldurun.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate specs integration for backend
      const specsContent = specs.map(s => `${s.key}: ${s.value}`).join('\n');
      const fullContent = `${form.content}\n\nTeknik Detaylar:\n${specsContent}`;

      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          content: fullContent,
          companyId: 'MVP_DEMO_COMPANY' 
        })
      });

      if (res.ok) {
        showToast("Talebiniz başarıyla yayınlandı!");
        setTimeout(() => router.push('/feed'), 1500);
      } else {
        showToast("Bir hata oluştu. Lütfen tekrar deneyin.");
      }
    } catch (err) {
      showToast("Bağlantı hatası oluştu.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppLayout>
      {toast && (
        <div className="fixed top-24 right-10 z-[100] animate-in slide-in-from-right-4 fade-in duration-300">
           <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-slate-800">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div>
              <span className="text-xs font-black uppercase tracking-widest">{toast}</span>
           </div>
        </div>
      )}

      <div className="bg-slate-50 min-h-screen">
        <div className="max-w-[1500px] mx-auto w-full px-6 lg:px-12 py-12">
          
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <button onClick={() => router.back()} className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-all group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Geri Dön
              </button>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                Talep <span className="text-indigo-600">Portalını</span> Başlat
              </h1>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">
                Profesyonel Tedarik Ağına İlan Verin • Güvenli B2B İşlemler
              </p>
            </div>
            
            <div className="flex gap-4">
               <div className="px-8 py-5 bg-white border border-slate-200 rounded-[2rem] shadow-sm flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">DURUM</p>
                    <p className="text-xs font-black text-slate-900 uppercase">Güvenli Oturum</p>
                  </div>
               </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-12 xl:col-span-8 space-y-10">
              
              {/* TALEP TIPI TAB */}
              <div className="bg-slate-900 p-2.5 rounded-[2.5rem] shadow-2xl flex gap-3">
                 <button 
                  type="button"
                  onClick={() => setForm({...form, type: 'BUY_REQUEST'})}
                  className={`flex-1 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-3 ${form.type === 'BUY_REQUEST' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-white'}`}
                 >
                   <Package className={`w-4 h-4 ${form.type === 'BUY_REQUEST' ? 'animate-bounce' : ''}`} />
                   Alım Talebi Oluştur
                 </button>
                 <button 
                  type="button"
                  onClick={() => setForm({...form, type: 'SELL_OFFER'})}
                  className={`flex-1 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-3 ${form.type === 'SELL_OFFER' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-white'}`}
                 >
                   <Zap className={`w-4 h-4 ${form.type === 'SELL_OFFER' ? 'animate-pulse' : ''}`} />
                   Satış / Teklif Yayınla
                 </button>
              </div>

              {/* SECTION 1: CORE DETAILS */}
              <section className="bg-white rounded-[3.5rem] p-10 lg:p-14 border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                
                <div className="flex items-center gap-5 mb-12">
                  <div className="w-14 h-14 rounded-3xl bg-slate-100 text-slate-900 flex items-center justify-center shrink-0 shadow-inner">
                    <FileText className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-none mb-1">Temel Bilgiler</h2>
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">İlanınızın vitrinini belirleyin</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Sektörel Kategori</label>
                    <div className="relative group">
                      <select 
                        value={form.category}
                        onChange={(e) => setForm({...form, category: e.target.value})}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.8rem] py-5 pl-7 pr-12 text-sm font-black text-slate-900 appearance-none focus:bg-white focus:border-indigo-600 transition-all outline-none shadow-sm group-hover:border-slate-300"
                      >
                        {CATEGORIES.map(cat => <option key={cat.id} value={cat.id}>{cat.name.toUpperCase()}</option>)}
                      </select>
                      <ChevronDown className="w-5 h-5 text-slate-400 absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-indigo-600 transition-colors" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Görsel URL (İsteğe Bağlı)</label>
                    <div className="relative group">
                      <input 
                        type="text" 
                        placeholder="HTTPS://..."
                        value={form.mediaUrl}
                        onChange={(e) => setForm({...form, mediaUrl: e.target.value})}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.8rem] py-5 px-7 text-sm font-black text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-indigo-600 transition-all outline-none shadow-sm group-hover:border-slate-300"
                      />
                      <ImageIcon className="w-5 h-5 text-slate-400 absolute right-6 top-1/2 -translate-y-1/2 group-hover:text-indigo-600 transition-colors" />
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Manşet Başlığı</label>
                    <input 
                      type="text" 
                      placeholder="Örn: 10 TON PASLANMAZ SAC ALIMI (ASTM A240)"
                      value={form.title}
                      onChange={(e) => setForm({...form, title: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.8rem] py-6 px-8 text-xl font-black text-slate-900 placeholder:text-slate-200 focus:bg-white focus:border-indigo-600 transition-all outline-none shadow-sm hover:border-slate-300"
                    />
                  </div>
                </div>
              </section>

              {/* SECTION 2: TECHNICAL DOSSIER */}
              <section className="bg-white rounded-[3.5rem] p-10 lg:p-14 border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>

                <div className="flex items-center justify-between mb-12">
                   <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-3xl bg-slate-100 text-slate-900 flex items-center justify-center shrink-0 shadow-inner">
                        <Cpu className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-none mb-1">Teknik Dosya</h2>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Spesifikasyonları detaylandırın</p>
                      </div>
                   </div>
                   <button 
                    type="button"
                    onClick={addSpec}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-50 hover:bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-slate-200 hover:border-indigo-200"
                   >
                     <Plus className="w-4 h-4" /> Satır Ekle
                   </button>
                </div>

                <div className="space-y-4 mb-12">
                   {specs.map((spec, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-4 animate-in slide-in-from-left-2 duration-300">
                         <div className="col-span-5">
                            <input 
                               type="text" 
                               placeholder="Örn: Malzeme"
                               value={spec.key}
                               onChange={(e) => updateSpec(idx, 'key', e.target.value)}
                               className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 text-xs font-black text-slate-900 outline-none focus:border-indigo-600"
                            />
                         </div>
                         <div className="col-span-6">
                            <input 
                               type="text" 
                               placeholder="Örn: Alüminyum 7075-T6"
                               value={spec.value}
                               onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                               className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-5 text-xs font-black text-slate-900 outline-none focus:border-indigo-600"
                            />
                         </div>
                         <div className="col-span-1 flex items-center justify-center">
                            <button 
                              type="button" 
                              onClick={() => removeSpec(idx)}
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all"
                            >
                               <Trash2 className="w-4 h-4" />
                            </button>
                         </div>
                      </div>
                   ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-4">
                      <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Bütçe Projeksiyonu</label>
                      <div className="relative group">
                        <select 
                          value={form.budgetRange}
                          onChange={(e) => setForm({...form, budgetRange: e.target.value})}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.8rem] py-5 px-7 text-sm font-black text-slate-900 appearance-none focus:bg-white focus:border-indigo-600 transition-all outline-none shadow-sm hover:border-slate-300"
                        >
                          {BUDGET_RANGES.map(range => <option key={range} value={range}>{range}</option>)}
                        </select>
                        <ChevronDown className="w-5 h-5 text-slate-400 absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-indigo-600 transition-colors" />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Teknik Çizim / CAD (Döküman)</label>
                      <div className="border-2 border-dashed border-slate-200 rounded-[1.8rem] py-4 bg-slate-50 hover:bg-indigo-50/50 hover:border-indigo-600/30 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group">
                         <UploadCloud className="w-6 h-6 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                         <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest group-hover:text-indigo-900 transition-colors">Dosya Yükle (PDF, DXF, STP)</span>
                      </div>
                   </div>
                </div>

                <div className="mt-12 space-y-4">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest pl-2">Operasyonel Açıklama</label>
                  <textarea 
                    rows={6}
                    placeholder="Talebinizle ilgili teslimat süresi, paketleme kuralları veya özel sertifikasyon beklentilerinizi buraya detaylandırın..."
                    value={form.content}
                    onChange={(e) => setForm({...form, content: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] p-8 text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-indigo-600 transition-all outline-none shadow-inner resize-none"
                  />
                </div>
              </section>

              {/* SUBMISSION BAR */}
              <div className="bg-slate-900 p-8 lg:p-12 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <div className="flex items-center gap-6 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/40">
                       <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-white uppercase tracking-tighter leading-none mb-1">Onay ve Yayınlama</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">İlanınız tüm doğrulanmış paydaşlara iletilecektir.</p>
                    </div>
                 </div>
                 <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-6 bg-white hover:bg-indigo-50 text-slate-900 font-black rounded-[1.8rem] shadow-xl active:scale-95 transition-all text-[12px] uppercase tracking-[0.2em] flex items-center gap-4 relative z-10 disabled:opacity-50"
                 >
                   {isSubmitting ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> İŞLENİYOR...</>
                   ) : (
                      <><Zap className="w-5 h-5 fill-slate-900" /> İlanı Şimdi Yayınla</>
                   )}
                 </button>
              </div>
              
            </div>

            {/* PREVIEW SIDEBAR */}
            <aside className="lg:col-span-12 xl:col-span-4 space-y-8 sticky top-32">
               <div className="flex items-center justify-between px-4">
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Akıllı Önizleme</span>
                 <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Canlı Görünüm
                 </div>
               </div>

               {/* PREMIUM PREVIEW CARD */}
               <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 flex flex-col hover:shadow-indigo-600/10 transition-all">
                  
                  {/* Card Header */}
                  <div className="p-8 pb-4 flex items-center justify-between border-b border-slate-50">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-[1.2rem] bg-slate-900 flex items-center justify-center text-indigo-400 font-black text-sm shadow-lg overflow-hidden">
                          <img src="https://ui-avatars.com/api/?name=Company&background=020617&color=6366f1" alt="Logo" className="w-full h-full object-cover opacity-50" />
                       </div>
                       <div>
                         <h3 className="text-xs font-black text-slate-900 leading-tight uppercase tracking-tighter">Sizin Şirketiniz</h3>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 italic">Yayınlandığı An • Global</p>
                       </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                       <MoreHorizontal className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="w-full h-64 bg-slate-100 relative group overflow-hidden">
                     <img 
                      src={form.mediaUrl || "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200"} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      alt="Preview" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                     <div className={`absolute bottom-6 left-6 ${form.type === 'BUY_REQUEST' ? 'bg-indigo-600' : 'bg-emerald-600'} text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-2xl`}>
                        {form.type === 'BUY_REQUEST' ? 'Alım Talebi' : 'Satış Teklifi'}
                     </div>
                  </div>

                  {/* Details Section */}
                  <div className="p-10 space-y-8">
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 mb-2 tracking-tighter uppercase leading-tight line-clamp-2">
                        {form.title || 'İLAN BAŞLIĞI BURADA GÖRÜNECEK'}
                      </h4>
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">
                           {CATEGORIES.find(c => c.id === form.category)?.name}
                         </span>
                         <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ref: #UTA-2024</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">PROJE BÜTÇESİ</p>
                          <p className="text-sm font-black text-slate-900">{form.budgetRange}</p>
                       </div>
                       <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">TEKNİK DOSYA</p>
                          <div className="flex items-center gap-2 text-indigo-600">
                             <FileText className="w-3.5 h-3.5" />
                             <span className="text-xs font-black uppercase">YÜKLENDİ</span>
                          </div>
                       </div>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                       <div className="flex items-center gap-3">
                          <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                               <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" className="w-full h-full object-cover grayscale opacity-20" />
                               </div>
                            ))}
                          </div>
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">İstek Toplanıyor</span>
                       </div>
                       <button className="px-8 py-3 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl shadow-lg cursor-not-allowed opacity-50">
                         Teklif Ver
                       </button>
                    </div>
                  </div>
               </div>

               {/* TIPS SECTION */}
               <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                      <Lightbulb className="w-5 h-5 text-amber-300 fill-amber-300" />
                    </div>
                    <span className="text-[12px] font-black uppercase tracking-[0.2em]">Pro İpucu</span>
                  </div>
                  <p className="text-sm font-bold leading-relaxed text-indigo-50/80 italic">
                    "Detaylı bir Teknik Dosya oluşturmak, %40 daha fazla nitelikli teklif almanızı sağlar."
                  </p>
               </div>

               <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl border border-slate-800">
                  <div className="flex items-center gap-4 mb-8">
                     <Lock className="w-5 h-5 text-indigo-500" />
                     <h4 className="text-xs font-black uppercase tracking-[0.2em]">Veri Güvenliği</h4>
                  </div>
                  <div className="space-y-6">
                     <div className="flex items-start gap-4">
                        <AlertCircle className="w-4 h-4 text-slate-500 mt-0.5" />
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Verileriniz AES-256 ile şifrelenir.</p>
                     </div>
                     <div className="flex items-start gap-4">
                        <AlertCircle className="w-4 h-4 text-slate-500 mt-0.5" />
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Sadece UTA onaylı firmalar görür.</p>
                     </div>
                  </div>
               </div>
            </aside>

          </form>
        </div>
      </div>
    </AppLayout>
  );
}
