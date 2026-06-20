import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export const Competitions = () => {
  const t = useTranslations('Landing.competitions');
  const locale = useLocale();

  return (
    <section className="py-32 bg-surface-container-lowest" id="competitions">
      <div className="section-container reveal">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-6 italic text-white uppercase leading-none">
              {t('title_prefix')} <span className="text-primary">{t('title_suffix')}</span>
            </h2>
            <p className="text-on-surface-variant text-xl font-bold">
              {t('subtitle')}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Startup Cup - Coming Soon */}
          <div className="reveal glass-card rounded-3xl overflow-hidden flex flex-col group border-t-4 border-white/5 opacity-60 grayscale scale-95" style={{ animationDelay: '0.1s' }}>
            <div className="p-10 pb-0">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mb-2">Evaluation Phase</p>
                  <h3 className="text-3xl font-black italic text-white/40 uppercase">STARTUP CUP</h3>
                </div>
                <span className="bg-white/5 text-white/40 text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">{t('labels.coming_soon')}</span>
              </div>
              <div className="space-y-6 mb-12">
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">{t('labels.reg')}</span>
                  <span className="font-black text-white/20 text-lg">50,000 {t('labels.currency')}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">{t('labels.prize')}</span>
                  <span className="font-black text-white/20 text-lg">10,000,000 {t('labels.currency')}</span>
                </div>
              </div>
            </div>
            <div className="p-10 mt-auto">
              <button disabled className="w-full py-5 rounded-full bg-white/5 text-white/20 font-black text-[11px] uppercase tracking-widest cursor-not-allowed">
                {t('labels.coming_soon')}
              </button>
            </div>
          </div>

          {/* Elite Masters - ACTIVE & PROMINENT */}
          <div className="reveal glass-card rounded-[2.5rem] overflow-hidden flex flex-col group border-2 border-tertiary scale-110 relative z-20 shadow-2xl shadow-tertiary/20 bg-surface-container-low/80" style={{ animationDelay: '0.2s' }}>
            <div className="p-10 pb-0">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[10px] text-tertiary font-black uppercase tracking-[0.2em] mb-2">Master Series</p>
                  <h3 className="text-4xl font-black italic text-white uppercase">ELITE MASTERS</h3>
                </div>
                <span className="bg-tertiary text-on-tertiary text-[10px] font-black px-4 py-2 rounded-full shadow-[0_0_20px_rgba(201,255,53,0.4)] animate-pulse">{t('labels.popular')}</span>
              </div>
              <div className="space-y-8 mb-12">
                <div className="flex justify-between border-b border-white/10 pb-5">
                  <span className="text-white/40 text-[11px] font-black uppercase tracking-widest">{t('labels.reg')}</span>
                  <span className="font-black text-white text-2xl">250,000 {t('labels.currency')}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-5">
                  <span className="text-white/40 text-[11px] font-black uppercase tracking-widest">{t('labels.prize')}</span>
                  <span className="font-black text-tertiary text-2xl drop-shadow-[0_0_10px_rgba(201,255,53,0.3)]">50,000,000 {t('labels.currency')}</span>
                </div>
              </div>
            </div>
            <div className="p-10 mt-auto">
              <Link href={`/${locale}/register`} className="block w-full py-6 rounded-full bg-tertiary text-on-tertiary font-black text-[13px] uppercase tracking-[0.2em] hover:brightness-110 transition-all active:scale-95 text-center cta-glow">
                {t('btn_claim')}
              </Link>
             </div>
          </div>

          {/* Legendary Pro - Coming Soon */}
          <div className="reveal glass-card rounded-3xl overflow-hidden flex flex-col group border-t-4 border-white/5 opacity-60 grayscale scale-95" style={{ animationDelay: '0.3s' }}>
            <div className="p-10 pb-0">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mb-2">Institutional</p>
                  <h3 className="text-3xl font-black italic text-white/40 uppercase">LEGENDARY PRO</h3>
                </div>
                <span className="bg-white/5 text-white/40 text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">{t('labels.coming_soon')}</span>
              </div>
              <div className="space-y-6 mb-12">
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">{t('labels.reg')}</span>
                  <span className="font-black text-white/20 text-lg">1,000,000 {t('labels.currency')}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">{t('labels.prize')}</span>
                  <span className="font-black text-white/20 text-lg">250,000,000 {t('labels.currency')}</span>
                </div>
              </div>
            </div>
            <div className="p-10 mt-auto">
              <button disabled className="w-full py-5 rounded-full bg-white/5 text-white/20 font-black text-[11px] uppercase tracking-widest cursor-not-allowed">
                {t('labels.coming_soon')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
