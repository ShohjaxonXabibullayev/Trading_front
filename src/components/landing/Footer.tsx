import { useTranslations } from 'next-intl';

export const Footer = () => {
  const t = useTranslations('Landing.footer');

  return (
    <footer className="bg-[#080c25] w-full pt-32 pb-12 border-t border-white/5">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <div className="text-2xl font-black text-white italic uppercase tracking-tighter mb-6">
                TRADING <span className="text-primary">EXCELLENCE</span>
              </div>
              <p className="text-on-surface-variant text-[13px] font-medium leading-relaxed max-w-sm">
                {t('desc')}
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">{t('platform')}</h4>
            <ul className="space-y-4 text-on-surface-variant text-sm">
              <li><a href="#competitions" className="hover:text-primary transition-colors">{t('nav.competitions')}</a></li>
              <li><a href="#prize-pool" className="hover:text-primary transition-colors">{t('nav.prizes')}</a></li>
              <li className="text-on-surface-variant/50">{t('nav.ratings')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">{t('legal')}</h4>
            <ul className="space-y-4 text-on-surface-variant text-sm">
              <li><a href="#rules" className="hover:text-primary transition-colors">{t('nav.rules')}</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">{t('nav.privacy')}</a></li>
              <li><a href="#support" className="hover:text-primary transition-colors">{t('nav.terms')}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-bold">
          <p>© {new Date().getFullYear()} Trading Excellence. {t('rights')}</p>
        </div>
      </div>
    </footer>
  );
};
