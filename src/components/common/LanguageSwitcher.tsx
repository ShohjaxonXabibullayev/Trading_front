'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { ChevronDown } from 'lucide-react';

const languages = [
  { code: 'uz', label: 'UZ', flag: 'https://flagcdn.com/w40/uz.png' },
  { code: 'ru', label: 'RU', flag: 'https://flagcdn.com/w40/ru.png' }
];

export const LanguageSwitcher = () => {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === locale) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const switchLanguage = (newLocale: string) => {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }
    
    const currentPath = window.location.pathname;
    const parts = currentPath.split('/');
    if (parts.length > 1 && (parts[1] === 'uz' || parts[1] === 'ru')) {
      parts[1] = newLocale;
    } else {
      parts.splice(1, 0, newLocale);
    }
    
    // Maintain hash if any
    const newPath = (parts.join('/') || '/') + window.location.hash;
    window.location.href = newPath;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:bg-white/5 px-2 py-1.5 rounded-lg transition-colors outline-none"
      >
        <img src={currentLang.flag} alt={currentLang.code} className="w-5 h-5 rounded-full object-cover" />
        <span className="text-[13px] font-bold text-white uppercase tracking-wider">{currentLang.label}</span>
        <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-32 bg-[#0d112a] border border-white/10 rounded-xl shadow-2xl overflow-hidden py-2 z-50 animate-fadeInUp">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => switchLanguage(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors outline-none ${locale === lang.code ? 'bg-primary/10' : ''}`}
            >
              <img src={lang.flag} alt={lang.code} className="w-5 h-5 rounded-full object-cover" />
              <span className={`text-[13px] font-bold uppercase tracking-wider ${locale === lang.code ? 'text-primary' : 'text-white/80'}`}>
                {lang.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
