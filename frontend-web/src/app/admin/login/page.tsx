'use client';

import { ShieldCheck, Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        window.location.href = '/admin'; // Force reload to apply auth guards
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Giriş yapılamadı.');
      }
    } catch (err) {
      setError('Sunucu bağlantısı kurulamadı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6 relative overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[100px] -z-10" />
       
       <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-10 duration-700">
           <div className="text-center mb-10">
              <div className="w-16 h-16 bg-indigo-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-6 transform rotate-12 transition-transform hover:rotate-0">
                 <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-black tracking-tight mb-2">UTA CONTROL</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Secure Administration Portal</p>
           </div>

           <div className="bg-[#1e293b] rounded-[2.5rem] p-10 border border-slate-700/50 shadow-2xl relative">
              <div className="absolute -top-3 right-10 px-3 py-1 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-red-500/30">
                 Restricted Area
              </div>

              {error && (
                 <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl mb-6 flex flex-col items-center justify-center text-center">
                    <p className="text-xs font-bold text-red-400">{error}</p>
                 </div>
              )}

              <form onSubmit={handleLogin} className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin Identity</label>
                    <div className="relative">
                       <Mail className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
                       <input 
                         type="text" 
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         placeholder="root@uta.gov.tr"
                         className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-indigo-500 transition-colors"
                         required
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Token</label>
                    <div className="relative">
                       <Lock className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
                       <input 
                         type="password" 
                         value={password}
                         onChange={(e) => setPassword(e.target.value)}
                         placeholder="••••••••••••"
                         className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-indigo-500 transition-colors"
                         required
                       />
                    </div>
                 </div>

                 <button 
                    disabled={loading}
                    type="submit"
                    className="w-full mt-4 bg-indigo-500 text-white rounded-2xl py-4 flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/20 group hover:-translate-y-1"
                 >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>Verify Authorization <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                 </button>
              </form>
           </div>
           
           <p className="text-center mt-8 text-[9px] font-bold text-slate-600 uppercase tracking-widest">
              Unauthorized access attempts will be logged and reported.
           </p>
       </div>
    </div>
  );
}
