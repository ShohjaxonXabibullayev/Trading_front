'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { X, Check, ArrowRight, Timer, LockKeyhole } from 'lucide-react';

interface VerificationStepProps {
  onCancel: () => void;
  onVerify: (code: string) => void;
  isLoading: boolean;
}

export const VerificationStep = ({ onCancel, onVerify, isLoading }: VerificationStepProps) => {
  const t = useTranslations('Checkout');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(59);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  const handleInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const fullCode = code.join('');
    if (fullCode.length === 6 && !isLoading) {
      onVerify(fullCode);
    }
  };

  const handleResend = () => {
    setTimeLeft(59);
    // Simulate resend API call
  };

  return (
    <div className="bg-background text-white font-body min-h-[calc(100vh-80px)] flex flex-col antialiased selection:bg-tertiary-fixed selection:text-black">
      {/* Minimal Header */}
      <header className="w-full px-8 py-6 flex items-center justify-between z-10 relative">
        <div className="text-xl font-extrabold tracking-tighter text-white font-headline uppercase flex items-center gap-2">
          <span className="w-2 h-6 bg-tertiary-fixed inline-block skew-x-[-15deg]"></span>
          TRADE ARCHIVE
        </div>
        <button onClick={onCancel} className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
          <X className="w-5 h-5" />
          {t('cancel')}
        </button>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 pb-24 flex flex-col justify-center relative z-10">
        
        {/* Progress Indicator */}
        <div className="flex items-center w-full mb-16 px-2">
          {/* Step 1 */}
          <div className="flex flex-col items-start gap-2 flex-1 relative">
            <div className="flex items-center w-full">
              <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-white z-10 relative">
                <Check className="w-4 h-4" />
              </div>
              <div className="h-px bg-outline-variant/50 flex-1 mx-2"></div>
            </div>
            <span className="text-xs font-semibold text-gray-400 font-label uppercase tracking-wider">{t('cart')}</span>
          </div>
          
          {/* Step 2 */}
          <div className="flex flex-col items-start gap-2 flex-1 relative">
            <div className="flex items-center w-full">
              <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-white z-10 relative">
                <Check className="w-4 h-4" />
              </div>
              <div className="h-px bg-outline-variant/50 flex-1 mx-2"></div>
            </div>
            <span className="text-xs font-semibold text-gray-400 font-label uppercase tracking-wider">{t('details')}</span>
          </div>
          
          {/* Step 3 (Active) */}
          <div className="flex flex-col items-start gap-2 w-auto relative">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-tertiary-fixed/20 border border-tertiary-fixed flex items-center justify-center z-10 relative shadow-[0_0_15px_rgba(201,255,53,0.3)]">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed"></span>
              </div>
            </div>
            <span className="text-xs font-bold text-tertiary-fixed font-label uppercase tracking-wider">{t('confirmation')}</span>
          </div>
        </div>

        {/* Verification Card */}
        <div className="bg-surface-container/60 backdrop-blur-xl border border-outline-variant/30 p-12 rounded-xl relative overflow-hidden flex flex-col items-center text-center shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
          {/* Subtle Top Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-tertiary-fixed/60 blur-xl"></div>
          
          <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center mb-6 border border-outline-variant/30">
            <LockKeyhole className="text-white w-8 h-8" />
          </div>
          
          <h1 className="text-4xl font-bold font-headline mb-4 tracking-tight text-white">{t('enter_sms_code')}</h1>
          <p className="text-gray-300 text-lg mb-12 max-w-md leading-relaxed">
            {t('security_message', { phone: '+998 90 *** ** 67' })}
          </p>

          {/* OTP Inputs Area */}
          <div className="flex flex-col items-center w-full max-w-md mb-12">
            <div className="flex gap-3 sm:gap-5 mb-8 w-full justify-center" dir="ltr">
              {code.map((digit, index) => (
                <div key={index} className="flex items-center">
                  <input
                    ref={(el) => {
                        inputRefs.current[index] = el;
                    }}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInput(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    disabled={isLoading}
                    autoFocus={index === 0}
                    className={`w-12 h-16 sm:w-16 sm:h-20 bg-surface-container-lowest/80 text-center text-3xl font-bold font-headline rounded-lg border-b-2 focus:outline-none text-white shadow-inner transition-colors ${
                      digit ? 'border-tertiary-fixed' : 'border-outline-variant/40 focus:border-tertiary-fixed'
                    }`}
                  />
                  {index === 2 && (
                    <div className="w-2 h-16 sm:h-20 flex items-center justify-center mx-2 text-outline-variant">-</div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-center gap-6 w-full">
              <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
                <Timer className="w-4 h-4 text-tertiary-fixed" />
                <span className="text-base font-bold text-tertiary-fixed font-label">
                  00:{timeLeft.toString().padStart(2, '0')}
                </span>
              </div>
              <button 
                onClick={handleResend}
                disabled={timeLeft > 0 || isLoading}
                className={`text-base font-medium transition-colors underline underline-offset-4 ${
                  timeLeft > 0 ? 'text-gray-500 decoration-transparent cursor-not-allowed' : 'text-gray-300 hover:text-white decoration-outline-variant/60 hover:decoration-white'
                }`}
              >
                {t('resend_code')}
              </button>
            </div>
          </div>

          {/* Primary CTA */}
          <button 
            onClick={handleSubmit}
            disabled={code.join('').length !== 6 || isLoading}
            className="w-full max-w-sm py-4 bg-tertiary-fixed text-black font-extrabold font-headline rounded-xl text-lg tracking-wide hover:bg-tertiary transition-all shadow-[0_0_20px_rgba(201,255,53,0.15)] hover:shadow-[0_0_30px_rgba(201,255,53,0.3)] hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? t('loading') : t('confirm_and_pay')}
            {!isLoading && <ArrowRight className="w-6 h-6" />}
          </button>
        </div>

        {/* Ambient Background Blur */}
        <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary-container/5 blur-[120px] pointer-events-none z-0"></div>
      </main>
    </div>
  );
};
