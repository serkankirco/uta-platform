'use client';

import { Shield, ShieldCheck, Mail, UserPlus, Trash2, Edit3, Loader2, X, Check, Power, ShieldAlert, UserCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'MODERATOR' });

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const res = await fetch('/api/admin-users');
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) { 
      console.error(err);
      setUsers([]);
    }
    finally { setLoading(false); }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const method = editingUser ? 'PATCH' : 'POST';
    const url = editingUser ? `/api/admin-users/${editingUser.id}` : '/api/admin-users';

    console.log('📡 Sending Request:', { url, method, data: formData });

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      console.log('📩 Server Result:', result);

      if (res.ok) {
        setIsModalOpen(false);
        setEditingUser(null);
        setFormData({ name: '', email: '', role: 'MODERATOR' });
        fetchUsers();
        alert('İşlem başarıyla tamamlandı!');
      } else {
        alert('Hata: ' + (result.message || 'Bir sorun oluştu.'));
      }
    } catch (err) { 
      console.error('Submit Error:', err);
      alert('Bağlantı hatası oluştu.');
    }
  }

  async function toggleStatus(user: any) {
    try {
      await fetch(`/api/admin-users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !user.isActive }),
      });
      fetchUsers();
    } catch (err) { console.error(err); }
  }

  async function deleteUser(id: string) {
    if (!confirm('Bu yöneticiyi silmek istediğinize emin misiniz?')) return;
    try {
      await fetch(`/api/admin-users/${id}`, { method: 'DELETE' });
      fetchUsers();
    } catch (err) { console.error(err); }
  }

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-5 fade-in duration-700">
       <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-1">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Sistem Yöneticileri</h2>
             <p className="text-slate-500 font-bold bg-white/50 px-3 py-1 inline-block rounded-lg shadow-sm">UTA Platform Yönetim Ekibi</p>
          </div>
          <button 
            onClick={() => { setEditingUser(null); setFormData({ name: '', email: '', role: 'MODERATOR' }); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
          >
             <UserPlus className="w-5 h-5" /> Yeni Yönetici Ekle
          </button>
       </div>

       <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden">
          {loading ? (
             <div className="p-20 flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Veriler Yükleniyor...</p>
             </div>
          ) : (
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-slate-50/50 border-b border-slate-100">
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Yönetici Bilgisi</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Rol</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Durum</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">İşlemler</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {users && users.length > 0 ? users.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50 transition-all group">
                         <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                               <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${user.role === 'SUPER_ADMIN' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                                  {user.role === 'SUPER_ADMIN' ? <ShieldCheck className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
                               </div>
                               <div>
                                  <p className="text-sm font-black text-slate-900 tracking-tight">{user.name}</p>
                                  <p className="text-xs text-slate-400 font-bold">{user.email}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase inline-flex items-center gap-1.5 border ${user.role === 'SUPER_ADMIN' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                               {user.role === 'SUPER_ADMIN' ? <ShieldCheck className="w-3 h-3" /> : <UserCircle className="w-3 h-3" />}
                               {user.role}
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <button 
                              onClick={() => toggleStatus(user)}
                              className={`flex items-center gap-2 text-[10px] font-black uppercase transition-all ${user.isActive ? 'text-emerald-600' : 'text-red-600'}`}
                            >
                               <div className={`w-2 h-2 rounded-full animate-pulse ${user.isActive ? 'bg-emerald-500' : 'bg-red-500'}`} />
                               {user.isActive ? 'Aktif' : 'Pasif'}
                            </button>
                         </td>
                         <td className="px-8 py-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button 
                                 onClick={() => { setEditingUser(user); setFormData({ name: user.name, email: user.email, role: user.role }); setIsModalOpen(true); }}
                                 className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-900 hover:text-white transition-all"
                               >
                                  <Edit3 className="w-4 h-4" />
                               </button>
                               <button 
                                 onClick={() => deleteUser(user.id)}
                                 className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                               >
                                  <Trash2 className="w-4 h-4" />
                               </button>
                            </div>
                         </td>
                      </tr>
                   )) : (
                      <tr>
                         <td colSpan={4} className="px-8 py-10 text-center text-slate-400 italic">
                            Henüz administrator tanımlanmamış.
                         </td>
                      </tr>
                   )}
                </tbody>
             </table>
          )}
       </div>

       {isModalOpen && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
               <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                     <ShieldCheck className="w-6 h-6 text-indigo-600" />
                     {editingUser ? 'Yöneticiyi Düzenle' : 'Yeni Yönetici Tanımla'}
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-500"><X className="w-6 h-6" /></button>
               </div>
               <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Yönetici Adı</label>
                     <input 
                       required
                       type="text" 
                       value={formData.name}
                       onChange={(e) => setFormData({...formData, name: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" 
                       placeholder="Ad Soyad"
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">E-Posta Adresi</label>
                     <input 
                       required
                       type="email" 
                       value={formData.email}
                       onChange={(e) => setFormData({...formData, email: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" 
                       placeholder="admin@uta.gov.tr"
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Yetki Seviyesi</label>
                     <select 
                       value={formData.role}
                       onChange={(e) => setFormData({...formData, role: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-5 text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none"
                     >
                        <option value="MODERATOR">Moderatör (Kısıtlı Yetki)</option>
                        <option value="SUPER_ADMIN">Sistem Yöneticisi (Tam Yetki)</option>
                     </select>
                  </div>
                  <div className="pt-4 flex gap-3">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 bg-slate-100 hover:bg-slate-200 transition-all">İptal</button>
                     <button type="submit" className="flex-[2] py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-2">
                        <Check className="w-5 h-5" /> {editingUser ? 'Değişiklikleri Kaydet' : 'Sisteme Tanımla'}
                     </button>
                  </div>
               </form>
            </div>
         </div>
       )}
    </div>
  );
}
