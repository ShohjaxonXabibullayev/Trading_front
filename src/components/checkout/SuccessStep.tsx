'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { CheckCircle, Copy, ArrowRight } from 'lucide-react';

interface SuccessStepProps {
  onDashboard: () => void;
}

export const SuccessStep = ({ onDashboard }: SuccessStepProps) => {
  const t = useTranslations('Checkout');
  const router = useRouter();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-tertiary rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

      {/* Main Content Container */}
      <main className="w-full max-w-2xl relative z-10">
        <div className="bg-surface-container-high/60 backdrop-blur-md rounded-xl p-8 md:p-12 shadow-[0_0_40px_rgba(201,255,53,0.15)] flex flex-col items-center text-center">
          
          {/* Success Icon */}
          <div className="w-24 h-24 bg-surface-container-low rounded-full flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 rounded-full border-2 border-tertiary-fixed opacity-50"></div>
            <CheckCircle className="text-tertiary-fixed w-12 h-12" />
          </div>

          {/* Typography */}
          <h1 className="font-headline text-[2.5rem] font-bold text-on-surface mb-4 tracking-tight leading-tight">
            {t('success_title')}
          </h1>
          <p className="font-body text-base text-on-surface-variant mb-10 max-w-lg mx-auto">
            {t('success_subtitle', { account: '$10,000' })}
          </p>

          {/* Credentials Card */}
          <div className="w-full bg-surface-container-low rounded-xl p-6 mb-10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <h2 className="font-headline text-lg font-medium text-on-surface mb-6 text-left border-b border-outline-variant/30 pb-4">
              {t('account_details')}
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-label text-sm uppercase text-on-surface-variant tracking-wider">{t('login_label')}</span>
                <div className="flex items-center gap-2">
                  <span className="font-body font-semibold text-on-surface text-lg">481290</span>
                  <button onClick={() => handleCopy('481290')} aria-label="Nusxa olish" className="text-outline hover:text-primary transition-colors focus:outline-none">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="font-label text-sm uppercase text-on-surface-variant tracking-wider">{t('password_label')}</span>
                <div className="flex items-center gap-2">
                  <span className="font-body font-mono text-on-surface text-lg tracking-widest">**********</span>
                  <button onClick={() => handleCopy('dummy_password')} aria-label="Nusxa olish" className="text-outline hover:text-primary transition-colors focus:outline-none">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-2">
                <span className="font-label text-sm uppercase text-on-surface-variant tracking-wider">{t('server_label')}</span>
                <span className="font-body font-medium text-tertiary-fixed text-base flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse"></span>
                  Excellence-Live
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row w-full gap-4">
            <button 
              onClick={() => router.push('/')}
              className="flex-1 bg-tertiary-fixed text-black font-label text-sm uppercase tracking-widest font-bold py-4 px-6 rounded-lg transition-transform active:scale-[0.98] hover:brightness-110 flex justify-center items-center gap-2"
            >
              {t('start_trading')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={onDashboard}
              className="flex-1 bg-surface-container-high/60 backdrop-blur-md text-on-surface font-label text-sm uppercase tracking-widest font-bold py-4 px-6 rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-colors active:scale-[0.98]"
            >
              {t('go_to_dashboard')}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};
