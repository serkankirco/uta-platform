'use client';

import { Building2, Clock, Activity, TrendingUp, ChevronRight, ListChecks, Globe, Key, CreditCard, ArrowUpRight, BarChart3, Database, ShieldAlert, Loader2, Cpu, HardDrive, RefreshCcw, Zap, Trash2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [maintenanceLoading, setMaintenanceLoading] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchStats(), fetchLogs(), fetchHealth()]).finally(() => setLoading(false));

    // Health refresh every 30 seconds
    const interval = setInterval(() => {
      fetchHealth();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  async function fetchHealth() {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const data = await res.json();
        setHealth(data);
      }
    } catch (err) {
      console.error('Health fetch failed', err);
    }
  }

  async function fetchLogs() {
    try {
      const res = await fetch('/api/audit-logs?limit=5');
      const data = await res.json();
      if(Array.isArray(data)) {
        setLogs(data);
      }
    } catch(err) {
      console.error('Audit logs fetch failed', err);
    }
  }

  async function fetchStats() {
    try {
      const res = await fetch('/api/companies/stats');
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleMaintenance(action: string) {
    setMaintenanceLoading(action);
    try {
      const res = await fetch(`/api/maintenance/${action}`, { method: 'POST' });
      if (res.ok) {
        alert('İşlem başarıyla tamamlandı!');
        fetchHealth();
        fetchLogs();
      }
    } catch (err) {
      alert('İşlem sırasında bir hata oluştu.');
    } finally {
      setMaintenanceLoading(null);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Sistem Durumu Hazırlanıyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
       
       <div className="flex justify-between items-end">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Sistem Özet Kontrol Paneli</h2>
             <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">Audit Log Root: Primary-Cluster-01 Active</p>
          </div>
          <div className="flex gap-4">
             <button onClick={() => fetchData()} className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm text-slate-600 hover:shadow-lg transition-all flex items-center gap-2">
                <RefreshCcw className="w-4 h-4" /> Manuel Yenile
             </button>
             <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-2">
                <Activity className="w-4 h-4" /> Real-time Node Status
             </button>
          </div>
       </div>

       {/* High-Level Metrics */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <AdminStatCard label="Aktif Firmalar" value={stats?.totalCompanies || 0} sub="Sistem Üyeleri" color="bg-indigo-50 text-indigo-600" icon={<Building2 className="w-6 h-6" />} />
          <AdminStatCard label="Onay Bekleyenler" value={stats?.pendingApprovals || 0} sub={(stats?.pendingApprovals || 0) > 0 ? "Kritik!" : "Güncel"} color={(stats?.pendingApprovals || 0) > 0 ? "bg-red-50 text-red-600" : "bg-slate-50 text-slate-400"} icon={<Clock className="w-6 h-6" />} />
          <AdminStatCard label="Aktif Üyeler" value={stats?.proMembers || 0} sub="Pro & Enterprise" color="bg-emerald-50 text-emerald-600" icon={<CreditCard className="w-6 h-6" />} />
          <AdminStatCard label="Aktif Ticaret" value={stats?.activeTrades || 0} sub="Devam Eden Süreç" color="bg-amber-50 text-amber-600" icon={<Activity className="w-6 h-6" />} />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Action Card */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative group overflow-hidden hover:shadow-xl transition-all">
             <div className="flex justify-between items-center mb-10">
                <div>
                   <h3 className="text-2xl font-black text-slate-900 tracking-tight">Hızlı Erişim & Operasyon</h3>
                   <p className="text-xs text-slate-400 font-black uppercase tracking-widest mt-1">Platform Yönetim Araçları</p>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                <ActionLink title="Firma Onay Ekranı" sub="Yeni kayıtları doğrula" href="/admin/companies" icon={<ShieldAlert className="text-red-500" />} />
                <ActionLink title="Üyelik Paketleri" sub="Fiyat ve özellik yönetimi" href="/admin/membership" icon={<CreditCard className="text-indigo-500" />} />
                <ActionLink title="Kategori Yönetimi" sub="Sektör ve tanımlamalar" href="/admin/settings" icon={<ListChecks className="text-amber-500" />} />
                <ActionLink title="Sistem Yapılandırma" sub="Genel API ve DB ayarları" href="/admin/settings#system" icon={<Database className="text-slate-500" />} />
             </div>
          </div>

          {/* Quick Metrics */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 shadow-2xl flex flex-col justify-between">
             <div>
                <h3 className="text-xl font-black text-white mb-2 decoration-indigo-500 text-center">Global Reach</h3>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] text-center mb-10">Ağ Genişleme Verileri</p>
                <div className="space-y-6">
                   <MiniStat label="Global Node" value="Active" color="text-emerald-500" />
                   <MiniStat label="Sync Status" value="Healthy" color="text-emerald-500" />
                   <MiniStat label="Revenue Rate" value="%2.5 Avg" color="text-indigo-400" />
                </div>
             </div>
             <button className="w-full py-4 mt-10 bg-indigo-600 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">
                Sistem Raporu İndir
             </button>
          </div>

       </div>

       {/* System Maintenance Section */}
       <div className="bg-indigo-900 rounded-[3rem] p-12 border border-indigo-700 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
             <div className="space-y-4 max-w-xl">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-300">
                      <Sparkles className="w-5 h-5" />
                   </div>
                   <h3 className="text-2xl font-black text-white tracking-tight">Sistem İyileştirme Araçları</h3>
                </div>
                <p className="text-indigo-100/70 font-bold text-sm leading-relaxed">
                   Sistem metriklerini "Optimal" seviyeye çekmek için veritabanını sıkıştırın, eski günlükleri temizleyin ve bellek boşaltma işlemlerini manuel olarak tetikleyin.
                </p>
             </div>

             <div className="flex flex-wrap gap-4">
                <MaintenanceButton 
                   label="DB Optimize Et" 
                   sub="Vacuum & Compact"
                   icon={<Database className="w-4 h-4" />} 
                   onClick={() => handleMaintenance('optimize')}
                   loading={maintenanceLoading === 'optimize'}
                />
                <MaintenanceButton 
                   label="Logları Temizle" 
                   sub="30+ Günden Eskiler"
                   icon={<Trash2 className="w-4 h-4" />} 
                   onClick={() => handleMaintenance('clear-logs')}
                   loading={maintenanceLoading === 'clear-logs'}
                />
                <MaintenanceButton 
                   label="Sistemi Tazele" 
                   sub="Clean Cache"
                   icon={<Zap className="w-4 h-4" />} 
                   onClick={() => handleMaintenance('cleanup')}
                   loading={maintenanceLoading === 'cleanup'}
                />
             </div>
          </div>
       </div>

       {/* Audit Log & Health Grid */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Audit Log Activity Feed */}
          <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-900/5 h-fit">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">Sistem İz İzleme</h3>
               <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full">Son Kayıtlar</span>
            </div>
            <div className="space-y-4">
               {logs.map((log: any) => (
                 <div key={log.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:border-indigo-100 transition-colors">
                    <div className="flex flex-col gap-1">
                       <span className="text-xs font-black text-slate-900">{log.action}</span>
                       <span className="text-[10px] text-slate-500 font-bold">{log.details || `Admin action on ${log.entity}`}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-black tracking-widest bg-white px-2 py-1 rounded-md border border-slate-200 shadow-sm">
                       {new Date(log.createdAt).toLocaleTimeString('tr-TR')}
                    </span>
                 </div>
               ))}
               {logs.length === 0 && (
                 <p className="text-slate-400 text-xs font-bold text-center py-4">Kayıt bulunamadı.</p>
               )}
            </div>
          </div>

          {/* System Health */}
          <div className={`bg-white rounded-[3rem] p-10 border transition-all duration-500 h-fit ${health?.status === 'OK' ? 'border-indigo-100' : 'border-red-100 animate-pulse bg-red-50/10'}`}>
             <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${health?.status === 'OK' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      <Activity className="w-6 h-6" />
                   </div>
                   <div>
                      <h4 className="text-xl font-black text-slate-900 tracking-tight">Node Durumu</h4>
                      <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${health?.status === 'OK' ? 'text-emerald-500' : 'text-red-500'}`}>
                         {health?.status === 'OK' ? 'ACTIVE' : 'OFFLINE'}
                      </p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Uptime</p>
                   <p className="text-sm font-black text-slate-900">{health?.system?.uptime || 'N/A'}</p>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-8">
                <HealthMetric 
                   label="CPU Yükü" 
                   value={`${health?.system?.cpuLoad || 0}%`} 
                   status={parseFloat(health?.system?.cpuLoad) < 70 ? "Optimal" : "Yoğun"} 
                   color={parseFloat(health?.system?.cpuLoad) < 70 ? "text-emerald-500" : "text-amber-500"} 
                   progress={parseFloat(health?.system?.cpuLoad) || 0} 
                   icon={<Cpu className="w-3.5 h-3.5" />}
                />
                <HealthMetric 
                   label="RAM Kullanımı" 
                   value={`${health?.system?.memory?.percent || 0}%`} 
                   status="Korumalı" 
                   color="text-indigo-500" 
                   progress={parseFloat(health?.system?.memory?.percent) || 0} 
                   icon={<HardDrive className="w-3.5 h-3.5" />}
                />
                <HealthMetric 
                   label="DB Gecikme" 
                   value={health?.database?.latency || '0ms'} 
                   status="Sağlıklı" 
                   color="text-emerald-500" 
                   progress={100} 
                   icon={<Database className="w-3.5 h-3.5" />}
                />
                <HealthMetric 
                   label="Aktif Şirketler" 
                   value={health?.metrics?.activeCompanies || 0} 
                   status="Live" 
                   color="text-amber-500" 
                   progress={(health?.metrics?.activeCompanies / health?.metrics?.totalCompanies * 100) || 5} 
                   icon={<Building2 className="w-3.5 h-3.5" />}
                />
             </div>
          </div>
       </div>

    </div>
  );

  async function fetchData() {
    setLoading(true);
    await Promise.all([fetchStats(), fetchLogs(), fetchHealth()]).finally(() => setLoading(false));
  }
}

function MaintenanceButton({ label, sub, icon, onClick, loading }: any) {
   return (
      <button 
         onClick={onClick}
         disabled={loading}
         className="flex items-center gap-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-[1.5rem] p-5 text-left transition-all hover:scale-105 min-w-[200px] relative overflow-hidden"
      >
         <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : icon}
         </div>
         <div>
            <p className="text-white font-black text-sm leading-tight">{label}</p>
            <p className="text-indigo-300/80 text-[10px] font-bold uppercase tracking-tighter">{sub}</p>
         </div>
      </button>
   )
}

function AdminStatCard({ label, value, sub, color, icon }: any) {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:border-indigo-100 transition-all group overflow-hidden relative">
       <div className="flex justify-between items-start mb-6">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} shadow-inner transition-all group-hover:scale-110`}>{icon}</div>
       </div>
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
       <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{value}</h4>
       <div className="mt-2 text-xs font-bold text-slate-400 uppercase tracking-widest">{sub}</div>
    </div>
  )
}

function ActionLink({ title, sub, href, icon }: any) {
  return (
    <a href={href} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all group flex items-center gap-4">
       <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">{icon}</div>
       <div>
          <h5 className="font-black text-slate-900 text-sm tracking-tight">{title}</h5>
          <p className="text-[10px] text-slate-400 font-bold">{sub}</p>
       </div>
    </a>
  )
}

function MiniStat({ label, value, color }: any) {
  return (
    <div className="flex justify-between items-end">
       <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
       <span className={`text-xs font-black ${color}`}>{value}</span>
    </div>
  )
}

function HealthMetric({ label, value, status, color, progress, icon }: any) {
  return (
    <div className="space-y-3">
       <div className="flex justify-between items-end">
          <div>
             <div className="flex items-center gap-2 mb-1">
                <span className="text-slate-300">{icon}</span>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
             </div>
             <h5 className="text-xl font-black text-slate-900 tracking-tight">{value}</h5>
          </div>
          <span className={`text-[8px] font-black uppercase tracking-[0.1em] ${color} bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100`}>{status}</span>
       </div>
       <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
          <div className={`h-full transition-all duration-1000 ${color.replace('text-', 'bg-')}`} style={{ width: `${Math.min(100, progress)}%` }}></div>
       </div>
    </div>
  )
}
