'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { User, BadgeCheck, Shield, CheckCircle2, ChevronDown, Check, Globe, Pencil } from 'lucide-react';

const LANGUAGES = [
  { code: 'uz', label: "O'zbek tili", flagSrc: 'https://flagcdn.com/w40/uz.png', nativeName: "O'zbekcha" },
  { code: 'ru', label: 'Русский',     flagSrc: 'https://flagcdn.com/w40/ru.png', nativeName: 'Русский язык' },
];

function LanguageDropdown({ label }: { label: string }) {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const currentLang = LANGUAGES.find(l => l.code === locale) || LANGUAGES[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const switchLanguage = (newLocale: string) => {
    if (newLocale === locale) { setIsOpen(false); return; }
    const parts = window.location.pathname.split('/');
    if (parts.length > 1 && (parts[1] === 'uz' || parts[1] === 'ru')) parts[1] = newLocale;
    else parts.splice(1, 0, newLocale);
    window.location.href = parts.join('/') + window.location.hash;
  };

  return (
    <div className="relative w-full max-w-xs" ref={ref}>
      <button
        onClick={() => setIsOpen(p => !p)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border transition-all duration-200 outline-none
          ${isOpen
            ? 'bg-surface-container-high border-primary-container shadow-[0_0_0_3px_rgba(99,91,255,0.18)]'
            : 'bg-surface-container-highest border-surface-container-high hover:border-primary/40 hover:bg-surface-container-high'}`}
      >
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={currentLang.flagSrc} alt={currentLang.code} className="w-6 h-4 rounded object-cover" />
          <div className="text-left">
            <p className="text-sm font-bold text-white leading-tight">{currentLang.label}</p>
            <p className="text-[11px] text-on-surface-variant leading-tight mt-0.5">{currentLang.nativeName}</p>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-on-surface-variant transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-container' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-surface-container-low border border-surface-container-high rounded-2xl shadow-2xl overflow-hidden z-50"
          style={{ animation: 'langFadeIn 0.18s ease forwards' }}>
          {LANGUAGES.map((lang, idx) => {
            const isActive = lang.code === locale;
            return (
              <button key={lang.code} onClick={() => switchLanguage(lang.code)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 transition-all duration-150 outline-none
                  ${idx !== 0 ? 'border-t border-surface-container-high' : ''}
                  ${isActive ? 'bg-primary/10 cursor-default' : 'hover:bg-surface-container-high cursor-pointer'}`}
              >
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={lang.flagSrc} alt={lang.code} className="w-6 h-4 rounded object-cover flex-shrink-0" />
                  <div className="text-left">
                    <p className={`text-sm font-bold leading-tight ${isActive ? 'text-primary-container' : 'text-white'}`}>{lang.label}</p>
                    <p className="text-[11px] text-on-surface-variant leading-tight mt-0.5">{lang.nativeName}</p>
                  </div>
                </div>
                {isActive && (
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary-container/20">
                    <Check className="w-3 h-3 text-primary-container" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
      <style>{`@keyframes langFadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

/* Editable field — pencil icon that reveals an inline input on click */
function EditableField({ label, value, verified }: { label: string; value: string; verified?: boolean }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (editing) inputRef.current?.focus(); }, [editing]);

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-outline tracking-wider uppercase">{label}</label>
      <div className={`bg-surface-container-lowest text-on-surface px-3 py-3 rounded-lg flex items-center gap-2 border-b-2 transition-colors ${editing ? 'border-primary' : 'border-transparent'}`}>
        {editing ? (
          <input
            ref={inputRef}
            value={val}
            onChange={e => setVal(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') setEditing(false); }}
            className="flex-1 bg-transparent text-sm text-white outline-none"
          />
        ) : (
          <span className="flex-1 text-sm">{val}</span>
        )}

        {verified ? (
          /* verified email — just show badge, no edit */
          <BadgeCheck className="text-[#c9ff35] w-5 h-5 flex-shrink-0" />
        ) : (
          <button
            onClick={() => setEditing(e => !e)}
            title="Edit"
            className={`flex-shrink-0 p-1 rounded-md transition-colors ${editing ? 'text-primary bg-primary/10' : 'text-on-surface-variant hover:text-primary hover:bg-primary/10'}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const t = useTranslations('Dashboard.settings');

  return (
    <div className="w-full flex flex-col gap-8 max-w-5xl">
      <header className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight text-on-surface mb-2">{t('title')}</h1>
        <p className="text-on-surface-variant text-sm">{t('subtitle')}</p>
      </header>

      {/* Profile Section */}
      <section className="bg-surface-container-low rounded-xl p-6 lg:p-8 backdrop-blur-xl border border-outline-variant/15 flex flex-col gap-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary-container/10 to-transparent pointer-events-none" />
        <h3 className="text-xl font-semibold text-on-surface flex items-center gap-2 relative z-10">
          <User className="text-primary w-6 h-6" /> {t('profile.title')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          <EditableField label={t('profile.full_name')} value="Alisher Usmanov" />
          <EditableField label={t('profile.email')} value="alisher.u@example.com" verified />
          {/* Phone — read-only */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-outline tracking-wider uppercase">{t('profile.phone')}</label>
            <div className="bg-surface-container-lowest text-on-surface px-3 py-3 rounded-lg flex items-center gap-2 border-b-2 border-transparent">
              <span className="flex-1 text-sm">+998 90 123 45 67</span>
              <span title={t('profile.phone_locked')} className="flex-shrink-0 p-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-on-surface-variant/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="bg-surface-container-low rounded-xl p-6 lg:p-8 backdrop-blur-xl border border-outline-variant/15 flex flex-col gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-error/5 to-transparent pointer-events-none" />
        <h3 className="text-xl font-semibold text-on-surface flex items-center gap-2 relative z-10">
          <Shield className="text-error w-6 h-6" /> {t('security.title')}
        </h3>
        <div className="flex flex-col gap-6 relative z-10">
          {/* Change Password */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-surface-container-highest rounded-lg gap-4">
            <div>
              <h4 className="text-sm font-medium text-on-surface">{t('security.change_password')}</h4>
              <p className="text-xs text-on-surface-variant mt-1">{t('security.last_changed')}</p>
            </div>
            <button className="bg-surface-container-low border border-outline-variant/30 text-on-surface px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-surface-container transition-colors w-full md:w-auto">
              {t('security.update')}
            </button>
          </div>

          {/* 2FA */}
          <div className="flex items-center justify-between p-4 bg-surface-container-highest rounded-lg">
            <div>
              <h4 className="text-sm font-medium text-on-surface flex items-center gap-2">
                {t('security.twofa')} <CheckCircle2 className="text-[#c9ff35] w-4 h-4" />
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">{t('security.protected')}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input defaultChecked className="sr-only peer" type="checkbox" />
              <div className="w-11 h-6 bg-surface-container-low rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#635bff]" />
            </label>
          </div>
        </div>
      </section>

      {/* Platform Settings — Language */}
      <section className="bg-surface-container-low rounded-xl p-6 lg:p-8 backdrop-blur-xl border border-outline-variant/15 flex flex-col gap-6 relative overflow-hidden">
        <h3 className="text-xl font-semibold text-on-surface flex items-center gap-2 relative z-10">
          <Globe className="text-primary-container w-6 h-6" /> {t('platform.title')}
        </h3>
        <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
          <div className="w-full md:w-1/3">
            <h4 className="text-base font-bold text-white mb-2">{t('platform.lang_label')}</h4>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              {t('platform.lang_desc')}
            </p>
          </div>
          <div className="w-full md:w-2/3 flex flex-col gap-2">
            <label className="text-xs font-semibold text-outline tracking-wider uppercase">
              {t('platform.interface_lang')}
            </label>
            <LanguageDropdown label={t('platform.interface_lang')} />
            <p className="text-[11px] text-on-surface-variant/60 mt-1">
              {t('platform.reload_note')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
