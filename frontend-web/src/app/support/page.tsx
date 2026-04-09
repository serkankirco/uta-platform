'use client';

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  ChevronDown, 
  Mail, 
  MessageCircle, 
  Phone, 
  Home, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  Shield,
  LifeBuoy,
  ChevronRight,
  ArrowRight
} from "lucide-react";

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ticketStatus, setTicketStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS'>('IDLE');

  const faqs = [
    {
      q: "Ulusal Tedarik Ağı'na nasıl kayıt olabilirim?",
      a: "Ana sayfadaki 'Kayıt Ol' butona tıklayarak kurumsal bilgilerinizi (Vergi No, Şirket Adı, vb.) girerek hızlıca kayıt oluşturabilirsiniz. Kaydınız ekibimiz tarafından onaylandıktan sonra aktif olacaktır."
    },
    {
      q: "Tekliflerim diğer firmalar tarafından görülür mü?",
      a: "Hayır, verdiğiniz teklifler tamamen gizlidir. Sadece ilanı veren firma teklifinizi görebilir. Rekabet güvenliği için şeffaflık politikamız gereği teklif tutarları halka açık değildir."
    },
    {
      q: "Ödeme işlemleri platform üzerinden mi yapılıyor?",
      a: "Şu anki sürümde platformumuz alıcı ve satıcıyı buluşturma, teklif yönetimi ve güvenli iletişim sağlama odaklıdır. Ödeme ve lojistik süreçleri taraflar arasında mutabık kalınan yöntemlerle dışarıda tamamlanır."
    },
    {
      q: "Hesabım neden onaylanmadı?",
      a: "Firma bilgilerinizin eksik olması veya vergi levhası doğrulaması sırasında bir uyuşmazlık çıkması durumunda onay süreci gecikebilir. Destek bileti oluşturarak detaylı bilgi alabilirsiniz."
    }
  ];

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketStatus('SENDING');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setTicketStatus('SUCCESS');
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-[#f8fafc] font-sans selection:bg-blue-500/30">
      
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-[#2d3748] bg-[#0a0c10]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xl tracking-tighter shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
              UT
            </div>
            <span className="font-bold text-xl tracking-tight">Destek Merkezi</span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-[#94a3b8] hover:text-white transition-colors">
            <Home className="w-4 h-4" /> Ana Sayfaya Dön
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white to-[#94a3b8] bg-clip-text text-transparent">
            Size nasıl yardımcı olabiliriz?
          </h1>
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8] group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Soru, uygulama veya özellik ara..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161a22] border border-[#2d3748] rounded-2xl py-5 pl-14 pr-6 text-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-2xl shadow-black/20"
            />
          </div>
        </div>

        {/* Quick Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#161a22] p-8 rounded-3xl border border-[#2d3748] hover:border-blue-500/50 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Başlangıç Rehberi</h3>
            <p className="text-sm text-[#94a3b8] leading-relaxed">Platforma nasıl kayıt olunur ve ilk ilan nasıl verilir?</p>
            <div className="mt-4 flex items-center gap-2 text-blue-500 font-semibold text-sm">
              Devamını oku <ChevronRight className="w-4 h-4" />
            </div>
          </div>
          <div className="bg-[#161a22] p-8 rounded-3xl border border-[#2d3748] hover:border-blue-500/50 transition-all cursor-pointer group shadow-lg">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Güvenlik & Gizlilik</h3>
            <p className="text-sm text-[#94a3b8] leading-relaxed">Tekliflerinizin güvenliği ve firma gizliliği nasıl sağlanıyor?</p>
            <div className="mt-4 flex items-center gap-2 text-emerald-500 font-semibold text-sm">
              Detayları gör <ChevronRight className="w-4 h-4" />
            </div>
          </div>
          <div className="bg-[#161a22] p-8 rounded-3xl border border-[#2d3748] hover:border-blue-500/50 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Teknik Destek</h3>
            <p className="text-sm text-[#94a3b8] leading-relaxed">Hata bildirimleri ve sistemsel yardım için bize ulaşın.</p>
            <div className="mt-4 flex items-center gap-2 text-indigo-500 font-semibold text-sm">
              Bize ulaşın <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* FAQ Accordion */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold">Sıkça Sorulan Sorular</h2>
              <button className="text-sm text-blue-500 font-medium hover:underline">Tümünü gör</button>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#161a22] border border-[#2d3748] rounded-2xl overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#1e293b]/50 transition-colors"
                  >
                    <span className="font-semibold text-white">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#94a3b8] transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-blue-500' : ''}`} />
                  </button>
                  <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-40 pb-5' : 'max-h-0'}`}>
                    <p className="text-[#94a3b8] text-sm leading-relaxed border-t border-[#2d3748] pt-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form / Ticket */}
          <div className="lg:col-span-1">
            <div className="bg-[#161a22] border border-[#2d3748] rounded-3xl p-8 sticky top-24 shadow-2xl">
              {ticketStatus === 'SUCCESS' ? (
                <div className="text-center py-6 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 border border-green-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-green-400">Talebiniz Alındı!</h3>
                  <p className="text-sm text-[#94a3b8] mb-8 leading-relaxed">
                    Müşteri danışmanlarımız talebinizi inceleyip en kısa sürede kurumsal e-postanız üzerinden size geri dönüş sağlayacaktır.
                  </p>
                  <button 
                    onClick={() => setTicketStatus('IDLE')}
                    className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl font-semibold transition-all border border-[#2d3748]"
                  >
                    Yeni Talep Oluştur
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold mb-2">Hızlı Destek Bileti</h2>
                  <p className="text-sm text-[#94a3b8] mb-8 leading-relaxed">Aradığınızı bulamadınız mı? Bize doğrudan mesaj gönderin.</p>
                  
                  <form onSubmit={handleTicketSubmit} className="space-y-4">
                    <div className="space-y-2">
                       <input 
                         type="text" 
                         required
                         placeholder="Firma Adı" 
                         className="w-full bg-[#0a0c10] border border-[#2d3748] rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-[#475569]"
                       />
                    </div>
                    <div className="space-y-2">
                       <input 
                         type="email" 
                         required
                         placeholder="Kurumsal E-Posta" 
                         className="w-full bg-[#0a0c10] border border-[#2d3748] rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-[#475569]"
                       />
                    </div>
                    <div className="space-y-2">
                       <textarea 
                         rows={4}
                         required
                         placeholder="Sorununuzu veya talebinizi detaylandırın..." 
                         className="w-full bg-[#0a0c10] border border-[#2d3748] rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-[#475569] resize-none"
                       ></textarea>
                    </div>
                    <button 
                      type="submit"
                      disabled={ticketStatus === 'SENDING'}
                      className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group"
                    >
                      {ticketStatus === 'SENDING' ? (
                        <>Gönderiliyor...</>
                      ) : (
                        <>Talebi Gönder <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Footer Contact Info */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-[#2d3748]">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
               <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">E-Posta Desteği</h4>
              <p className="text-sm text-[#94a3b8]">destek@tedarikagi.com.tr</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
               <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Müşteri Hattı</h4>
              <p className="text-sm text-[#94a3b8]">0850 123 45 67 (Pzt-Cum)</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
               <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Hızlı Whatsapp</h4>
              <p className="text-sm text-[#94a3b8]">+90 555 123 45 67</p>
            </div>
          </div>
        </div>

      </main>

    </div>
  );
}
