'use client';

import { TrendingUp, CreditCard, ShieldCheck, Zap, Clock } from 'lucide-react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export default function PaymentsPage() {
  const t = useTranslations('Dashboard.payments');
  const locale = useLocale();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 max-w-[1440px]">
      
      {/* Left & Center Content */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-6 md:space-y-8">
        
        {/* Payment Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-primary-container shadow-sm flex flex-col justify-center">
            <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-3">{t('total_expenses')}</p>
            <h3 className="text-3xl font-black text-white mb-2">$120</h3>
            <p className="text-tertiary-fixed text-xs flex items-center gap-1 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              {t('vs_last_month')}
            </p>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-[#7B61FF] shadow-sm flex flex-col justify-center">
            <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-3">{t('active_challenges')}</p>
            <h3 className="text-3xl font-black text-white mb-2">1</h3>
            <p className="text-on-surface-variant text-xs font-medium">{t('next_payment')}</p>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-tertiary-fixed shadow-sm flex flex-col justify-center">
            <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-3">{t('success_rate')}</p>
            <h3 className="text-3xl font-black text-white mb-3">60%</h3>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
              <div className="bg-tertiary-fixed h-full rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </section>

        {/* Quick Buy Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-white">{t('quick_buy')}</h3>
            <Link href="#" className="text-[#635BFF] text-xs font-bold hover:underline tracking-wide">
              {t('view_all')}
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Standard — Coming Soon */}
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high flex flex-col opacity-60">
              <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest mb-4">Standard</p>
              <h4 className="text-2xl font-black text-white mb-6">$5,000 {t('account')}</h4>
              <div className="flex items-end gap-1 mb-8 flex-1">
                <span className="text-3xl font-black text-tertiary-fixed">$15</span>
              </div>
              <button disabled className="w-full py-3 border border-surface-container-highest text-on-surface-variant font-bold rounded-xl text-sm flex items-center justify-center gap-2 cursor-not-allowed">
                <Clock className="w-3.5 h-3.5" />
                {t('coming_soon')}
              </button>
            </div>
            
            {/* Popular — Active */}
            <div className="bg-surface-container-low p-8 rounded-3xl border border-[#635BFF] flex flex-col relative shadow-[0_0_20px_rgba(99,91,255,0.1)]">
              <p className="text-[#635BFF] text-[10px] font-black uppercase tracking-widest mb-4">Popular</p>
              <h4 className="text-2xl font-black text-white mb-6">$10,000 {t('account')}</h4>
              <div className="flex items-end gap-1 mb-8 flex-1">
                <span className="text-3xl font-black text-tertiary-fixed">$20</span>
              </div>
              <Link href={`/${locale}/checkout`} className="w-full py-3 bg-[#635BFF] text-white hover:bg-[#5249e6] font-bold rounded-xl transition-colors text-sm shadow-[0_4px_14px_0_rgba(99,91,255,0.39)] flex items-center justify-center">
                {t('buy')}
              </Link>
            </div>
            
            {/* Elite — Coming Soon */}
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high flex flex-col opacity-60">
              <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest mb-4">Elite</p>
              <h4 className="text-2xl font-black text-white mb-6">$25,000 {t('account')}</h4>
              <div className="flex items-end gap-1 mb-8 flex-1">
                <span className="text-3xl font-black text-tertiary-fixed">$50</span>
              </div>
              <button disabled className="w-full py-3 border border-surface-container-highest text-on-surface-variant font-bold rounded-xl text-sm flex items-center justify-center gap-2 cursor-not-allowed">
                <Clock className="w-3.5 h-3.5" />
                {t('coming_soon')}
              </button>
            </div>
          </div>
        </section>

        {/* Payment History Table */}
        <section className="bg-surface-container-low rounded-3xl overflow-hidden border border-surface-container-high">
          <div className="px-8 py-6 border-b border-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-lg font-black text-white">{t('history.title')}</h3>
            <div className="flex bg-surface-container-lowest p-1 rounded-xl">
              <button className="px-4 py-1.5 text-xs font-bold rounded-lg bg-surface-container-high text-white">{t('history.all')}</button>
              <button className="px-4 py-1.5 text-xs font-bold text-on-surface-variant hover:text-white transition-colors">{t('history.paid')}</button>
              <button className="px-4 py-1.5 text-xs font-bold text-on-surface-variant hover:text-white transition-colors">{t('history.rejected')}</button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-8 py-4 font-bold">{t('history.date')}</th>
                  <th className="px-8 py-4 font-bold">Challenge</th>
                  <th className="px-8 py-4 font-bold">{t('history.amount')}</th>
                  <th className="px-8 py-4 font-bold">{t('history.status')}</th>
                  <th className="px-8 py-4 font-bold">{t('history.method')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5 text-xs font-medium text-on-surface-variant">12 {t('month.feb')},<br/>2026</td>
                  <td className="px-8 py-5 text-sm font-bold text-white">$10K<br/>Challenge</td>
                  <td className="px-8 py-5 text-sm font-bold text-white">$20</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed"></span>
                      <span className="text-xs font-bold text-tertiary-fixed">{t('history.paid')}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      <CreditCard className="w-4 h-4" />
                      <span className="text-xs font-medium">Visa</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5 text-xs font-medium text-on-surface-variant">05 {t('month.jan')},<br/>2026</td>
                  <td className="px-8 py-5 text-sm font-bold text-white">$5K Challenge</td>
                  <td className="px-8 py-5 text-sm font-bold text-white">$15</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B]"></span>
                      <span className="text-xs font-bold text-[#FF6B6B]">{t('history.rejected')}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      <CreditCard className="w-4 h-4" />
                      <span className="text-xs font-medium">Uzcard</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Right Panel */}
      <div className="lg:col-span-4 xl:col-span-3 space-y-6 md:space-y-8">
        
        {/* Payment Methods */}
        <section className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high">
          <h4 className="text-[10px] font-bold mb-6 text-on-surface-variant uppercase tracking-widest">{t('methods.title')}</h4>
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="aspect-video bg-surface-container-lowest rounded-xl flex items-center justify-center border border-surface-container-high">
              <span className="text-xs font-black text-white tracking-widest">VISA</span>
            </div>
            <div className="aspect-video bg-surface-container-lowest rounded-xl flex items-center justify-center border border-surface-container-high">
              <div className="flex -space-x-1">
                <div className="w-4 h-4 rounded-full bg-[#EB001B] opacity-90"></div>
                <div className="w-4 h-4 rounded-full bg-[#F79E1B] opacity-90"></div>
              </div>
            </div>
            <div className="aspect-video bg-surface-container-lowest rounded-xl flex items-center justify-center border border-surface-container-high">
              <span className="text-[10px] font-black text-white tracking-widest">UZCARD</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex gap-4 p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high">
              <ShieldCheck className="w-5 h-5 text-tertiary-fixed mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white mb-0.5">{t('methods.secure')}</p>
                <p className="text-[10px] text-on-surface-variant">{t('methods.ssl')}</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-surface-container-lowest rounded-2xl border border-surface-container-high">
              <Zap className="w-5 h-5 text-[#635BFF] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white mb-0.5">{t('methods.fast')}</p>
                <p className="text-[10px] text-on-surface-variant">{t('methods.instant')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Instructions */}
        <section className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high">
          <h4 className="text-[10px] font-bold mb-6 text-on-surface-variant uppercase tracking-widest">{t('guide.title')}</h4>
          <div className="space-y-6">
            {([t('guide.step1'), t('guide.step2'), t('guide.step3'), t('guide.step4')] as string[]).map((step, i) => (
              <div key={i} className="flex gap-4 items-center">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#635BFF] text-white text-[10px] flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <p className={`text-xs ${i === 3 ? 'text-white font-bold' : 'text-on-surface-variant'}`}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Widget */}
        <section className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high">
          <h4 className="text-[10px] font-bold mb-6 text-on-surface-variant uppercase tracking-widest">{t('faq.title')}</h4>
          <div className="space-y-0">
            <details className="group border-b border-surface-container-high last:border-0">
              <summary className="flex items-center justify-between cursor-pointer py-4 text-xs font-semibold text-white outline-none">
                <span>{t('faq.q1')}</span>
                <span className="transition-transform group-open:rotate-180 text-on-surface-variant">↓</span>
              </summary>
              <div className="pb-4 text-[11px] text-on-surface-variant leading-relaxed">
                {t('faq.a1')}
              </div>
            </details>
            <details className="group border-b border-surface-container-high last:border-0">
              <summary className="flex items-center justify-between cursor-pointer py-4 text-xs font-semibold text-white outline-none">
                <span>{t('faq.q2')}</span>
                <span className="transition-transform group-open:rotate-180 text-on-surface-variant">↓</span>
              </summary>
              <div className="pb-4 text-[11px] text-on-surface-variant leading-relaxed">
                {t('faq.a2')}
              </div>
            </details>
            <details className="group border-b border-surface-container-high last:border-0">
              <summary className="flex items-center justify-between cursor-pointer py-4 text-xs font-semibold text-white outline-none">
                <span>{t('faq.q3')}</span>
                <span className="transition-transform group-open:rotate-180 text-on-surface-variant">↓</span>
              </summary>
              <div className="pb-4 text-[11px] text-on-surface-variant leading-relaxed">
                {t('faq.a3')}
              </div>
            </details>
          </div>
        </section>

      </div>
    </div>
  );
}
