'use client';

import { Rocket, Gauge, Folder, ArrowRight, BookOpen, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { useState } from 'react';
import { AccountCard } from '@/components/dashboard/accounts/AccountCard';

export default function AccountsPage() {
  const t = useTranslations('Dashboard.accounts');
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState<'active' | 'inactive' | 'breached'>('active');

  const mockAccounts = [
    {
      id: 'acc-1',
      type: '$10,000 Challenge',
      platform: 'Mybox',
      login: '6501923',
      password: 'mypassword123',
      balance: 10050.50,
      status: 'active' as const,
      createdAt: '24 Aprel, 2026',
    }
  ];

  const filteredAccounts = mockAccounts.filter(acc => acc.status === activeTab);

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-surface-container-high to-primary-container/40 rounded-3xl p-8 md:p-10 border border-white/5 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
            {t('welcome_title')}
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg">
            {t('welcome_subtitle')}
          </p>
        </div>
        {/* Decorative blur */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-container/20 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Quick Actions */}
        <div className="lg:col-span-8 flex flex-col sm:flex-row gap-6">
          {/* Free Trial Card */}
          <div className="flex-1 bg-surface-container-low rounded-3xl p-8 border border-white/5 flex flex-col">
            <div className="w-12 h-12 bg-surface-container-high rounded-2xl flex items-center justify-center mb-6">
              <Gauge className="text-on-surface-variant w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{t('free_trial')}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-1">
              {t('free_trial_desc')}
            </p>
            <button 
              disabled
              className="w-full sm:w-auto bg-surface-container-high/50 text-white/30 font-bold py-3.5 px-6 rounded-xl cursor-not-allowed border border-white/5"
            >
              {t('start_trial')}
            </button>
          </div>

          {/* Start Challenge Card */}
          <div className="flex-1 bg-gradient-to-br from-[#7B61FF] to-[#4C42E9] rounded-3xl p-8 flex flex-col relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm relative z-10">
              <Rocket className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{t('start_challenge')}</h3>
            <p className="text-white/80 text-sm leading-relaxed mb-8 flex-1 relative z-10">
              {t('start_challenge_desc')}
            </p>
            <Link 
              href={`/${locale}/checkout`}
              className="w-full sm:w-auto bg-tertiary-fixed hover:bg-tertiary text-surface-dim font-bold py-3.5 px-6 rounded-xl transition-all relative z-10 shadow-lg text-center"
            >
              {t('choose_challenge')}
            </Link>
          </div>
        </div>

        {/* Right Column: Quick Links */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest pl-2">{t('quick_links')}</p>
          
          <Link href={`/${locale}/dashboard/rules`} className="bg-surface-container-low hover:bg-surface-container-high transition-colors p-5 rounded-2xl border border-white/5 flex items-center gap-4 group">
            <div className="w-10 h-10 bg-surface-container-high rounded-xl flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
              <BookOpen className="w-5 h-5 text-on-surface-variant group-hover:text-primary-container transition-colors" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-white">{t('trading_rules')}</h4>
              <p className="text-[10px] text-on-surface-variant mt-0.5">{t('guidelines_limits')}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:text-white transition-colors" />
          </Link>
          
          <Link href={`/${locale}/dashboard/help`} className="bg-surface-container-low hover:bg-surface-container-high transition-colors p-5 rounded-2xl border border-white/5 flex items-center gap-4 group">
            <div className="w-10 h-10 bg-surface-container-high rounded-xl flex items-center justify-center group-hover:bg-tertiary-fixed/20 transition-colors">
              <HelpCircle className="w-5 h-5 text-tertiary-fixed" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-white">{t('help_center')}</h4>
              <p className="text-[10px] text-on-surface-variant mt-0.5">{t('faq_video')}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:text-white transition-colors" />
          </Link>
        </div>
      </div>

      {/* Accounts Tabs Area */}
      <div className="bg-surface-container-low rounded-3xl p-8 border border-white/5 min-h-[400px] flex flex-col">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <h2 className="text-2xl font-bold text-white">{t('accounts_title')}</h2>
          
          {/* Tabs */}
          <div className="flex bg-surface-container-lowest p-1 rounded-xl border border-surface-container-high w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('active')}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'active' ? 'bg-primary-container text-white font-bold shadow-sm' : 'text-on-surface-variant hover:text-white'}`}
            >
              {t('tab_active')}
            </button>
            <button 
              onClick={() => setActiveTab('inactive')}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'inactive' ? 'bg-primary-container text-white font-bold shadow-sm' : 'text-on-surface-variant hover:text-white'}`}
            >
              {t('tab_inactive')}
            </button>
            <button 
              onClick={() => setActiveTab('breached')}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${activeTab === 'breached' ? 'bg-primary-container text-white font-bold shadow-sm' : 'text-on-surface-variant hover:text-white'}`}
            >
              {t('tab_breach')}
            </button>
          </div>
        </div>

        {filteredAccounts.length > 0 ? (
          <div className="flex flex-col gap-4">
            {filteredAccounts.map(account => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto opacity-80 mt-10">
            <Folder className="w-20 h-20 text-surface-container-highest mb-6" />
            <h3 className="text-xl font-bold text-white mb-3">{t('no_data')}</h3>
            <p className="text-sm text-on-surface-variant mb-8">
              {t('no_data_desc')}
            </p>
            <button className="text-white font-bold flex items-center gap-2 hover:text-primary-container transition-colors">
              {t('new_account')} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
