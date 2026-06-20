'use client';

import { TrendingUp, Medal, Users, Activity, Trophy, ChevronDown, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function LeaderboardPage() {
  const t = useTranslations('Dashboard.leaderboard');

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-[1440px]">
      
      {/* Center Panel: The Rankings */}
      <div className="flex-1 flex flex-col gap-8">
        
        {/* Filters & Stats Hero */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-2 flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 bg-primary-container text-white rounded-xl text-sm font-black shadow-lg">{t('filter.current')}</button>
              <button className="px-6 py-3 bg-surface-container-low text-on-surface-variant hover:text-white rounded-xl text-sm font-bold transition-all border border-surface-container-high">{t('filter.past')}</button>
              <button className="px-6 py-3 bg-surface-container-low text-on-surface-variant hover:text-white rounded-xl text-sm font-bold transition-all border border-surface-container-high">{t('filter.all_time')}</button>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center bg-surface-container-low p-2 rounded-xl border border-surface-container-high w-fit">
              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 ml-2">{t('sort_label')}:</span>
              <button className="px-4 py-2 bg-surface-container-high text-tertiary-fixed rounded-lg text-sm font-bold">Top 10</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-white rounded-lg text-sm font-bold transition-colors">Top 50</button>
              <button className="px-4 py-2 text-on-surface-variant hover:text-white rounded-lg text-sm font-bold transition-colors">{t('my_rank')}</button>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-3xl flex items-center justify-between border-l-4 border-tertiary-fixed shadow-sm">
            <div>
              <p className="text-[10px] uppercase font-black text-on-surface-variant tracking-widest mb-1">{t('your_rank')}</p>
              <h3 className="text-3xl font-black text-white flex items-end gap-2">
                #45 <span className="text-tertiary-fixed text-sm font-bold mb-1">(+12.4%)</span>
              </h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed/10 flex items-center justify-center">
              <TrendingUp className="text-tertiary-fixed w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Main Table */}
        <div className="bg-surface-container-low/50 backdrop-blur-xl rounded-3xl overflow-hidden border border-surface-container-high shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-surface-container-high text-on-surface-variant uppercase text-[10px] font-black tracking-widest">
                  <th className="px-6 py-5 whitespace-nowrap">{t('table.rank')}</th>
                  <th className="px-6 py-5">{t('table.trader')}</th>
                  <th className="px-6 py-5">{t('table.profit')}</th>
                  <th className="px-6 py-5">{t('table.balance')}</th>
                  <th className="px-6 py-5">{t('table.trades')}</th>
                  <th className="px-6 py-5 text-center">{t('table.country')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high/50">
                
                {/* Top 1 */}
                <tr className="hover:bg-surface-container-high/60 transition-colors group cursor-pointer relative">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-white w-6 text-center">1</span>
                      <Medal className="text-yellow-400 w-6 h-6" />
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img alt="Trader 1 Avatar" className="w-12 h-12 rounded-full border-2 border-yellow-400 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxb_mJbSn9b-22ionbgghiQQNsE90Q84urozolKajbEtfcleHR2Nz-zDprt7n9ZcjuheruJHLjyb7qQ3atb7cgIwhbRlbQKb8CNa8ETbScjNgmNF9_b2OPJefSa2C8nb7XWIMVOj8dCGgnzETupzpz7A9f7Pu21cZcMMwWukfUtaDV_PrSc4TSHIAPk-lLzcnsLlKdqBHzR-40qHtWIl1q7kP1oY1Zcxg4mJc29BSrsf3XbiEiGFaGBCjr6qz0dSexg5wJv8Uxl3U"/>
                        <div className="absolute -bottom-1 -right-1 bg-yellow-400 w-4 h-4 rounded-full border-2 border-surface-container-low"></div>
                      </div>
                      <div>
                        <p className="text-base font-black text-white group-hover:text-tertiary-fixed transition-colors">Abbosbek Trading</p>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Pro Level 5</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6"><span className="text-tertiary-fixed font-black text-lg">+145.8%</span></td>
                  <td className="px-6 py-6 text-base font-bold text-white">$245,670</td>
                  <td className="px-6 py-6 text-base font-medium text-on-surface-variant">1,204</td>
                  <td className="px-6 py-6 text-center text-2xl">🇺🇿</td>
                </tr>

                {/* Top 2 */}
                <tr className="hover:bg-surface-container-high/60 transition-colors group cursor-pointer">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-white w-6 text-center">2</span>
                      <Medal className="text-slate-300 w-6 h-6" />
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img alt="Trader 2 Avatar" className="w-12 h-12 rounded-full border-2 border-slate-300 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWCoKGnj26O_TEynZQwVHrXofLbuAhZhWVI_U9RKSUQ6ddjAR-GulxykPKxW22Ue1ye9hzJeftjpszsuuARTxRbG6DfdGNGSl0t7q9qHgcsLMlBv_oH8kpL9LCtOjzTaAzE_7iyAt3H99ihmVAC8NNgBntKtAEFhi5b8QlB0_Hdpc9NzXOEaPM7QlgVdbLrtHrNa4VEALuI_bV68Rz6iL1W5bCBo55gkZH6Dtw24CmU9C4qz1I4e4su9oAQOOxygLXLDJKwN-xX34"/>
                      </div>
                      <div>
                        <p className="text-base font-black text-white group-hover:text-primary transition-colors">Madina Invest</p>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Master Trader</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6"><span className="text-tertiary-fixed font-black text-lg">+112.4%</span></td>
                  <td className="px-6 py-6 text-base font-bold text-white">$189,200</td>
                  <td className="px-6 py-6 text-base font-medium text-on-surface-variant">845</td>
                  <td className="px-6 py-6 text-center text-2xl">🇰🇿</td>
                </tr>

                {/* Top 3 */}
                <tr className="hover:bg-surface-container-high/60 transition-colors group cursor-pointer">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-white w-6 text-center">3</span>
                      <Medal className="text-orange-400 w-6 h-6" />
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img alt="Trader 3 Avatar" className="w-12 h-12 rounded-full border-2 border-orange-400 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIdLAw6mIaf_89LDRAWKA2H0bC-YiJugWZMNLqrMUdz9SNkbvQmOmpoabzORJ5brdOAl9c7gDSwX1Fzj9a8q11r-l34_hTJ4VVtoNM1RbN1-IvN9ilzx5uyuc8fVNElbRZbswsGTMeECwYFuObXXx0VNSbleQ9fP3Y4IGE_xctOHxN_hTjbwf54KJNqg1mwBKOrTrTyvCmQZ9oQA8o0PeNc4UW_YeexV4M0Bl9qo0nwPAg9WiC1kHCobm906tP_1R0dnnwq7AoJB4"/>
                      </div>
                      <div>
                        <p className="text-base font-black text-white group-hover:text-primary transition-colors">Rustam FX</p>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Elite Tier</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6"><span className="text-tertiary-fixed font-black text-lg">+98.2%</span></td>
                  <td className="px-6 py-6 text-base font-bold text-white">$156,040</td>
                  <td className="px-6 py-6 text-base font-medium text-on-surface-variant">2,110</td>
                  <td className="px-6 py-6 text-center text-2xl">🇺🇿</td>
                </tr>

                {/* Top 4 */}
                <tr className="hover:bg-surface-container-high/60 transition-colors group cursor-pointer">
                  <td className="px-6 py-6">
                    <span className="text-xl font-bold text-on-surface-variant w-6 text-center block ml-3">4</span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <img alt="Trader 4 Avatar" className="w-12 h-12 rounded-full object-cover border border-surface-container-high" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtbfJzA3iAg6YQmGqphfdmYh_whrujLpuzHPdxtBGRYi1PCt65ZHqeUe6NVZJ2z2PDGC3jyyBD-hjeBt_dmOPxfX74KAv6K7dvvaxx7lXvcIevRce87OzdITeGdlCliXJVyvQnGr5POW4nRudQgXdevYsDwV6ASozZCG2EBZDPfONwcvjVECkdBf3BtR2N7fcisi0_7MJx72Xrdbj30xbIZBCj4AaJjGM5dgYiVYbWIh6wHgDwCbe7-LhEXniJ6p_ohbdPKx40IgE"/>
                      <div>
                        <p className="text-base font-black text-white group-hover:text-primary transition-colors">Sardor King</p>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Active Runner</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6"><span className="text-tertiary-fixed font-bold text-lg">+87.4%</span></td>
                  <td className="px-6 py-6 text-base font-bold text-white">$122,800</td>
                  <td className="px-6 py-6 text-base font-medium text-on-surface-variant">612</td>
                  <td className="px-6 py-6 text-center text-2xl">🇰🇬</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="p-6 bg-surface-container-lowest/50 border-t border-surface-container-high flex justify-center">
            <button className="flex items-center gap-2 text-primary-container font-black text-sm hover:underline py-2 px-4 rounded-lg hover:bg-primary-container/10 transition-colors">
              {t('view_all')} <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Fast Action CTA */}
        <div className="bg-gradient-to-r from-[#635bff] to-[#4c00b0] p-8 md:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative shadow-2xl shadow-primary-container/20">
          <div className="absolute -right-10 -bottom-10 opacity-20 transform rotate-12">
            <Trophy className="w-64 h-64 text-white" />
          </div>
          
          <div className="z-10 text-center md:text-left">
            <h2 className="text-3xl font-black text-white mb-3">{t('cta.title')}</h2>
            <p className="text-white/80 text-base md:text-lg max-w-lg leading-relaxed">
              {t('cta.desc')}
            </p>
          </div>
          
          <button className="w-full md:w-auto bg-tertiary-fixed text-surface-dim font-black px-10 py-4 rounded-2xl text-lg transition-all active:scale-95 shadow-[0_10px_30px_rgba(201,255,53,0.3)] hover:shadow-[0_10px_40px_rgba(201,255,53,0.4)] z-10 whitespace-nowrap">
            {t('cta.btn')}
          </button>
        </div>

      </div>

      {/* Right Panel: Insights & Rewards */}
      <div className="w-full lg:w-[400px] flex flex-col gap-8">
        
        {/* Live Updates Chip */}
        <div className="flex items-center justify-center gap-2 bg-surface-container-low py-2.5 px-5 rounded-full border border-surface-container-high self-center shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-tertiary-fixed"></span>
          </span>
          <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{t('live_update')}</span>
        </div>

        {/* Rewards Card */}
        <section className="bg-surface-container-low p-8 rounded-3xl border border-surface-container-high shadow-sm">
          <h3 className="text-xl font-black text-white mb-8 flex items-center gap-3">
            <Medal className="text-tertiary-fixed w-6 h-6" />
            {t('rewards.title')}
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface-container-highest rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 font-black text-lg">1</span>
                <span className="text-sm font-bold text-on-surface-variant">{t('rewards.place1')}</span>
              </div>
              <span className="text-xl font-black text-white">$5,000</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-surface-container-highest rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-slate-400/10 flex items-center justify-center text-slate-400 font-black text-lg">2</span>
                <span className="text-sm font-bold text-on-surface-variant">{t('rewards.place2')}</span>
              </div>
              <span className="text-xl font-black text-white">$3,000</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-surface-container-highest rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-orange-400/10 flex items-center justify-center text-orange-400 font-black text-lg">3</span>
                <span className="text-sm font-bold text-on-surface-variant">{t('rewards.place3')}</span>
              </div>
              <span className="text-xl font-black text-white">$2,000</span>
            </div>
          </div>
        </section>

        {/* Statistics Grid */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col gap-3 border border-surface-container-high shadow-sm">
            <Users className="text-primary-container w-7 h-7" />
            <div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">{t('stats.participants')}</p>
              <h4 className="text-3xl font-black text-white">2,140</h4>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col gap-3 border border-surface-container-high shadow-sm">
            <Activity className="text-tertiary-fixed w-7 h-7" />
            <div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">{t('stats.avg_profit')}</p>
              <h4 className="text-3xl font-black text-white">8.4%</h4>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col gap-4 col-span-2 border border-surface-container-high shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">{t('stats.active_traders')}</p>
                <h4 className="text-3xl font-black text-white flex items-end gap-2">
                  900 <span className="text-xs font-bold text-tertiary-fixed mb-1.5">+12% {t('stats.today')}</span>
                </h4>
              </div>
              <div className="flex -space-x-3">
                <img alt="trader thumb 1" className="w-10 h-10 rounded-full border-2 border-surface-container-low object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATxjj1broluJzXD3QmWuXichDvLBE4HFesNtKxz_-LRcnHp_pk1gWDK56TH4JsG7RqMFzbsG1HI0sNwBhyPGDXqDTorOrZaLz_ruYIoYVdzwJkUJQC7ohu9-hxGi0peUTsOWiIGUWNqkdQG007bwTtGHXYAXi6XBEvd21YiszYlSU4CfLUWIJ1U5QJZH7iVgoJEb4zS-ej3v3svuKO-ebBWYVC4zq2oG_6ozFEWu_8LOrlzvrCqLXgetRcHRIKi7OfmrQk9R-Kpwk"/>
                <img alt="trader thumb 2" className="w-10 h-10 rounded-full border-2 border-surface-container-low object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuColWJFAR0nEfNiN0jFGBhanIZL5VUTgA9bXaoplqBQsmKikyXxobguojHwHBlTUAoxfVyK8Pzbqyxwb1iAVjI1-DeCUU-nBc4m48X0Yp3DGw__wctb8ND72Y-2o90sYhxZsau_cfpNpaA1YSS-MSyO2kgeYLtKKui75Sj120xX6jwAqhJqe21F_5T23RSZRRPMKLRcLH7s3BpL_07Hyq36Fj5e-vvWnlLVDn4GiI0gSa_xcjDxKT0_gntdOOi65soZahq7Rnq8_Uk"/>
                <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-surface-container-low flex items-center justify-center text-[10px] font-black text-white">+897</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ section */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-sm font-black text-white uppercase tracking-widest">{t('faq.title')}</h3>
            <span className="text-xs text-primary-container font-bold cursor-pointer hover:underline">{t('faq.all')}</span>
          </div>
          
          <div className="bg-surface-container-low rounded-3xl p-6 cursor-pointer hover:bg-surface-container-high transition-colors border border-surface-container-high shadow-sm group">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-bold text-white">{t('faq.q1')}</h4>
              <Plus className="text-on-surface-variant w-5 h-5 group-hover:text-white transition-colors" />
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              {t('faq.a1')}
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
