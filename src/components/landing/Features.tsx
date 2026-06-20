import { useTranslations } from 'next-intl';

export const Features = () => {
  const t = useTranslations('Landing.features');

  return (
    <section className="py-32 bg-surface-container-lowest relative overflow-hidden" id="features">
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="reveal">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10 italic text-white uppercase leading-none">
              {t('title_prefix')} <br />
              <span className="text-primary">{t('title_suffix')}</span>
            </h2>
            <p className="text-on-surface-variant text-xl leading-relaxed mb-10 font-medium max-w-lg">
              {t('description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 mt-12">
              <div className="p-8 rounded-2xl glass-card border-l-2 border-primary flex-1 hover:bg-white/5 transition-colors">
                <p className="text-4xl font-black text-white mb-2">MT5</p>
                <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest">{t('item1')}</p>
              </div>
              <div className="p-8 rounded-2xl glass-card border-l-2 border-tertiary flex-1 hover:bg-white/5 transition-colors">
                <p className="text-4xl font-black text-white mb-2">{t('item2')}</p>
                <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest">{t('item2_desc')}</p>
              </div>
            </div>
          </div>
          
          <div className="relative reveal" style={{ animationDelay: '0.3s' }}>
            <div className="aspect-square rounded-3xl overflow-hidden glass-card p-4 group border border-white/10 shadow-2xl">
              <img 
                alt="Digital Hub" 
                className="w-full h-full object-cover rounded-2xl transition-all duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLB1EwtvgJv9tK4NZh2YITHrsAEy5crEIYLSxbr3q8AB5N4WP62fgvn3caodnQ5yGC5ZCYyHzkeKBtXUlBmqLrP9dhQ2AMQYe8gurpRq7JecWVcdRBt9Uluj48MSCN3VnU-6BoGB9fvaKu6YozpCoO-Zu9Ep0fFWRiOiqzaUPWk6ycrE_AvfGeuNt2ec6pIv2Rv2kGHrZdD-r3OB85zzlt4kUHSsGrrnMhjLYbbzbbuXWgTLREGPWQo5RdAUr_3N7poN5rTtBIQjQ" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
