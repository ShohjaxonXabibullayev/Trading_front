'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { LiveTicker } from './LiveTicker';
import { TradingDashboard3D } from './TradingDashboard3D';

export const Hero = () => {
  const t = useTranslations('Landing.hero');

  // Trigger hero reveal shortly after mount (it's always in viewport)
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('#hero .reveal').forEach((el) => {
        el.classList.add('revealed');
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center pt-36 pb-20 overflow-hidden" id="hero">
      <LiveTicker />
      <div className="absolute inset-0 hero-gradient -z-10 opacity-60"></div>

      {/* Decorative background orbs */}
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-secondary/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

        {/* ── Left Content ─────────────────── */}
        <div className="reveal">
          <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-primary-fixed-dim text-[10px] font-bold tracking-widest uppercase mb-7 cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,91,255,0.8)] animate-pulse"></span>
            {t('badge')}
          </span>

          <h1 className="text-4xl md:text-5xl xl:text-[54px] font-black leading-[1.1] tracking-tighter mb-6 italic text-white uppercase">
            {t('title_part1')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#a78bfa] to-secondary pr-3">
              {t('title_part2')}
            </span>
          </h1>

          <p className="text-on-surface-variant text-base md:text-lg mb-10 max-w-lg leading-relaxed">
            {t('subtitle')}
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#competitions"
              className="bg-tertiary text-on-tertiary px-8 py-4 rounded-full font-black text-[13px] uppercase tracking-widest cta-glow active:scale-95 transition-all hover:scale-105 inline-block text-center"
            >
              {t('cta_primary')}
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 opacity-30">
            {['METATRADER 5', 'TRADINGVIEW', 'CTRADER'].map((name) => (
              <span key={name} className="text-[11px] font-black tracking-widest text-white uppercase">{name}</span>
            ))}
          </div>
        </div>

        {/* ── Right: 3D Live Dashboard ──────── */}
        <div className="reveal reveal-delay-2">
          <TradingDashboard3D />
        </div>
      </div>
    </section>
  );
};
