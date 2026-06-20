import { useTranslations } from 'next-intl';

export const Stats = () => {
  const t = useTranslations('Landing.hero.stats');

  return (
    <section className="border-y border-white/5 bg-surface-container-lowest/50 py-12" id="stats">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center lg:text-left">
            <p className="text-3xl md:text-4xl font-black text-white mb-1">5,000+</p>
            <p className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest">{t('traders')}</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-3xl md:text-4xl font-black text-white mb-1">$12.5M+</p>
            <p className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest">{t('payouts')}</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-3xl md:text-4xl font-black text-white mb-1">150+</p>
            <p className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest">{t('countries')}</p>
          </div>
          <div className="text-center lg:text-left">
            <p className="text-3xl md:text-4xl font-black text-white mb-1">4.9/5</p>
            <p className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest">{t('rating')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
