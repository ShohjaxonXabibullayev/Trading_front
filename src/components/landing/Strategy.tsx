import { useTranslations } from 'next-intl';
import { UserPlus, Award, Zap } from 'lucide-react';

export const Strategy = () => {
  const t = useTranslations('Landing.strategy');

  return (
    <section className="py-32 bg-background" id="rules">
      <div className="section-container">
        <div className="flex flex-col items-center text-center mb-24 reveal">
          <h2 className="text-[10px] font-black tracking-[0.6em] text-primary mb-6 uppercase">{t('badge')}</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tight uppercase italic leading-none">{t('title')}</h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 relative reveal">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/5 -z-10"></div>
          
          {/* Step 1 */}
          <div className="group relative p-10 rounded-2xl bg-surface-container-low transition-all duration-500 border border-white/5 hover:border-primary/30 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-all duration-500">
              <UserPlus className="w-8 h-8 text-primary group-hover:text-white" />
            </div>
            <span className="text-[10px] font-black text-primary mb-4 uppercase tracking-[0.3em]">QADAM 01</span>
            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter italic">{t('steps.1.title')}</h4>
            <p className="text-on-surface-variant text-base font-medium leading-relaxed">{t('steps.1.desc')}</p>
          </div>

          {/* Step 2 */}
          <div className="group relative p-10 rounded-2xl bg-surface-container-low transition-all duration-500 border border-white/5 hover:border-white/30 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white transition-all duration-500">
              <Award className="w-8 h-8 text-white/60 group-hover:text-background" />
            </div>
            <span className="text-[10px] font-black text-white/40 mb-4 uppercase tracking-[0.3em]">QADAM 02</span>
            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter italic">{t('steps.2.title')}</h4>
            <p className="text-on-surface-variant text-base font-medium leading-relaxed">{t('steps.2.desc')}</p>
          </div>

          {/* Step 3 */}
          <div className="group relative p-10 rounded-2xl bg-surface-container-low transition-all duration-500 border border-white/5 hover:border-tertiary/30 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-tertiary/10 flex items-center justify-center mb-8 group-hover:bg-tertiary transition-all duration-500">
              <Zap className="w-8 h-8 text-tertiary group-hover:text-on-tertiary" />
            </div>
            <span className="text-[10px] font-black text-tertiary mb-4 uppercase tracking-[0.3em]">QADAM 03</span>
            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter italic">{t('steps.3.title')}</h4>
            <p className="text-on-surface-variant text-base font-medium leading-relaxed">{t('steps.3.desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
