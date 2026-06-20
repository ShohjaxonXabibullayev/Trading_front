'use client';

import { useState } from 'react';
import { Copy, Check, Eye, EyeOff, ShieldCheck, Wallet, Calendar, MonitorPlay } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface AccountCardProps {
  account: {
    id: string;
    type: string;
    platform: string;
    login: string;
    password: string;
    balance: number;
    status: 'active' | 'inactive' | 'breached';
    createdAt: string;
  };
}

export const AccountCard = ({ account }: AccountCardProps) => {
  const t = useTranslations('Dashboard.accounts.details');
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const statusColors = {
    active: 'text-tertiary-fixed bg-tertiary-fixed/10 border-tertiary-fixed/20',
    inactive: 'text-on-surface-variant bg-surface-container-high border-white/10',
    breached: 'text-red-500 bg-red-500/10 border-red-500/20',
  };

  const statusLabels = {
    active: 'Faol',
    inactive: 'Faol emas',
    breached: 'Qoidabuzar',
  };

  return (
    <div className="bg-surface-container-low rounded-2xl border border-white/5 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-white/10 transition-colors shadow-lg shadow-black/20">
      
      {/* Left side: Platform & General Info */}
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1E2540] to-[#13172D] border border-white/10 flex items-center justify-center shadow-inner">
          <MonitorPlay className="w-7 h-7 text-primary-container" />
        </div>
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h4 className="text-lg font-bold text-white">{account.platform} <span className="text-on-surface-variant text-sm font-medium">({account.type})</span></h4>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[account.status]}`}>
              {statusLabels[account.status]}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <Wallet className="w-4 h-4" />
              <span className="font-medium">${account.balance.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{account.createdAt}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Credentials */}
      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto bg-surface-container-highest/50 p-3 rounded-xl border border-white/5">
        {/* Login */}
        <div className="flex items-center gap-3 bg-surface-container-lowest px-4 py-2.5 rounded-lg border border-white/5 flex-1 md:flex-none justify-between">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">{t('login')}</p>
            <p className="text-sm font-medium text-white tracking-wide">{account.login}</p>
          </div>
          <button 
            onClick={() => handleCopy(account.login, 'login')}
            className="p-1.5 text-on-surface-variant hover:text-white transition-colors rounded-md hover:bg-surface-container-highest"
            title={t('copy')}
          >
            {copiedField === 'login' ? <Check className="w-4 h-4 text-tertiary-fixed" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Password */}
        <div className="flex items-center gap-3 bg-surface-container-lowest px-4 py-2.5 rounded-lg border border-white/5 flex-1 md:flex-none justify-between">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">{t('password')}</p>
            <p className="text-sm font-medium text-white tracking-wide font-mono">
              {showPassword ? account.password : '••••••••'}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setShowPassword(!showPassword)}
              className="p-1.5 text-on-surface-variant hover:text-white transition-colors rounded-md hover:bg-surface-container-highest"
              title={t('reveal')}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => handleCopy(account.password, 'password')}
              className="p-1.5 text-on-surface-variant hover:text-white transition-colors rounded-md hover:bg-surface-container-highest"
              title={t('copy')}
            >
              {copiedField === 'password' ? <Check className="w-4 h-4 text-tertiary-fixed" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
