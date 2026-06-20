'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Key, ShieldCheck, Mail, ArrowRight, EyeOff, Eye, RefreshCw, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export const ForgotPasswordFlow = () => {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [contact, setContact] = useState('');
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [showPassword, setShowPassword] = useState(false);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1000);
  };

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to login or show success (handle later)
      window.location.href = `/${locale}/login`;
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="w-full">
      {/* STEP 1: Enter Email/Phone */}
      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-surface-container-high mb-6 border border-white/5 shadow-2xl relative group">
              <div className="absolute inset-0 bg-primary-container/20 blur-xl rounded-full scale-110 group-hover:bg-primary-container/30 transition-all"></div>
              <Key className="w-8 h-8 text-primary-container relative z-10" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white italic mb-3">
              {t('forgot_password_title')}
            </h2>
            <p className="text-slate-400 text-base font-medium leading-relaxed max-w-sm mx-auto">
              {t('forgot_password_subtitle')}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleStep1Submit}>
            <div className="space-y-2 group">
              <label className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 ml-5 block">
                {t('phone')}
              </label>
              <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-container transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  className="w-full bg-[#13172D] border-none pl-14 pr-6 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
                  placeholder={t('phone_placeholder')}
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>
            </div>
            <button 
              className="w-full py-5 rounded-highly-rounded btn-gradient transition-all duration-500 text-lg text-white font-bold tracking-tight active:scale-[0.98] relative overflow-hidden group mt-4 shadow-2xl shadow-primary-container/20" 
              type="submit"
              disabled={isLoading}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? t('loading') : t('send_code_btn')}
                {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </button>
          </form>

          <div className="mt-10 text-center space-y-4">
            <p className="text-slate-400 font-medium">
              {t('remember_password')}{' '}
              <Link href={`/${locale}/login`} className="text-primary-container font-bold hover:text-white transition-colors ml-1">
                {t('login_btn')}
              </Link>
            </p>
            <div>
              <Link href={`/${locale}/login`} className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500 hover:text-white transition-colors inline-flex items-center justify-center gap-1 group">
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                {t('back_to_login')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Enter OTP */}
      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-surface-container-high mb-6 border border-white/5 shadow-2xl relative group">
              <div className="absolute inset-0 bg-primary-container/20 blur-xl rounded-full scale-110 group-hover:bg-primary-container/30 transition-all"></div>
              <ShieldCheck className="w-8 h-8 text-primary-container relative z-10" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white italic mb-3">
              {t('verification_title')}
            </h2>
            <p className="text-slate-400 text-base font-medium leading-relaxed max-w-sm mx-auto">
              {t('verification_subtitle')}
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleStep2Submit}>
            <div className="flex justify-between gap-2 md:gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  placeholder="•"
                  className="w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold bg-[#13172D] border border-white/10 rounded-2xl !text-white focus:ring-2 focus:ring-primary-container focus:outline-none transition-all focus:bg-surface-container-high placeholder:text-slate-600"
                  required
                />
              ))}
            </div>
            <button 
              className="w-full py-5 rounded-highly-rounded btn-gradient transition-all duration-500 text-lg text-white font-bold tracking-tight active:scale-[0.98] relative overflow-hidden group mt-4 shadow-2xl shadow-primary-container/20" 
              type="submit"
              disabled={isLoading}
            >
              <span className="relative z-10">
                {isLoading ? t('loading') : t('confirm_btn')}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-slate-400">
              {t('code_not_received')}{' '}
              <button className="text-primary-container font-bold hover:text-white transition-colors ml-1 focus:outline-none">
                {t('resend_code')}
              </button>
            </p>
          </div>
          
          <div className="mt-8 text-center">
             <button 
               onClick={() => setStep(1)} 
               className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500 hover:text-white transition-colors inline-flex items-center justify-center gap-1 group"
             >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                {t('back_to_login')}
              </button>
          </div>
        </div>
      )}

      {/* STEP 3: New Password */}
      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-right-8 duration-500">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-primary-container/10 border border-primary-container/20 mb-6 relative group">
               <div className="absolute inset-0 bg-primary-container/20 blur-xl rounded-full scale-110 group-hover:bg-primary-container/30 transition-all"></div>
               <svg className="w-8 h-8 text-primary-container relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
               </svg>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white italic mb-3">
              {t('new_password_title')}
            </h2>
            <p className="text-slate-400 text-base font-medium leading-relaxed max-w-sm mx-auto">
              {t('new_password_subtitle')}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleStep3Submit}>
            {/* Password */}
            <div className="space-y-2 group">
              <label className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 ml-5 block">
                {t('new_password_label')}
              </label>
              <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
                <input 
                  className="w-full bg-[#13172D] border-none pl-6 pr-14 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
                  placeholder={t('password_placeholder')}
                  type={showPassword ? 'text' : 'password'}
                  required
                />
                <button 
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary-container transition-colors" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2 group">
              <label className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 ml-5 block">
                Parolni tasdiqlash
              </label>
              <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-container transition-colors">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <input 
                  className="w-full bg-[#13172D] border-none pl-14 pr-6 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
                  placeholder="••••••••"
                  type="password"
                  required
                />
              </div>
            </div>

            <div className="px-5 py-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <ShieldCheck className="w-4 h-4 text-primary-container" />
                <span>{t('password_requirement')}</span>
              </div>
            </div>

            <button 
              className="w-full py-5 rounded-highly-rounded btn-gradient transition-all duration-500 text-lg text-white font-bold tracking-tight active:scale-[0.98] relative overflow-hidden group mt-4 shadow-2xl shadow-primary-container/20" 
              type="submit"
              disabled={isLoading}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? t('loading') : t('update_password_btn')}
                {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </button>
          </form>

          <div className="mt-10 text-center">
            <Link href={`/${locale}/login`} className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500 hover:text-white transition-colors inline-flex items-center justify-center gap-1 group">
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              {t('back_to_login')}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
