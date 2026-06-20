'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Mail, Lock, User, Eye, EyeOff, ShieldCheck, Globe, Headphones, ArrowRight } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  type: 'login' | 'register' | 'forgot-password';
}

export const AuthLayout = ({ children, type }: AuthLayoutProps) => {
  const t = useTranslations('Auth');
  const commonT = useTranslations('Common');
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 pointer-events-none">
        <Link href="/" className="pointer-events-auto group">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center shadow-lg shadow-primary-container/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-sm italic">TE</span>
            </div>
            <span className="text-xl font-black tracking-tighter text-white italic group-hover:text-primary-container transition-colors">TRADING EXCELLENCE</span>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 pointer-events-auto">
          <div className="flex items-center gap-3 px-5 py-2 bg-surface-container-low/50 backdrop-blur-md rounded-full border border-white/5">
            <ShieldCheck className="w-4 h-4 text-tertiary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Verified Secure</span>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row">
        {/* Left Side: Visual Experience */}
        {type !== 'forgot-password' && (
          <section className="relative w-full md:w-1/2 hidden md:flex flex-col items-center justify-center overflow-hidden bg-surface-container-lowest border-r border-white/5">
            <div className="absolute inset-0 z-0">
              <img 
                alt="Futuristic high-tech trading portal" 
                className="w-full h-full object-cover opacity-40 mix-blend-lighten" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQYIoTc0CGZ9OtZHNge-F-WVYZ0kvqfq4e9nriXXjv93QZ6mNVUg-42y_cd42XZGT6t4LNBbDPsQSzBn4tlZdyMCCn-hXRBzMfoyoBOgjfsPFiwadbv0TbHcof7VUpdw1fq_P2kHgHz00lMBhKSIPeY0idkLFoHxApU0bGGtlM4Rw1h28efaYQvGnKdY2lpwp-gZ2mqZtEJ19CFCI7xr9jVZ6VJJ6k3H1T8pqLGeUtDoxJc5XU_eHorCmmGm9inHmnwRjiEUzbyQ0"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary-container/10"></div>
            </div>
            
            <div className="relative z-10 px-12 lg:px-24 w-full max-w-2xl py-20">
              <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-12 italic">
                {t('layout.welcome_prefix')} <span className="text-primary-container drop-shadow-[0_0_30px_rgba(99,91,255,0.4)]">{t('layout.welcome_highlight')}</span> <br /> {t('layout.welcome_suffix')}
              </h1>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl bg-surface-container-high/80 backdrop-blur-md text-primary-container group-hover:scale-110 group-hover:bg-primary-container group-hover:text-white transition-all duration-500 border border-white/5 shadow-xl">
                    <Globe className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide italic">{t('layout.feature1_title')}</h3>
                    <p className="text-slate-400 text-base font-medium leading-relaxed">{t('layout.feature1_desc')}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl bg-surface-container-high/80 backdrop-blur-md text-tertiary group-hover:scale-110 group-hover:bg-tertiary group-hover:text-on-tertiary transition-all duration-500 border border-white/5 shadow-xl">
                    <Headphones className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide italic">{t('layout.feature2_title')}</h3>
                    <p className="text-slate-400 text-base font-medium leading-relaxed">{t('layout.feature2_desc')}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl bg-surface-container-high/80 backdrop-blur-md text-secondary group-hover:scale-110 group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-500 border border-white/5 shadow-xl">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide italic">{t('layout.feature3_title')}</h3>
                    <p className="text-slate-400 text-base font-medium leading-relaxed">{t('layout.feature3_desc')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end opacity-40">
              <div className="flex gap-3">
                <div className={`h-1.5 w-12 rounded-full transition-all duration-500 ${type === 'login' ? 'bg-primary-container' : 'bg-white/10'}`}></div>
                <div className={`h-1.5 w-12 rounded-full transition-all duration-500 ${type === 'register' ? 'bg-primary-container' : 'bg-white/10'}`}></div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse shadow-[0_0_10px_rgba(201,255,53,0.5)]"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('layout.system_status')}</span>
              </div>
            </div>
          </section>
        )}

        {/* Right Side: Form Content */}
        <section className={`flex flex-col items-center justify-center px-6 py-32 lg:px-24 bg-surface relative overflow-y-auto ${type === 'forgot-password' ? 'w-full' : 'w-full md:w-1/2'}`}>
          <div className="w-full max-w-lg">
            {/* Dual Tab Navigation - Hidden for forgot password flow */}
            {type !== 'forgot-password' && (
              <div className="mb-12">
                <div className="flex p-2 bg-surface-container-high/50 backdrop-blur-2xl rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden">
                  <Link 
                    href={`/${locale}/login`}
                    className={`flex-1 py-5 px-8 rounded-[1.75rem] text-[13px] font-black uppercase tracking-[0.15em] text-center transition-all duration-500 z-10 ${
                      type === 'login' ? 'bg-white text-background shadow-xl' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {t('login_btn')}
                  </Link>
                  <Link 
                    href={`/${locale}/register`}
                    className={`flex-1 py-5 px-8 rounded-[1.75rem] text-[13px] font-black uppercase tracking-[0.15em] text-center transition-all duration-500 z-10 ${
                      type === 'register' ? 'bg-white text-background shadow-xl' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {t('register_btn')}
                  </Link>
                </div>
              </div>
            )}

            {children}
            
            {/* Trust Indicators Mobile Only */}
            <div className="mt-20 md:hidden flex justify-center gap-10 opacity-30">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Secure</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <footer className="w-full py-10 bg-surface-container-lowest/80 backdrop-blur-md border-t border-white/5 flex flex-col md:flex-row justify-between items-center px-12 gap-8">
        <p className="text-[10px] uppercase tracking-[0.25em] text-white/20 font-black">
          © {new Date().getFullYear()} Trading Excellence. {useTranslations('Landing.footer')('rights')}
        </p>
        <div className="flex gap-12">
          {['privacy', 'terms'].map((item) => (
            <Link 
              key={item}
              href={`/${item}`} 
              className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-primary transition-all font-black"
            >
              {useTranslations('Landing.footer.nav')(item as any)}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
};
