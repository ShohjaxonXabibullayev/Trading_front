'use client';

import { TrendingUp, Users, Trophy, LayoutGrid, List, Clock, Medal, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function CompetitionsPage() {
  const t = useTranslations('Dashboard.competitions');

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 max-w-[1440px]">
      
      {/* Center Content (Col 1-8) */}
      <div className="xl:col-span-8 space-y-10">
        
        {/* Global Stats Hero */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-surface-container-low p-6 md:p-8 rounded-3xl border-l-4 border-primary-container shadow-sm">
            <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-2">{t('stats.total_participants')}</p>
            <h3 className="text-3xl font-black text-white">12,482</h3>
            <p className="text-tertiary-fixed text-xs mt-3 flex items-center gap-1 font-bold">
              <TrendingUp className="w-4 h-4" /> +12% {t('stats.monthly')}
            </p>
          </div>
          
          <div className="bg-surface-container-low p-6 md:p-8 rounded-3xl border-l-4 border-tertiary-fixed shadow-sm">
            <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-2">{t('stats.avg_profit')}</p>
            <h3 className="text-3xl font-black text-white">+8.4%</h3>
            <p className="text-tertiary-fixed text-xs mt-3 font-bold">{t('stats.pro_level')}</p>
          </div>
          
          <div className="bg-surface-container-low p-6 md:p-8 rounded-3xl border-l-4 border-secondary-container shadow-sm">
            <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-2">{t('stats.winners')}</p>
            <h3 className="text-3xl font-black text-white">456</h3>
            <p className="text-on-surface-variant text-xs mt-3 font-semibold">{t('stats.so_far')}</p>
          </div>
        </section>

        {/* Competition Grid */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-2xl font-black tracking-tight text-white">{t('active_title')}</h3>
            <div className="flex gap-2">
              <button className="p-2.5 bg-surface-container-highest rounded-xl text-white shadow-sm transition-colors hover:bg-white/10"><LayoutGrid className="w-5 h-5" /></button>
              <button className="p-2.5 bg-surface-container-low rounded-xl text-on-surface-variant hover:text-white transition-colors"><List className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="space-y-6">
            
            {/* Card 1: Active */}
            <div className="group bg-surface-container-low hover:bg-surface-container-highest transition-all duration-300 rounded-3xl overflow-hidden flex flex-col sm:flex-row relative border border-surface-container-high shadow-lg">
              <div className="w-full sm:w-1/3 h-48 sm:h-auto relative overflow-hidden">
                <img 
                  src="/images/competition_may.png" 
                  alt="May Competition" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low/20 to-transparent"></div>
              </div>
              
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between z-10">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-tertiary-fixed/20 text-tertiary-fixed px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest inline-block">{t('status.active')}</span>
                    <div className="flex items-center gap-1.5 text-tertiary-fixed text-sm font-bold bg-tertiary-fixed/10 px-3 py-1 rounded-full">
                      <Users className="w-4 h-4" />
                      <span>2,140</span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-black mb-2 text-white flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-yellow-400" /> {t('card1.title')}
                  </h4>
                  <p className="text-on-surface-variant text-sm font-medium mb-6">{t('card1.deadline')}</p>
                  
                  <div className="flex gap-10 mb-8">
                    <div>
                      <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-1">{t('prize_pool')}</p>
                      <p className="text-2xl font-black text-tertiary-fixed">$10,000</p>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-1">{t('entry_fee')}</p>
                      <p className="text-2xl font-black text-white">$20</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 mt-auto">
                  <button className="bg-primary-container hover:bg-primary-container/80 text-white px-8 py-3.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-primary-container/20">{t('btn_join')}</button>
                  <button className="bg-surface-container-highest hover:bg-white/10 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all">{t('btn_details')}</button>
                </div>
              </div>
            </div>

            {/* Card 2: Upcoming */}
            <div className="group bg-surface-container-low hover:bg-surface-container-highest transition-all duration-300 rounded-3xl overflow-hidden flex flex-col sm:flex-row relative opacity-95 border border-surface-container-high shadow-lg">
              <div className="w-full sm:w-1/3 h-48 sm:h-auto relative overflow-hidden">
                <img 
                  src="/images/competition_summer.png" 
                  alt="Summer Competition" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low/20 to-transparent"></div>
              </div>
              
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between z-10">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-primary-container/20 text-primary-container px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest inline-block">{t('status.upcoming')}</span>
                    <div className="flex items-center gap-2 bg-surface-container-highest px-4 py-1.5 rounded-full text-xs text-primary-container font-black border border-primary-container/20">
                      <Clock className="w-4 h-4" />
                      <span>04d : 12h : 45m</span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-black mb-2 text-white flex items-center gap-2">
                    <Zap className="w-6 h-6 text-primary-container" /> {t('card2.title')}
                  </h4>
                  <p className="text-on-surface-variant text-sm font-medium mb-6">{t('card2.starts')}</p>
                  
                  <div className="flex gap-10 mb-8">
                    <div>
                      <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-1">{t('prize_pool')}</p>
                      <p className="text-2xl font-black text-primary-container">$25,000</p>
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-[10px] uppercase font-black tracking-widest mb-1">{t('registered')}</p>
                      <p className="text-2xl font-black text-white">842</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button className="bg-tertiary-fixed text-surface-dim hover:brightness-110 px-8 py-3.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-tertiary-fixed/20">{t('btn_register')}</button>
                  <button className="bg-surface-container-highest hover:bg-white/10 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all">{t('btn_details')}</button>
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Right Panel (Col 9-12) */}
      <div className="xl:col-span-4 space-y-8">
        
        {/* Prize Breakdown */}
        <section className="bg-surface-container-high p-8 rounded-3xl relative overflow-hidden border border-white/5 shadow-xl">
          <div className="absolute -right-8 -top-8 opacity-5 transform rotate-12">
            <Medal className="w-48 h-48 text-white" />
          </div>
          <h4 className="text-xl font-black mb-8 flex items-center gap-3 text-white relative z-10">
            <Medal className="text-tertiary-fixed w-7 h-7" /> {t('prize_breakdown')}
          </h4>
          
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-center bg-surface-container-lowest p-5 rounded-2xl border-l-4 border-tertiary-fixed shadow-sm">
              <span className="font-bold text-white">{t('place1')}</span>
              <span className="text-2xl font-black text-tertiary-fixed">$5,000</span>
            </div>
            <div className="flex justify-between items-center bg-surface-container-lowest p-5 rounded-2xl border-l-4 border-primary-container shadow-sm">
              <span className="font-bold text-white">{t('place2')}</span>
              <span className="text-2xl font-black text-primary-container">$3,000</span>
            </div>
            <div className="flex justify-between items-center bg-surface-container-lowest p-5 rounded-2xl border-l-4 border-on-surface-variant shadow-sm">
              <span className="font-bold text-white">{t('place3')}</span>
              <span className="text-2xl font-black text-white">$2,000</span>
            </div>
          </div>
        </section>

        {/* Next Competition Timer */}
        <section className="bg-gradient-to-br from-[#635bff] to-[#4c00b0] p-8 rounded-3xl text-center shadow-xl shadow-primary-container/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
          
          <p className="text-white/80 text-[10px] font-black uppercase tracking-widest mb-6 relative z-10">{t('next_competition')}</p>
          
          <div className="flex justify-center gap-4 text-white mb-8 relative z-10">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 min-w-[70px]">
              <p className="text-3xl font-black">04</p>
              <p className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80">{t('timer.days')}</p>
            </div>
            <p className="text-2xl font-black self-center">:</p>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 min-w-[70px]">
              <p className="text-3xl font-black">12</p>
              <p className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80">{t('timer.hours')}</p>
            </div>
            <p className="text-2xl font-black self-center">:</p>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 min-w-[70px]">
              <p className="text-3xl font-black">45</p>
              <p className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80">{t('timer.min')}</p>
            </div>
          </div>
          
          <button className="w-full bg-white text-primary-container py-3.5 rounded-xl font-black text-sm hover:bg-tertiary-fixed hover:text-surface-dim transition-all shadow-lg relative z-10">
            {t('btn_reminder')}
          </button>
        </section>

      </div>
    </div>
  );
}
