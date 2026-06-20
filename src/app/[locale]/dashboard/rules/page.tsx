'use client';

import { useTranslations } from 'next-intl';
import { BookOpen, Target, Clock, Zap, ShieldCheck, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function RulesPage() {
  const t = useTranslations('Dashboard.accounts.rules');
  const locale = useLocale();

  const rules = [
    {
      icon: Target,
      title: t('profit_target'),
      desc: t('profit_target_desc'),
      value: '10%',
      color: 'text-primary-container bg-primary-container/10'
    },
    {
      icon: Calendar,
      title: t('min_days'),
      desc: t('min_days_desc'),
      value: '5 kun',
      color: 'text-tertiary-fixed bg-tertiary-fixed/10'
    },
    {
      icon: Zap,
      title: t('leverage'),
      desc: t('leverage_desc'),
      value: '1:100',
      color: 'text-orange-500 bg-orange-500/10'
    },
    {
      icon: ShieldCheck,
      title: t('trading_style'),
      desc: t('trading_style_desc'),
      value: 'Har qanday',
      color: 'text-green-500 bg-green-500/10'
    },
    {
      icon: Clock,
      title: t('payout_time'),
      desc: t('payout_time_desc'),
      value: '24 soat',
      color: 'text-blue-500 bg-blue-500/10'
    },
    {
      icon: BookOpen,
      title: t('weekend_holding'),
      desc: t('weekend_holding_desc'),
      value: 'Ruxsat etilgan',
      color: 'text-purple-500 bg-purple-500/10'
    }
  ];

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule, index) => (
          <div 
            key={index}
            className="bg-surface-container-low p-8 rounded-3xl border border-white/5 flex flex-col gap-6 hover:border-white/10 transition-colors shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${rule.color}`}>
                <rule.icon className="w-7 h-7" />
              </div>
              <span className="text-2xl font-black text-white">{rule.value}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{rule.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {rule.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
