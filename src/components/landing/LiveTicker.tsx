'use client';

export const LiveTicker = () => {
  const tickerItems = [
    { username: 'ELITE_TRX', action: 'yechib oldi', amount: '15,000,000 UZS', time: '15m ago' },
    { username: 'TRADER_X', action: 'yechib oldi', amount: '12,100,000 UZS', time: '5m ago' },
    { username: 'SCALPER_PRO', action: 'yechib oldi', amount: '3,200,000 UZS', time: '12m ago' },
    { username: 'PRO_UZB', action: 'yechib oldi', amount: '8,500,000 UZS', time: '20m ago' },
    { username: 'BEK_FOREX', action: 'yechib oldi', amount: '22,000,000 UZS', time: '35m ago' },
    { username: 'NINJA_TRADER', action: 'yechib oldi', amount: '5,400,000 UZS', time: '50m ago' },
  ];

  const content = (
    <div className="flex space-x-12 pr-12">
      {tickerItems.map((item, idx) => (
        <div key={idx} className="flex items-center space-x-2 whitespace-nowrap">
          <span className="font-bold text-white uppercase">{item.username}</span>
          <span className="text-white/50 text-[13px]">{item.action}</span>
          <span className="font-black text-white">{item.amount}</span>
          <span className="text-white/30 text-[12px]">• {item.time}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="fixed top-0 left-0 w-full h-[40px] bg-[#0d112a] border-b border-white/5 flex items-center z-[60] overflow-hidden">
      {/* Badge at the left edge - floating on top of marquee */}
      <div className="absolute left-0 h-full z-10 bg-[#0d112a] px-6 flex items-center border-r border-white/5 shadow-[20px_0_20px_-5px_rgba(13,17,42,1)]">
         <span className="inline-flex items-center gap-2 text-primary text-[10px] sm:text-[12px] font-black tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,91,255,1)] animate-pulse"></span>
            Global Funding Live
          </span>
      </div>
      
      {/* Marquee container */}
      <div className="flex w-max animate-marquee pl-48 sm:pl-[280px] text-[12px]">
        {content}
        {content}
      </div>
    </div>
  );
};
