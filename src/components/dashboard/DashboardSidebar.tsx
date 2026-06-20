'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Wallet, CreditCard, Trophy, BarChart2, Settings } from 'lucide-react';

export const DashboardSidebar = () => {
  const t = useTranslations('Dashboard');
  const pathname = usePathname();
  const locale = useLocale();
  const basePath = `/${locale}/dashboard`;

  // Reliably detect active section by finding the segment after "dashboard"
  // e.g. /uz/dashboard/payments -> "payments"
  // e.g. /uz/dashboard -> "" (accounts root)
  const pathSegments = pathname.split('/');
  const dashboardIndex = pathSegments.findIndex(s => s === 'dashboard');
  const activeSection = dashboardIndex !== -1 ? (pathSegments[dashboardIndex + 1] ?? '') : '';

  const navItems = [
    { href: basePath,                     icon: Wallet,      label: t('nav.accounts'),     section: '' },
    { href: `${basePath}/payments`,       icon: CreditCard,  label: t('nav.payments'),     section: 'payments' },
    { href: `${basePath}/competitions`,   icon: Trophy,      label: t('nav.competitions'), section: 'competitions' },
    { href: `${basePath}/leaderboard`,    icon: BarChart2,   label: t('nav.leaderboard'),  section: 'leaderboard' },
    { href: `${basePath}/settings`,       icon: Settings,    label: t('nav.settings'),     section: 'settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-dim border-r border-surface-container-low flex flex-col py-8 z-[60] hidden md:flex">
      <div className="px-6 mb-10">
        <h1 className="text-xl font-bold text-primary-container uppercase tracking-wider">
          {t('sidebar.title')}
        </h1>
        <p className="text-xs text-on-surface-variant/60 font-medium">
          {t('sidebar.subtitle')}
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => {
          const isActive = item.section === activeSection;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 py-3 px-4 rounded-xl cursor-pointer overflow-hidden transition-all duration-200
                ${isActive
                  ? 'text-tertiary-fixed font-bold bg-surface-container-high'
                  : 'text-on-surface-variant hover:text-white hover:bg-surface-container-low'
                }`}
            >
              {/* Neon yellow-green right border line for active item */}
              {isActive && (
                <span className="absolute right-0 top-0 bottom-0 w-[3px] bg-tertiary-fixed rounded-l-full shadow-[-4px_0_14px_rgba(201,255,53,0.55)]" />
              )}
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-['Inter'] font-medium text-sm tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 mt-auto">
        <button className="w-full py-4 bg-tertiary-fixed text-surface-container-lowest font-bold rounded-xl text-sm transition-transform active:scale-95 shadow-[0_20px_40px_-10px_rgba(191,245,41,0.2)]">
          {t('sidebar.start_challenge')}
        </button>
      </div>
    </aside>
  );
};
