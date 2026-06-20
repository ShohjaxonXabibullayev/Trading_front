import { useTranslations } from 'next-intl';
import { Shield, Wallet, Headset } from 'lucide-react';

export const Security = () => {
  const t = useTranslations('Landing.security');

  return (
    <section className="py-32 bg-[#080c25] relative overflow-hidden" id="rules-security">
      <div className="section-container opacity-0 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Visual Assets */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-[2rem] overflow-hidden group border border-white/10 bg-surface-container-low shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-tertiary/10"></div>
              <img alt="Secured Digital Vault 3D" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjyIYxngG5MrOokbuBcrlzDZ7adwwS3qDtVzz-PJaekfu2C4yyDM4wK5pjtwSlp7ttqhz-y5yyLcn3el0XE0UmMSEo0GotZstdgyvMz1YAUiHNLEC8FdP06kIkimaKUoRRRpD3CLIGqzbrRjyLWcBDnEdiFI1cV-QSuTW7VsHbWIMQR1op23uIefXpcbuETWk5jRMpe3eRiI8-ttdJ5KZh53XZhXNQ4fxMyWsSVnWCmG6UL_50HTPWoKvNuy7YTyJjtjmBv_wwEvo" />
              
              <div className="absolute bottom-10 right-10 lg:-right-4 glass-card p-10 rounded-3xl border border-white/20 bg-[#0d112a]/95 backdrop-blur-3xl shadow-[0_0_50px_rgba(99,91,255,0.15)] z-20">
                <div className="flex flex-col items-center">
                  <p className="text-[64px] font-black text-tertiary italic leading-none mb-2 tracking-tighter neon-breathing">
                    {t('badge_title')}
                  </p>
                  <p className="text-[10px] font-black text-white uppercase tracking-[0.3em]">
                    {t('badge_desc')}
                  </p>
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[100px] rounded-full"></div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter italic uppercase leading-none">
              {t('title_prefix')} <br />
              <span className="text-primary">{t('title_suffix')}</span>
            </h2>
            <p className="text-white text-lg font-semibold leading-relaxed mb-12 max-w-xl opacity-90">
              {t('subtitle')}
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-all duration-400 shadow-lg">
                  <Shield className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white font-black text-xl uppercase italic tracking-tight">{t('items.1.title')}</h4>
                  <p className="text-white/70 text-base font-medium">{t('items.1.desc')}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-400 shadow-lg">
                  <Wallet className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white font-black text-xl uppercase italic tracking-tight">{t('items.2.title')}</h4>
                  <p className="text-white/70 text-base font-medium">{t('items.2.desc')}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-400 shadow-lg">
                  <Headset className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white font-black text-xl uppercase italic tracking-tight">{t('items.3.title')}</h4>
                  <p className="text-white/70 text-base font-medium">{t('items.3.desc')}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
