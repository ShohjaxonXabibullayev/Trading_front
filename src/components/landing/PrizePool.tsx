import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Award, ShieldCheck, Star, Users } from 'lucide-react';

export const PrizePool = () => {
  const t = useTranslations('Landing.prizes');
  const locale = useLocale();

  return (
    <section className="py-32 bg-background relative overflow-hidden" id="prize-pool">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="section-container">
        <div className="flex flex-col items-center text-center mb-24 reveal">
          <h2 className="text-[10px] font-black tracking-[0.6em] text-tertiary mb-6 uppercase">{t('badge')}</h2>
          <h3 className="text-4xl md:text-7xl font-black text-white tracking-tight uppercase italic leading-none">
            {t('title_prefix')} <span className="text-primary">{t('title_suffix')}</span>
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-tertiary mt-8 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end reveal">
          {/* 2nd Place */}
          <div className="order-2 lg:order-1 glass-card p-10 rounded-3xl border-2 border-slate-400/50 flex flex-col items-center text-center group hover:scale-[1.02] transition-all duration-500">
            <div className="w-24 h-24 mb-8 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-400/20 blur-2xl rounded-full"></div>
              <ShieldCheck className="w-20 h-20 text-slate-300 drop-shadow-[0_0_15px_rgba(203,213,225,0.4)]" />
            </div>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">{t('labels.place2')}</p>
            <h4 className="text-4xl font-black text-white mb-6 italic">$3,000</h4>
            <div className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-white/60 text-[10px] font-black uppercase mb-1">{t('labels.account')}</p>
              <p className="text-xl font-black text-white">$50K Account</p>
            </div>
          </div>

          {/* 1st Place */}
          <div className="order-1 lg:order-2 glass-card p-12 rounded-[2.5rem] border-4 border-tertiary bg-gradient-to-b from-surface-container-highest/60 to-surface-container-low/60 flex flex-col items-center text-center relative z-20 scale-105 shadow-2xl shadow-tertiary/10 group hover:scale-[1.08] transition-all duration-500">
            <div className="absolute -top-6 bg-tertiary text-on-tertiary px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg">
              {t('labels.champion')}
            </div>
            <div className="w-32 h-32 mb-10 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-tertiary/20 blur-3xl rounded-full animate-pulse"></div>
              <Award className="w-28 h-28 text-tertiary drop-shadow-[0_0_20px_rgba(201,255,53,0.5)]" />
            </div>
            <p className="text-[11px] font-black text-tertiary uppercase tracking-widest mb-2 italic">
              {t('labels.place1')}
            </p>
            <h4 className="text-6xl font-black text-white mb-8 italic">$5,000</h4>
            <div className="w-full py-6 px-8 rounded-[2rem] bg-tertiary/10 border border-tertiary/20 backdrop-blur-md">
              <p className="text-tertiary text-[10px] font-black uppercase mb-1 tracking-widest">{t('labels.elite_account')}</p>
              <p className="text-3xl font-black text-white">$100K Account</p>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="order-3 lg:order-3 glass-card p-10 rounded-3xl border-2 border-orange-400/50 flex flex-col items-center text-center group hover:scale-[1.02] transition-all duration-500">
            <div className="w-24 h-24 mb-8 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-orange-400/20 blur-2xl rounded-full"></div>
              <Star className="w-20 h-20 text-orange-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.4)]" />
            </div>
            <p className="text-[11px] font-black text-orange-400/70 uppercase tracking-widest mb-2">{t('labels.place3')}</p>
            <h4 className="text-4xl font-black text-white mb-6 italic">$1,500</h4>
            <div className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-white/60 text-[10px] font-black uppercase mb-1">{t('labels.account')}</p>
              <p className="text-xl font-black text-white">$25K Account</p>
            </div>
          </div>
        </div>

        {/* 4-10 Places Strip */}
        <div className="mt-12 reveal">
          <div className="glass-card rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h5 className="text-xl font-black text-white uppercase italic">{t('labels.other')}</h5>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{t('labels.other_desc')}</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center md:text-right">
                <p className="text-2xl font-black text-tertiary">$500 <span className="text-sm font-normal text-white/40 italic">{t('labels.cash_label')}</span></p>
                <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">{t('labels.reward_label')}</p>
              </div>
              <div className="h-10 w-px bg-white/10 hidden md:block"></div>
              <div className="text-center md:text-right">
                <p className="text-2xl font-black text-white">$10K <span className="text-sm font-normal text-white/40 italic">{t('labels.account_label') || 'Account'}</span></p>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">{t('labels.chance')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex justify-center reveal">
          <Link href={`/${locale}/register`} className="bg-tertiary text-on-tertiary px-16 py-6 rounded-full font-black text-[14px] uppercase tracking-[0.2em] cta-glow active:scale-95 transition-all hover:scale-105 text-center">
            {t('btn')}
          </Link>
        </div>
      </div>
    </section>
  );
};
