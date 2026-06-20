'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Lock, CreditCard, HelpCircle, Receipt, TrendingUp } from 'lucide-react';

interface PaymentStepProps {
  onNext: () => void;
  isLoading: boolean;
}

export const PaymentStep = ({ onNext, isLoading }: PaymentStepProps) => {
  const t = useTranslations('Checkout');
  const [method, setMethod] = useState<'uzcard' | 'visa'>('uzcard');

  // Basic mock state for form fields to enable the next button
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const isFormValid = () => {
    if (method === 'uzcard') {
      return cardNumber.length > 0 && cardHolder.length > 0 && expiry.length > 0;
    }
    return cardNumber.length > 0 && cardHolder.length > 0 && expiry.length > 0 && cvv.length > 0;
  };

  const handleNext = () => {
    if (isFormValid() && !isLoading) {
      onNext();
    }
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
      {/* Header */}
      <header className="w-full flex justify-between items-center px-12 h-20 bg-surface-container-low/80 backdrop-blur-lg shadow-[0_40px_40px_-10px_rgba(99,91,255,0.08)] z-50 sticky top-0">
        <div className="text-2xl font-bold tracking-tighter text-white">{t('header_title')}</div>
        <div className="flex items-center gap-4 text-on-surface-variant font-label text-sm uppercase tracking-widest">
          <Lock className="w-4 h-4 text-primary-container fill-primary-container" />
          {t('secure_payment')}
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <div className="flex flex-col items-center flex-1">
              <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold mb-2">1</div>
              <span className="text-primary font-semibold text-sm">{t('step_payment_method')}</span>
            </div>
            <div className="h-1 bg-surface-container-highest flex-1 mx-4 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-1/2 bg-primary-container"></div>
            </div>
            <div className="flex flex-col items-center flex-1 opacity-50">
              <div className="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold mb-2">2</div>
              <span className="text-on-surface-variant font-semibold text-sm">{t('step_review')}</span>
            </div>
            <div className="h-1 bg-surface-container-highest flex-1 mx-4 rounded-full"></div>
            <div className="flex flex-col items-center flex-1 opacity-50">
              <div className="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold mb-2">3</div>
              <span className="text-on-surface-variant font-semibold text-sm">{t('step_success')}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            {/* Payment Method Tabs */}
            <section className="bg-surface-container-low rounded-xl p-6 shadow-[0_40px_40px_-10px_rgba(99,91,255,0.08)]">
              <h2 className="font-headline text-2xl font-semibold mb-6">{t('select_payment_method')}</h2>
              
              <div className="flex gap-4 mb-8">
                <button 
                  onClick={() => setMethod('uzcard')}
                  className={`flex-1 py-4 px-6 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    method === 'uzcard' 
                      ? 'bg-primary-container/10 border-2 border-primary-container text-primary shadow-[0_0_20px_rgba(99,91,255,0.15)] font-bold' 
                      : 'bg-surface-container-highest border border-outline-variant/15 text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  UZCARD / HUMO
                </button>
                <button 
                  onClick={() => setMethod('visa')}
                  className={`flex-1 py-4 px-6 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    method === 'visa' 
                      ? 'bg-primary-container/10 border-2 border-primary-container text-primary shadow-[0_0_20px_rgba(99,91,255,0.15)] font-bold' 
                      : 'bg-surface-container-highest border border-outline-variant/15 text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  <CreditCard className="w-5 h-5 fill-current" />
                  VISA / MC
                </button>
              </div>

              {/* Dynamic Form */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-2">{t('card_number')}</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-surface-container-lowest text-on-surface font-body text-lg py-4 pl-12 pr-4 rounded-xl border-none focus:ring-0 focus:border-b-2 focus:border-primary-container transition-all placeholder-on-surface-variant/50" 
                      placeholder={t('card_number_placeholder')} 
                    />
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-label text-on-surface-variant mb-2">{t('card_holder')}</label>
                  <input 
                    type="text" 
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className="w-full bg-surface-container-lowest text-on-surface font-body text-lg py-4 px-4 rounded-xl border-none focus:ring-0 focus:border-b-2 focus:border-primary-container transition-all placeholder-on-surface-variant/50 uppercase" 
                    placeholder={t('card_holder_placeholder')} 
                  />
                </div>
                
                <div className="flex gap-6">
                  <div className="flex-1">
                    <label className="block text-sm font-label text-on-surface-variant mb-2">{t('expiry_date')}</label>
                    <input 
                      type="text" 
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full bg-surface-container-lowest text-on-surface font-body text-lg py-4 px-4 rounded-xl border-none focus:ring-0 focus:border-b-2 focus:border-primary-container transition-all placeholder-on-surface-variant/50" 
                      placeholder={method === 'visa' ? t('expiry_date_placeholder_visa') : t('expiry_date_placeholder')} 
                    />
                  </div>
                  
                  {method === 'visa' && (
                    <div className="flex-1">
                      <label className="block text-sm font-label text-on-surface-variant mb-2">{t('cvv')}</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          className="w-full bg-surface-container-lowest text-on-surface font-body text-lg py-4 px-4 rounded-xl border-none focus:ring-0 focus:border-b-2 focus:border-primary-container transition-all placeholder-on-surface-variant/50" 
                          placeholder={t('cvv_placeholder')} 
                        />
                        <HelpCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5 cursor-help" title={t('cvv_help')} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Order Summary */}
          <aside className="w-full lg:w-96">
            <div className="bg-surface-container-high rounded-xl p-6 sticky top-28 shadow-[0_40px_40px_-10px_rgba(99,91,255,0.08)] border border-outline-variant/15">
              <h3 className="font-headline text-lg font-medium mb-6 flex items-center gap-2">
                <Receipt className="text-primary-container w-5 h-5" />
                {t('order_summary')}
              </h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center bg-surface-container-lowest p-4 rounded-lg">
                  <div>
                    <div className="text-sm text-on-surface-variant font-label uppercase tracking-wider mb-1">{t('challenge_level')}</div>
                    <div className="font-bold text-lg text-white">{t('account_10k')}</div>
                  </div>
                  <TrendingUp className="text-tertiary-fixed w-6 h-6" />
                </div>
              </div>
              
              <div className="space-y-3 text-base text-on-surface-variant mb-6">
                <div className="flex justify-between">
                  <span>{t('price')}</span>
                  <span className="text-white font-medium">$20.00</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('platform_fee')}</span>
                  <span className="text-white font-medium">$0.00</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-8 bg-surface-container-low p-4 rounded-lg border-l-4 border-tertiary-fixed">
                <span className="font-headline text-lg font-medium text-white">{t('total')}</span>
                <span className="font-headline text-2xl font-bold text-tertiary-fixed">$20.00</span>
              </div>
              
              <button 
                onClick={handleNext}
                disabled={!isFormValid() || isLoading}
                className="w-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-[#000000] font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(201,255,53,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? t('loading') : `$20.00 ${t('pay_button')}`}
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
