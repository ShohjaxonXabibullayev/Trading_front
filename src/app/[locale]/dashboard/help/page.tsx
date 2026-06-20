'use client';

import { useTranslations } from 'next-intl';
import { HelpCircle, Send, AtSign, Phone, ArrowLeft, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function HelpPage() {
  const t = useTranslations('Dashboard.accounts.help');
  const locale = useLocale();

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <div className="flex items-center gap-4">
        <Link 
          href={`/${locale}/dashboard`}
          className="w-10 h-10 rounded-xl bg-surface-container-low border border-white/5 flex items-center justify-center text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t('title')}</h1>
          <p className="text-on-surface-variant text-sm mt-1">{t('desc')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Cards */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary-container" />
            {t('contact_us')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5 hover:border-primary-container/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center mb-4 group-hover:bg-primary-container/20 transition-colors">
                <AtSign className="w-6 h-6 text-primary-container" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">{t('email_title')}</h3>
              <p className="text-xs text-on-surface-variant break-all">institutional@tradingexcellence.uz</p>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/5 hover:border-tertiary-fixed/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/10 flex items-center justify-center mb-4 group-hover:bg-tertiary-fixed/20 transition-colors">
                <Phone className="w-6 h-6 text-tertiary-fixed" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">{t('phone_title')}</h3>
              <p className="text-xs text-on-surface-variant">+998 71 123 45 67</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1E2540] to-[#13172D] p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Send className="w-32 h-32 text-primary-container" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center mb-8 shadow-lg shadow-primary-container/20">
                <Send className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('telegram_title')}</h3>
              <p className="text-on-surface-variant text-base mb-8 max-w-md">
                {t('telegram_desc')}
              </p>
              <a 
                href="https://t.me/trading_support_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary-container text-white font-bold text-sm hover:brightness-110 transition-all shadow-xl shadow-primary-container/10"
              >
                @trading_support_bot
              </a>
            </div>
          </div>
        </div>

        {/* FAQ Preview or Secondary Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-white/5 flex flex-col h-full">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center mb-8">
              <HelpCircle className="w-8 h-8 text-on-surface-variant" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">FAQ & Ma'lumotlar</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8">
              Eng ko'p so'raladigan savollar va platformadan foydalanish bo'yicha video-qo'llanmalarni ko'rish uchun asosiy yordam markazimizga o'ting.
            </p>
            <button className="w-full py-4 bg-surface-container-high hover:bg-surface-container-highest text-white font-bold rounded-xl text-sm transition-all mt-auto">
              Barcha savollarni ko'rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
