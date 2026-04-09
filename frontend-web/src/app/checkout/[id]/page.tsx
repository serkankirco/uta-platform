'use client';

import { Bell, Search, LayoutDashboard, FileBadge, ShieldCheck, CheckCircle2, ChevronRight, ArrowLeft, CreditCard, Landmark, Truck, ShieldAlert, BadgeCheck, FileText, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const [bid, setBid] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'TRANSFER'>('CARD');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    async function loadBid() {
      try {
        const res = await fetch('/api/bids');
        const data = await res.json();
        if (data.success && data.data) {
          const found = data.data.find((b: any) => b.id.toLowerCase() === (params.id as string).toLowerCase());
          setBid(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadBid();
  }, [params.id]);

  async function handlePayment() {
    setIsProcessing(true);
    // Mock payment processing
    setTimeout(async () => {
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bidId: bid.id,
            postId: bid.postId,
            buyerId: bid.post.companyId, // Basitleştirilmiş: ilanı açan buyer
            sellerId: bid.companyId,
            amount: bid.counterAmount || bid.amount,
            currency: bid.currency,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setOrderSuccess(true);
        }
      } catch (err) {
        alert('Ödeme sırasında bir hata oluştu.');
      } finally {
        setIsProcessing(false);
      }
    }, 2000);
  }

  if (loading) return <div className="flex justify-center py-32"><div className="w-10 h-10 border-4 border-[#0141a0] border-t-transparent rounded-full animate-spin"></div></div>;
  if (!bid) return <div className="text-center py-32">Teklif bulunamadı.</div>;

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700">
         <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-8 scale-110">
            <BadgeCheck className="w-12 h-12" />
         </div>
         <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Ödeme Tamamlandı!</h1>
         <p className="text-xl text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
            Siparişiniz başarıyla oluşturuldu ve satıcıya iletildi. Ürünleriniz hazırlık aşamasına alındı.
         </p>
         <div className="flex gap-4">
            <button onClick={() => router.push('/')} className="px-8 py-3.5 bg-[#0141a0] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800">
               Ana Sayfaya Dön
            </button>
            <button className="px-8 py-3.5 border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2">
               <Download className="w-4 h-4" />
               E-Faturayı İndir
            </button>
         </div>
      </div>
    );
  }

  const finalAmount = bid.counterAmount || bid.amount;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
      <header className="h-20 bg-white border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-20">
          <div className="flex gap-4 items-center">
             <button onClick={() => router.back()} className="p-2 hover:bg-gray-50 rounded-full text-gray-500 transition-colors">
               <ArrowLeft className="w-5 h-5" />
             </button>
             <h1 className="text-xl font-bold text-gray-800">Güvenli Ödeme ve Onay</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
             <ShieldCheck className="w-4 h-4" /> U.T.A Güvencesindesiniz
          </div>
      </header>

      <main className="max-w-6xl mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left: Forms */}
        <div className="lg:col-span-2 space-y-8">
           
           <section className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <CreditCard className="w-5 h-5 text-gray-400" /> Ödeme Yöntemi Seçin
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <button 
                   onClick={() => setPaymentMethod('CARD')}
                   className={`p-6 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'CARD' ? 'border-[#0141a0] bg-blue-50/30' : 'border-gray-100 hover:border-gray-200'}`}
                 >
                    <div className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center mb-4 text-gray-400">
                       <CreditCard className={`w-5 h-5 ${paymentMethod === 'CARD' ? 'text-[#0141a0]' : ''}`} />
                    </div>
                    <div className="font-bold text-gray-900">Kredi / Banka Kartı</div>
                    <div className="text-xs text-gray-500 mt-1">Tek Çekim veya Taksit</div>
                 </button>

                 <button 
                   onClick={() => setPaymentMethod('TRANSFER')}
                   className={`p-6 rounded-2xl border-2 transition-all text-left ${paymentMethod === 'TRANSFER' ? 'border-[#0141a0] bg-blue-50/30' : 'border-gray-100 hover:border-gray-200'}`}
                 >
                    <div className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center mb-4 text-gray-400">
                       <Landmark className={`w-5 h-5 ${paymentMethod === 'TRANSFER' ? 'text-[#0141a0]' : ''}`} />
                    </div>
                    <div className="font-bold text-gray-900">Havale / EFT</div>
                    <div className="text-xs text-gray-500 mt-1">Ertesi İş Günü Onay</div>
                 </button>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                 {paymentMethod === 'CARD' ? (
                    <div className="grid grid-cols-1 gap-4">
                       <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Kart Üzerindeki İsim</label>
                          <input type="text" placeholder="AD SOYAD" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-300" />
                       </div>
                       <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Kart Numarası</label>
                          <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-300" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                             <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Son Kullanma</label>
                             <input type="text" placeholder="AA / YY" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-300" />
                          </div>
                          <div className="space-y-1.5">
                             <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">CVC</label>
                             <input type="text" placeholder="123" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-300" />
                          </div>
                       </div>
                    </div>
                 ) : (
                    <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
                       <p className="text-sm text-blue-800 font-medium leading-relaxed">
                          Ödemenizi aşağıdaki IBAN numarasına "U.T.A-{bid.id.split('-')[0].toUpperCase()}" açıklamasıyla gönderiniz. Dekont kontrolünden sonra siparişiniz onaylanacaktır.
                       </p>
                       <div className="mt-4 p-4 bg-white rounded-xl border border-blue-100 font-mono text-sm text-[#0141a0]">
                          TR98 0006 2000 0001 2345 6789 01
                       </div>
                    </div>
                 )}
              </div>
           </section>

           <section className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
             <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                 <Truck className="w-5 h-5 text-gray-400" /> Sevkiyat Bilgileri
             </h2>
             <div className="grid grid-cols-1 gap-6">
                <div className="space-y-1.5 text-sm">
                   <strong>Alıcı Şirket:</strong> {bid.post?.company?.name || 'Şirket Verisi Yok'}
                </div>
                <div className="space-y-1.5">
                   <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Sevkiyat Adresi</label>
                   <textarea rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-300 transition-all resize-none" placeholder="Ürünlerin teslim edileceği tam adresi girin..."></textarea>
                </div>
             </div>
           </section>

        </div>

        {/* Right: Summary */}
        <div className="space-y-6">
           <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl sticky top-28">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6">Sipariş Özeti</h3>
              
              <div className="space-y-4 mb-8">
                 <div className="flex justify-between items-start">
                    <div className="text-sm text-gray-500 font-medium max-w-[120px] leading-tight">{bid.post?.title}</div>
                    <div className="font-bold text-gray-900 border-b-2 border-transparent">{bid.amount.toLocaleString('tr-TR')} {bid.currency}</div>
                 </div>
                 {bid.counterAmount && (
                    <div className="flex justify-between items-center text-blue-600 font-bold bg-blue-50 px-3 py-2 rounded-lg">
                       <div className="text-[10px] uppercase tracking-wider">Anlaşmalı Fiyat İndirimi</div>
                       <div className="text-sm">-{ (bid.amount - bid.counterAmount).toLocaleString('tr-TR') } {bid.currency}</div>
                    </div>
                 )}
                 <div className="flex justify-between text-sm">
                    <div className="text-gray-500">Kargo & Lojistik</div>
                    <div className="text-emerald-600 font-bold">Harici / Diğer</div>
                 </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                 <div className="flex justify-between items-end mb-8">
                    <div className="text-sm font-bold text-gray-900">TOPLAM</div>
                    <div className="text-right">
                       <div className="text-3xl font-black text-[#0141a0] tracking-tighter">
                          {finalAmount.toLocaleString('tr-TR')} <span className="text-lg">{bid.currency}</span>
                       </div>
                    </div>
                 </div>

                 <button 
                   onClick={handlePayment}
                   disabled={isProcessing}
                   className="w-full py-4 bg-[#0141a0] hover:bg-blue-800 disabled:opacity-70 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-3 mb-4 scale-100 hover:scale-[1.02] active:scale-[0.98]"
                 >
                    {isProcessing ? (
                       <span className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                       <ShieldCheck className="w-5 h-5" />
                    )}
                    {isProcessing ? 'İşleniyor...' : 'Ödemeyi Tamamla'}
                 </button>

                 <div className="flex items-center gap-2 justify-center text-[10px] text-gray-400 font-semibold uppercase tracking-widest bg-gray-50 py-2 rounded-lg">
                    <Lock className="w-3 h-3" /> 256-bit SSL Güvenli Ödeme
                 </div>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}

function Lock(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  )
}
