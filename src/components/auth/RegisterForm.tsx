'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export const RegisterForm = () => {
  const t = useTranslations('Auth');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API registration call then redirect to checkout
    setTimeout(() => {
      setIsLoading(false);
      router.push('/checkout');
    }, 1500);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {/* Full Name */}
      <div className="space-y-2 group">
        <label className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 ml-5 block">
          {t('full_name')}
        </label>
        <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-container transition-colors">
            <User className="w-5 h-5" />
          </div>
          <input 
            className="w-full bg-[#13172D] border-none pl-14 pr-6 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
            placeholder={t('full_name_placeholder')}
            type="text"
            required
          />
        </div>
      </div>

      {/* Email or Phone */}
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
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-2 group">
        <label className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 ml-5 block">
          {t('password')}
        </label>
        <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-container transition-colors">
            <Lock className="w-5 h-5" />
          </div>
          <input 
            className="w-full bg-[#13172D] border-none pl-14 pr-14 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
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
          {t('confirm_password')}
        </label>
        <div className="relative rounded-highly-rounded overflow-hidden bg-[#13172D] neon-border-focus transition-all duration-300 border border-white/10 hover:border-white/20">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-container transition-colors">
            <RefreshCw className="w-5 h-5" />
          </div>
          <input 
            className="w-full bg-[#13172D] border-none pl-14 pr-14 py-5 text-base !text-white placeholder:text-slate-600 focus:ring-0 focus:outline-none font-medium" 
            placeholder="••••••••"
            type="password"
            required
          />
        </div>
      </div>

      <button 
        className="w-full py-5 rounded-highly-rounded btn-gradient transition-all duration-500 text-lg text-white font-bold tracking-tight active:scale-[0.98] relative overflow-hidden group mt-8 shadow-2xl shadow-primary-container/20" 
        type="submit"
        disabled={isLoading}
      >
        <span className="relative z-10">
          {isLoading ? t('loading') : t('register_btn')}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
      </button>
    </form>
  );
};
