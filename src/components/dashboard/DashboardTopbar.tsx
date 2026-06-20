'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell, Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const DashboardTopbar = () => {
  const pathname = usePathname();
  const t = useTranslations('Dashboard');

  // Determine title based on current route
  let pageTitle = t('nav.accounts');
  if (pathname.includes('/payments')) pageTitle = t('nav.payments');
  else if (pathname.includes('/competitions')) pageTitle = t('nav.competitions');
  else if (pathname.includes('/leaderboard')) pageTitle = t('nav.leaderboard');
  else if (pathname.includes('/settings')) pageTitle = t('nav.settings');

  return (
    <header className="w-full h-16 sticky top-0 z-50 bg-surface-dim/80 backdrop-blur-xl border-b border-surface-container-low flex justify-between items-center px-4 md:px-8">
      
      {/* Left side: Mobile menu toggle + Page Title */}
      <div className="flex items-center gap-4">
        <button className="md:hidden text-on-surface-variant hover:text-white transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="text-primary-container font-black font-['Inter'] text-lg md:text-xl">
          {pageTitle}
        </h2>
        
        {/* Optional Page-specific sub-nav can go here, e.g., on Leaderboard: Haftalik, Oylik... */}
      </div>

      {/* Right side: Search, Notifications, Avatar */}
      <div className="flex items-center gap-4">
        {/* Search - Hidden on very small screens */}
        <div className="relative hidden sm:flex items-center bg-surface-container-low px-4 py-1.5 rounded-full border border-surface-container-high focus-within:border-primary-container transition-colors">
          <Search className="w-4 h-4 text-on-surface-variant mr-2" />
          <input 
            className="bg-transparent border-none focus:ring-0 text-xs text-on-surface w-32 md:w-48 placeholder-on-surface-variant/50 outline-none" 
            placeholder="Qidiruv..." 
            type="text" 
          />
        </div>
        
        <div className="flex items-center gap-3 md:gap-4">
          <button className="text-on-surface-variant hover:text-primary transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-tertiary-fixed rounded-full"></span>
          </button>
          
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border border-surface-container-high cursor-pointer hover:border-primary transition-colors">
            <img 
              alt="Foydalanuvchi rasmi" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgzXurANaq1FoGQg2cK2GpodS7NnjAFXeKF-xc1TxYSurBISkgeD2Ag-WRG_LreCjgm00JARE7pUxUnpAPgBxUBMGwWiZBs_wX15_XAQkSC20Fu5wzAgR5PEkTocimiXzvB6B4GLqpfO4bVFw1vLEnXl8R4pXZ-oDjqsCtu95TlF8x9KM04FMSC-dA7gNVRXCGcy4taOn87Ge0bb5R04MbDJhxyu1_m0-cY8AWYMvHEtuzRVDm9YBJzdeiTmzIvFtISY5eCizqDp8" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};
