'use client';

import { ListChecks, Globe, CreditCard, Key, Database, Plus, Trash2, CheckCircle2, AlertCircle, Loader2, Save, Settings2, Hash, Percent, Layers, ShieldCheck, Mail, Info, Power, Monitor, HardDrive, Search } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminSettingsPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [sectors, setSectors] = useState<any[]>([]);
  const [config, setConfig] = useState<any>({});
  const [newCat, setNewCat] = useState("");
  const [newSector, setNewSector] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const [catRes, secRes, cfgRes] = await Promise.all([
        fetch('/api/settings/categories'),
        fetch('/api/settings/sectors'),
        fetch('/api/settings/config')
      ]);
      const [catData, secData, cfgData] = await Promise.all([
        catRes.json(), 
        secRes.json(),
        cfgRes.json()
      ]);
      setCategories(Array.isArray(catData) ? catData : []);
      setSectors(Array.isArray(secData) ? secData : []);
      
      const cfgObj: any = {};
      if (Array.isArray(cfgData)) {
        cfgData.forEach((c: any) => cfgObj[c.key] = c.value);
      }
      setConfig(cfgObj);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function saveConfig(key: string, value: string) {
    try {
      await fetch('/api/settings/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
    } catch (err) { console.error(err); }
  }

  async function handleConfigChange(key: string, value: string) {
    setConfig({ ...config, [key]: value });
  }

  async function saveAllConfig() {
    setSaving(true);
    try {
      const promises = Object.entries(config).map(([key, value]) => 
        saveConfig(key, value as string)
      );
      await Promise.all(promises);
      alert('Sistem ayarları başarıyla güncellendi!');
    } catch (err) {
      alert('Ayarlar kaydedilirken bir sorun oluştu.');
    } finally {
      setSaving(false);
    }
  }

  async function addCategory() {
    if (!newCat) return;
    setSaving(true);
    try {
      const res = await fetch('/api/settings/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCat })
      });
      if (res.ok) { setNewCat(""); fetchData(); }
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }

  async function addSector() {
    if (!newSector) return;
    setSaving(true);
    try {
      const res = await fetch('/api/settings/sectors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newSector })
      });
      if (res.ok) { setNewSector(""); fetchData(); }
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }

  async function deleteCategory(id: string) {
    if (!confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) return;
    try {
      await fetch(`/api/settings/categories/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) { console.error(err); }
  }

  async function deleteSector(id: string) {
    if (!confirm('Bu sektörü silmek istediğinize emin misiniz?')) return;
    try {
      await fetch(`/api/settings/sectors/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) { console.error(err); }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Sistem Parametreleri Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
       <div className="space-y-1">
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Sistem Ayarları</h2>
          <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">UTA Platformu'nun tüm parametrelerini buradan yönetin.</p>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-10">
             <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-900/5">
                <div className="flex items-center gap-6 mb-10 text-slate-900">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                        <Monitor className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black">Genel Görünüm</h3>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Platform Kimliği ve Destek</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <ConfigInput 
                     label="Platform Başlığı" 
                     value={config.PLATFORM_NAME || "U.T.A | Ulusal Tedarik Ağı"} 
                     onChange={(v: string) => handleConfigChange('PLATFORM_NAME', v)}
                     icon={<Info className="w-5 h-5" />} 
                   />
                   <ConfigInput 
                     label="Sistem E-Posta" 
                     value={config.SYSTEM_EMAIL || "info@uta.gov.tr"} 
                     onChange={(v: string) => handleConfigChange('SYSTEM_EMAIL', v)}
                     icon={<Mail className="w-5 h-5" />} 
                   />
                   <ConfigInput 
                     label="Hizmet Bedeli (%)" 
                     value={config.SERVICE_FEE || "2.5"} 
                     onChange={(v: string) => handleConfigChange('SERVICE_FEE', v)}
                     icon={<Percent className="w-5 h-5" />} 
                   />
                   <ConfigInput 
                     label="Dosya Sınırı (MB)" 
                     value={config.MAX_UPLOAD_SIZE || "10"} 
                     onChange={(v: string) => handleConfigChange('MAX_UPLOAD_SIZE', v)}
                     icon={<HardDrive className="w-5 h-5" />} 
                   />
                </div>

                {/* System Flags Grid */}
                <div className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                       <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${config.MAINTENANCE_MODE === 'true' ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-500'}`}>
                             <Power className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="font-black text-slate-900 leading-tight">Bakım Modu</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Sistemi erişime kapatır</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => handleConfigChange('MAINTENANCE_MODE', config.MAINTENANCE_MODE === 'true' ? 'false' : 'true')}
                         className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${config.MAINTENANCE_MODE === 'true' ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' : 'bg-slate-200 text-slate-500'}`}
                       >
                          {config.MAINTENANCE_MODE === 'true' ? 'AKTİF' : 'PASİF'}
                       </button>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                       <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${config.REGISTRATION_OPEN === 'true' ? 'bg-indigo-50 text-indigo-500' : 'bg-slate-50 text-slate-400'}`}>
                             <ShieldCheck className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="font-black text-slate-900 leading-tight">Yeni Kayıtlar</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Firma başvurularını aç/kapat</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => handleConfigChange('REGISTRATION_OPEN', config.REGISTRATION_OPEN === 'true' ? 'false' : 'true')}
                         className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${config.REGISTRATION_OPEN === 'true' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'bg-slate-200 text-slate-500'}`}
                       >
                          {config.REGISTRATION_OPEN === 'true' ? 'AÇIK' : 'KAPALI'}
                       </button>
                    </div>
                 </div>
             </div>

             <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-900/5">
                <div className="flex items-center gap-6 mb-10 text-slate-900">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                        <Search className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black">SEO & Meta Etiketleri</h3>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Arama Motoru Optimizasyonu</p>
                    </div>
                </div>
                <div className="space-y-8">
                   <ConfigInput 
                     label="Site Meta Başlığı (SEO Title)" 
                     value={config.SEO_TITLE || ""} 
                     onChange={(v: string) => handleConfigChange('SEO_TITLE', v)}
                     icon={<Info className="w-5 h-5" />} 
                   />
                   <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Meta Açıklama (SEO Description)</label>
                       <textarea 
                         value={config.SEO_DESCRIPTION || ""} 
                         onChange={(e) => handleConfigChange('SEO_DESCRIPTION', e.target.value)}
                         className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 px-4 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-300 transition-all min-h-[100px]"
                         placeholder="Site hakkında kısa açıklama..."
                       />
                   </div>
                   <ConfigInput 
                     label="Anahtar Kelimeler (SEO Keywords)" 
                     value={config.SEO_KEYWORDS || ""} 
                     onChange={(v: string) => handleConfigChange('SEO_KEYWORDS', v)}
                     icon={<Hash className="w-5 h-5" />} 
                   />
                </div>
             </div>

             {/* Sectors & Categories grid within the span */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Sector Card */}
                <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl shadow-slate-900/5">
                   <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3"><Globe className="w-5 h-5 text-indigo-500" /> Sektörler</h4>
                   <div className="flex gap-2 mb-6">
                      <input type="text" value={newSector} onChange={(e) => setNewSector(e.target.value)} placeholder="Yeni Sektör..." className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-bold" />
                      <button onClick={addSector} className="p-3 bg-indigo-600 text-white rounded-xl"><Plus className="w-4 h-4" /></button>
                   </div>
                   <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {Array.isArray(sectors) ? sectors.map((s: any) => <SettingRow key={s.id} name={s.name} onDelete={() => deleteSector(s.id)} />) : <p className="p-4 text-[10px] text-slate-400 font-bold italic">Sektör bulunamadı.</p>}
                   </div>
                </div>
                {/* Cat Card */}
                <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl shadow-slate-900/5">
                   <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3"><Layers className="w-5 h-5 text-amber-500" /> Kategoriler</h4>
                   <div className="flex gap-2 mb-6">
                      <input type="text" value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="Yeni Kategori..." className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-bold" />
                      <button onClick={addCategory} className="p-3 bg-slate-900 text-white rounded-xl"><Plus className="w-4 h-4" /></button>
                   </div>
                   <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {Array.isArray(categories) ? categories.map((c: any) => <SettingRow key={c.id} name={c.name} onDelete={() => deleteCategory(c.id)} />) : <p className="p-4 text-[10px] text-slate-400 font-bold italic">Kategori bulunamadı.</p>}
                   </div>
                </div>
             </div>
          </div>

          {/* Action Sidebar */}
          <div className="space-y-6">
             <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-600/30">
                <ShieldCheck className="w-12 h-12 mb-6 opacity-50" />
                <h3 className="text-xl font-black mb-2">Ayarları Yayınla</h3>
                <p className="text-xs font-bold text-indigo-100/70 leading-relaxed mb-8">Yapılandırma değişiklikleri anında veritabanına işlenir ve sistemin tüm bileşenlerine iletilir.</p>
                <button 
                  onClick={saveAllConfig}
                  disabled={saving}
                  className="w-full bg-white text-indigo-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                   {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Değişiklikleri Kaydet</>}
                </button>
             </div>

             <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl shadow-slate-900/5">
                <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest">Sistem Notları</h4>
                <ul className="space-y-4">
                   <li className="flex gap-3 text-xs font-bold text-slate-500"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" /> Hizmet bedeli ondalıklı sayı olmalıdır (örn: 2.5).</li>
                   <li className="flex gap-3 text-xs font-bold text-slate-500"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" /> Bakım modu etkinken üyeler sisteme giriş yapamaz.</li>
                </ul>
             </div>
          </div>
       </div>
    </div>
  );
}

function SettingRow({ name, onDelete }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100 hover:bg-white hover:border-slate-200 transition-all group">
       <span className="text-xs font-bold text-slate-700">{name}</span>
       <button onClick={onDelete} className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
    </div>
  )
}

function ConfigInput({ label, value, icon, onChange }: any) {
  return (
    <div className="space-y-2">
       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
       <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">{icon}</div>
          <input 
            type="text" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-black text-slate-900 focus:outline-none focus:border-indigo-300 transition-all"
          />
       </div>
    </div>
  )
}
