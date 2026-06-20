import { useTranslations } from 'next-intl';
import { AtSign, Phone, Send } from 'lucide-react';

export const Support = () => {
  const t = useTranslations('Landing.support');

  return (
    <section className="py-32 bg-surface-container-lowest" id="support">
      <div className="section-container opacity-0 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="reveal">
            <h2 className="text-5xl md:text-6xl font-black mb-8 italic text-white uppercase leading-none">
              {t('title_prefix')} <br />
              <span className="text-primary">{t('title_suffix')}</span>
            </h2>
            <p className="text-on-surface-variant text-xl font-medium mb-12 max-w-lg">
              {t('desc')}
            </p>
            
            <div className="space-y-10">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center group-hover:bg-primary transition-all shadow-lg">
                  <AtSign className="text-primary w-8 h-8 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">{t('email_label')}</p>
                  <p className="font-black text-xl text-white">institutional@tradingexcellence.uz</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center group-hover:bg-tertiary transition-all shadow-lg">
                  <Phone className="text-tertiary w-8 h-8 group-hover:text-on-tertiary" />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">{t('phone_label')}</p>
                  <p className="font-black text-xl text-white">+998 71 123 45 67</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal flex flex-col gap-8" style={{ animationDelay: '0.2s' }}>
            <div className="glass-card p-12 rounded-[2.5rem] border-2 border-primary/20 flex flex-col items-center text-center group hover:border-primary transition-all duration-500 shadow-2xl shadow-primary/5">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <Send className="w-10 h-10 text-primary drop-shadow-[0_0_15px_rgba(99,91,255,0.4)]" />
              </div>
              <h3 className="text-3xl font-black text-white italic uppercase tracking-tight mb-4">
                {t('telegram')}
              </h3>
              <p className="text-on-surface-variant text-lg font-medium mb-10">
                {t('telegram_desc')}
              </p>
              <a 
                href={`https://t.me/${t('telegram_link').replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-6 rounded-full bg-primary font-black text-[13px] uppercase tracking-[0.2em] text-white hover:brightness-110 shadow-xl shadow-primary/20 transition-all active:scale-95 text-center"
              >
                {t('telegram_link')}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
