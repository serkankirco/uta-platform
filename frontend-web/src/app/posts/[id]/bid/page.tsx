'use client';

import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { 
  Clock, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Download,
  UploadCloud,
  FileText,
  Boxes,
  Activity,
  Award,
  CircleHelp,
  Settings,
  LayoutGrid,
  FilePieChart,
  UserCircle
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

export default function BidPlacementPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [bidForm, setBidForm] = useState({
    unitPrice: '',
    deliveryTime: '',
    notes: ''
  });

  const [timeLeft, setTimeLeft] = useState({ days: 14, hours: 4, minutes: 22, seconds: 15 });

  // Simulate countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        return { ...prev, seconds: 59, minutes: prev.minutes - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const unitPriceNum = Number(bidForm.unitPrice) || 0;
  const quantity = 500;
  const totalCalculated = unitPriceNum * quantity;

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#F8FAFC] flex">
        
        {/* SIDEBAR (Portal Specific) */}
        <aside className="w-64 border-r border-slate-200 bg-white hidden lg:flex flex-col py-8 px-6 sticky top-[72px] h-[calc(100vh-72px)]">
           <div className="flex items-center gap-3 mb-10 px-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                 <Boxes className="w-5 h-5" />
              </div>
              <div>
                 <p className="text-xs font-black text-slate-900 leading-none">Bidding Portal</p>
                 <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tight">Global Logistics</p>
              </div>
           </div>

           <button className="w-full py-4 bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-widest mb-10 shadow-xl shadow-indigo-200 hover:bg-slate-900 transition-all active:scale-95">
              Create RFQ
           </button>

           <nav className="space-y-1">
              <SidebarLink icon={<LayoutGrid />} label="All Requests" active />
              <SidebarLink icon={<FilePieChart />} label="My Bids" />
              <SidebarLink icon={<Activity />} label="Network Insights" />
              <SidebarLink icon={<Settings />} label="Settings" />
           </nav>

           <div className="mt-auto flex items-center gap-3 p-2 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-white"></div>
              <div className="overflow-hidden">
                 <p className="text-[10px] font-black text-slate-900 truncate uppercase">Alex Murphy</p>
                 <p className="text-[9px] text-slate-400 font-bold uppercase">Admin</p>
              </div>
           </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-8 lg:p-12">
           <div className="max-w-7xl mx-auto">
              
              {/* TOP HEADER */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                 <div className="space-y-3">
                    <div className="flex items-center gap-3">
                       <span className="px-3 py-1 bg-slate-200 text-slate-600 rounded-lg text-[9px] font-black uppercase tracking-widest">RFX-2024-089</span>
                       <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-[9px] font-black uppercase tracking-widest border border-blue-100">
                          <ShieldCheck className="w-3 h-3" /> Global Aero Systems Inc.
                       </div>
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none animate-in fade-in slide-in-from-left-4 duration-500">
                       500 Adet CNC İşleme <br className="hidden md:block" /> Alüminyum Parça
                    </h1>
                    <div className="flex items-center gap-6 text-sm font-bold text-slate-400">
                       <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-indigo-500" /> Istanbul / TR
                       </div>
                       <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-300" /> Deadline: 14 June 2024
                       </div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                 
                 {/* LEFT: Product Details */}
                 <div className="lg:col-span-8 space-y-12">
                    
                    {/* Gallery Structure */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
                       <div className="md:col-span-2 relative rounded-[3rem] overflow-hidden group shadow-2xl">
                          <img src="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Main Part" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                       </div>
                       <div className="hidden md:flex flex-col gap-6">
                          <div className="flex-1 relative rounded-[2.5rem] overflow-hidden border-2 border-slate-100 shadow-xl">
                             <img src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Detail 1" />
                          </div>
                          <div className="flex-1 relative rounded-[2.5rem] overflow-hidden bg-slate-900 border-2 border-slate-100 shadow-xl group cursor-pointer">
                             <img src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" alt="Detail 2" />
                             <div className="absolute inset-0 flex items-center justify-center text-white">
                                <span className="text-xs font-black uppercase tracking-widest">+4 Görsel</span>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Specification Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6">
                       <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-900/5">
                          <div className="flex items-center gap-3 mb-8">
                             <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white"><Settings className="w-5 h-5" /></div>
                             <h3 className="text-lg font-black text-slate-900 tracking-tight">Technical Specifications</h3>
                          </div>
                          <div className="space-y-5">
                             <SpecRow label="Material" value="Aluminum 7075-T6" />
                             <SpecRow label="Tolerances" value="± 0.01mm" />
                             <SpecRow label="Quantity" value="500 Pieces" />
                             <SpecRow label="Surface Finish" value="Anodized Clear" />
                          </div>
                       </section>

                       <section className="p-4">
                          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4 leading-tight">Manufacturing Requirements</h3>
                          <p className="text-slate-500 font-bold text-sm leading-relaxed mb-10">
                             Tüm parçalar AS9100 standartlarına uygun olarak üretilmelidir. Malzeme sertifikası (CoC) ve boyut muayene raporları teslimatla birlikte sunulmalıdır. Parçalar üzerinde herhangi bir çapak veya keskin kenar bulunmamalıdır.
                          </p>
                          <div className="space-y-4">
                             <FileCard title="Tech_Drawing_V2.pdf" size="4.2 MB • PDF" icon={<FileText />} />
                             <FileCard title="Assembly_3D_Model.stp" size="12.8 MB • CAD" icon={<Download />} />
                          </div>
                       </section>
                    </div>

                 </div>

                 {/* RIGHT: Bidding Controls */}
                 <div className="lg:col-span-4 lg:sticky lg:top-[120px] space-y-6">
                    
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl relative overflow-hidden group">
                       
                       <div className="flex items-center justify-between mb-8">
                          <div>
                             <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Teklif <br/> Gönder</h2>
                             <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Secure Bidding Channel</p>
                          </div>
                          <div className="text-right">
                             <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest">Kalan Süre</p>
                             <div className="text-xl font-black text-slate-900 tracking-tight">{timeLeft.days}G</div>
                             <div className="text-xs font-black text-rose-600">{String(timeLeft.hours).padStart(2,'0')}:{String(timeLeft.minutes).padStart(2,'0')}:{String(timeLeft.seconds).padStart(2,'0')}</div>
                          </div>
                       </div>

                       <div className="space-y-6">
                          <div>
                             <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 block ml-2">Unit Price (TL)</label>
                             <div className="relative">
                                <input 
                                   type="number" 
                                   value={bidForm.unitPrice}
                                   onChange={(e) => setBidForm({...bidForm, unitPrice: e.target.value})}
                                   placeholder="0.00"
                                   className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-xl font-black text-slate-900 outline-none focus:border-indigo-600 transition-all placeholder:text-slate-200"
                                />
                                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 font-black text-xl">₺</span>
                             </div>
                          </div>

                          <div>
                             <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 block ml-2">Delivery Time (Days)</label>
                             <input 
                                type="text" 
                                value={bidForm.deliveryTime}
                                onChange={(e) => setBidForm({...bidForm, deliveryTime: e.target.value})}
                                placeholder="Örn: 15"
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm font-bold text-slate-900 outline-none focus:border-indigo-600 transition-all"
                             />
                          </div>

                          <div>
                             <label className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 block ml-2">Additional Notes</label>
                             <textarea 
                                value={bidForm.notes}
                                onChange={(e) => setBidForm({...bidForm, notes: e.target.value})}
                                placeholder="Özel notlar veya üretim detayları..."
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm font-bold text-slate-900 outline-none focus:border-indigo-600 transition-all min-h-[100px] resize-none"
                             />
                          </div>

                          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center group/upload hover:bg-slate-100 transition-all cursor-pointer">
                             <UploadCloud className="w-10 h-10 text-slate-300 mb-2 group-hover/upload:text-indigo-600 transition-colors" />
                             <p className="text-[10px] font-black text-slate-900 tracking-tight uppercase">Quote & Certification Upload</p>
                             <p className="text-[8px] text-slate-400 font-bold mt-1">PDF, JPG up to 10MB</p>
                          </div>

                          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                             <p className="text-xs font-bold text-slate-400">Total Price (Calculated)</p>
                             <p className="text-2xl font-black text-indigo-600 font-mono tracking-tight">{totalCalculated.toLocaleString('tr-TR')} ₺</p>
                          </div>

                          <button className="w-full py-5 bg-[#0056cc] hover:bg-indigo-900 text-white rounded-[1.8rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-600/30 transition-all active:scale-[0.98]">
                             Teklifi Gönder
                          </button>

                          <div className="flex items-center justify-center gap-2">
                             <CircleHelp className="w-3.5 h-3.5 text-slate-300" />
                             <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Şu ana kadar toplam 12 teklif verildi.</p>
                          </div>
                       </div>
                    </div>

                    <div className="bg-slate-100/50 p-6 rounded-3xl border border-slate-200 flex items-center gap-4">
                       <ShieldCheck className="w-6 h-6 text-indigo-600" />
                       <p className="text-[9px] text-slate-500 font-bold leading-relaxed">
                          Bu teklif sadece <span className="text-slate-900">Global Aero Systems Inc.</span> yetkilileri tarafından görülebilir. Verileriniz uçtan uca şifrelenmiştir.
                       </p>
                    </div>

                 </div>

              </div>

           </div>
        </main>

      </div>
    </AppLayout>
  );
}

function SidebarLink({ icon, label, active = false }: any) {
  return (
    <button className={`flex items-center gap-4 w-full px-4 py-3.5 rounded-2xl transition-all font-black text-xs uppercase tracking-tight ${active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}>
       <div className="w-5 h-5 shrink-0 flex items-center justify-center">
          {icon}
       </div>
       {label}
    </button>
  )
}

function SpecRow({ label, value }: any) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50">
       <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
       <span className="text-sm font-black text-slate-900">{value}</span>
    </div>
  )
}

function FileCard({ title, size, icon }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all group">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-rose-500 shadow-sm">{icon}</div>
          <div>
             <p className="text-[10px] font-black text-slate-900 truncate uppercase tracking-tight">{title}</p>
             <p className="text-[9px] text-slate-400 font-bold">{size}</p>
          </div>
       </div>
       <button className="text-slate-300 group-hover:text-indigo-600 transition-colors">
          <Download className="w-5 h-5" />
       </button>
    </div>
  )
}
