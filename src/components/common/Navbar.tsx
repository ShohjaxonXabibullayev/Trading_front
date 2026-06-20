'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';
import { usePathname } from 'next/navigation';

export const Navbar = () => {
  const t = useTranslations('Common');
  const locale = useLocale();
  const [activeSection, setActiveSection] = useState('hero');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      // Mapping section IDs to navItem IDs
      const sectionToNavMap: Record<string, string> = {
        'hero': 'hero',
        'stats': 'hero',
        'features': 'hero',
        'rules': 'rules',
        'rules-security': 'rules',
        'competitions': 'competitions',
        'prize-pool': 'prize-pool',
        'faq': 'faq'
      };

      const sections = Object.keys(sectionToNavMap);
      const scrollPosition = window.scrollY + 250; 

      let currentNavId = 'hero';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            currentNavId = sectionToNavMap[section];
          }
        }
      }
      
      if (window.scrollY < 100) {
        currentNavId = 'hero';
      }

      setActiveSection(currentNavId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide Navbar on authentication, checkout, and dashboard pages during client-side navigation
  if (pathname.includes('/login') || 
      pathname.includes('/register') || 
      pathname.includes('/forgot-password') || 
      pathname.includes('/checkout') ||
      pathname.includes('/dashboard')) {
    return null;
  }

  const navItems = [
    { id: 'hero', label: t('nav.home') },
    { id: 'rules', label: t('nav.rules') },
    { id: 'competitions', label: t('nav.competitions') },
    { id: 'prize-pool', label: t('nav.prizes') },
    { id: 'faq', label: t('nav.faq') },
  ];

  return (
    <nav className="fixed top-[40px] w-full z-50 bg-[#080c25]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-6 xl:px-16 flex justify-between items-center h-20">
        
        {/* Logo */}
        <div className="text-xl font-black tracking-tighter text-white flex items-center gap-2.5">
          <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white text-sm">TE</span>
          </div>
          <span className="hidden sm:block">
            TRADING <span className="text-primary-fixed-dim">EXCELLENCE</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              className={`relative py-6 text-[12px] font-bold tracking-wide uppercase transition-colors duration-300 group flex items-center ${activeSection === item.id ? 'text-white' : 'text-white/60 hover:text-white'}`}
            >
              <span className="relative py-1">
                {item.label}
                {/* Active Indicator & Hover Indicator - Positioned directly under text */}
                <span 
                  className={`absolute -bottom-1 left-0 w-full h-[2px] rounded-full transition-all duration-300 transform origin-left
                    ${activeSection === item.id 
                      ? 'bg-primary shadow-[0_0_10px_rgba(99,91,255,0.8)] opacity-100 scale-x-100' 
                      : 'bg-white/20 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }`}
                ></span>
              </span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          
          <Link href={`/${locale}/login`} className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-primary/50 text-white text-[12px] font-black tracking-widest uppercase hover:bg-primary/10 transition-all">
            {t('login')}
          </Link>
          
          <Link href={`/${locale}/register`} className="bg-tertiary text-on-tertiary px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-wider hover:brightness-105 active:scale-95 duration-200 transition-all cta-glow">
            {t('register')}
          </Link>
        </div>

      </div>
    </nav>
  );
};
