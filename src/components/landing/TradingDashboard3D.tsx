'use client';

import { useEffect, useRef, useState } from 'react';

/* ─── Mini Candlestick Chart ─────────────────────────────── */
const candles = [
  { o: 60, c: 75, h: 80, l: 55, bull: true },
  { o: 74, c: 68, h: 78, l: 64, bull: false },
  { o: 68, c: 85, h: 90, l: 65, bull: true },
  { o: 85, c: 80, h: 88, l: 75, bull: false },
  { o: 80, c: 92, h: 95, l: 77, bull: true },
  { o: 92, c: 88, h: 96, l: 84, bull: false },
  { o: 88, c: 98, h: 102, l: 85, bull: true },
  { o: 97, c: 91, h: 100, l: 87, bull: false },
  { o: 91, c: 105, h: 108, l: 88, bull: true },
  { o: 105, c: 99, h: 107, l: 95, bull: false },
  { o: 99, c: 115, h: 118, l: 96, bull: true },
];

const MiniCandleChart = () => {
  const max = 120; const min = 50; const range = max - min;
  const w = 8; const gap = 4;
  const toY = (v: number) => ((max - v) / range) * 60;
  return (
    <svg width="100%" height="70" viewBox={`0 0 ${candles.length * (w + gap)} 70`} preserveAspectRatio="none">
      {candles.map((c, i) => {
        const x = i * (w + gap);
        const bodyTop = Math.min(toY(c.o), toY(c.c));
        const bodyH = Math.abs(toY(c.o) - toY(c.c)) || 1;
        const color = c.bull ? '#c9ff35' : '#ff4d6d';
        return (
          <g key={i}>
            <line x1={x + w / 2} y1={toY(c.h)} x2={x + w / 2} y2={toY(c.l)} stroke={color} strokeWidth="1" opacity="0.7" />
            <rect x={x} y={bodyTop} width={w} height={bodyH} fill={color} rx="1" opacity="0.85" />
          </g>
        );
      })}
    </svg>
  );
};

/* ─── Sparkline ──────────────────────────────────────────── */
const Sparkline = ({ color, points, animated }: { color: string; points: number[]; animated?: boolean }) => {
  const h = 40; const w = 100;
  const max = Math.max(...points); const min = Math.min(...points);
  const toX = (i: number) => (i / (points.length - 1)) * w;
  const toY = (v: number) => h - ((v - min) / (max - min + 1)) * (h - 4) - 2;
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p)}`).join(' ');
  const fillD = d + ` L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillD} fill={`url(#sg-${color.replace('#', '')})`} />
      <path d={d} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" className={animated ? 'animate-dash' : ''} />
    </svg>
  );
};

/* ─── Animated Price Value ───────────────────────────────── */
const AnimatedPrice = ({ base, range }: { base: number; range: number }) => {
  const [val, setVal] = useState(base);
  useEffect(() => {
    const t = setInterval(() => {
      setVal(prev => parseFloat((prev + (Math.random() - 0.48) * range).toFixed(2)));
    }, 1800);
    return () => clearInterval(t);
  }, [base, range]);
  return <span>{val.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>;
};

/* ─── Main Component ─────────────────────────────────────── */
export const TradingDashboard3D = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState({ x: 6, y: -8 });

  // Subtle mouse-parallax tracking
  useEffect(() => {
    const container = cardRef.current?.parentElement;
    if (!container) return;
    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      setRot({ x: -dy * 18, y: dx * 22 });
    };
    const handleLeave = () => setRot({ x: 6, y: -8 });
    container.addEventListener('mousemove', handleMove);
    container.addEventListener('mouseleave', handleLeave);
    return () => {
      container.removeEventListener('mousemove', handleMove);
      container.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const btcPoints = [42, 48, 44, 52, 50, 58, 55, 62, 59, 68, 65, 72];
  const ethPoints = [30, 32, 28, 35, 33, 40, 38, 45, 42, 50, 48, 55];
  const xauPoints = [70, 68, 74, 72, 76, 73, 78, 75, 80, 77, 82, 79];

  return (
    <div
      style={{ perspective: '1400px' }}
      className="relative w-full select-none"
    >
      {/* Outer glow */}
      <div className="absolute -inset-6 bg-primary/15 rounded-3xl blur-3xl pointer-events-none" />

      {/* 3D Card */}
      <div
        ref={cardRef}
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#070b24] shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_1px_rgba(255,255,255,0.08)]"
      >
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10 rounded-2xl" />

        {/* ─── Header Bar ─────────────────────────── */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-[#0d112a]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-white/40 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
            LIVE
          </div>
          <div className="text-[10px] text-white/30 font-mono">Trading Excellence · Dashboard</div>
        </div>

        {/* ─── Main Grid ───────────────────────────── */}
        <div className="grid grid-cols-3 gap-px bg-white/5 text-white">

          {/* Balance Card */}
          <div className="col-span-2 bg-[#070b24] p-4">
            <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest mb-1">Account Balance</p>
            <p className="text-2xl font-black text-white font-mono">
              $<AnimatedPrice base={100000} range={120} />
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-tertiary text-[11px] font-black">▲ +14.2% PROFIT</span>
              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-gradient-to-r from-primary to-tertiary rounded-full" style={{ animation: 'progress-shine 2s ease infinite' }} />
              </div>
            </div>
          </div>

          {/* Win Rate */}
          <div className="bg-[#070b24] p-4 flex flex-col items-center justify-center">
            <div className="relative w-14 h-14">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#635bff" strokeWidth="3"
                  strokeDasharray="76 24" strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(99,91,255,0.8))' }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[13px] font-black text-white">76%</div>
            </div>
            <p className="text-[9px] text-white/30 mt-1.5 uppercase tracking-wider">Win Rate</p>
          </div>

          {/* Candle Chart */}
          <div className="col-span-3 bg-[#070b24] px-4 pt-3 pb-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-white/40 font-mono">BTC/USDT</span>
              <span className="text-[11px] text-tertiary font-black font-mono">
                $<AnimatedPrice base={67420} range={80} />
              </span>
            </div>
            <MiniCandleChart />
          </div>

          {/* BTC Sparkline */}
          <div className="bg-[#070b24] p-3">
            <div className="flex justify-between mb-1">
              <span className="text-[9px] text-white/40 font-mono">BTC</span>
              <span className="text-[9px] text-tertiary font-black">+4.2%</span>
            </div>
            <Sparkline color="#c9ff35" points={btcPoints} animated />
            <p className="text-[10px] font-black text-white font-mono mt-1">
              $<AnimatedPrice base={67420} range={40} />
            </p>
          </div>

          {/* ETH Sparkline */}
          <div className="bg-[#070b24] p-3">
            <div className="flex justify-between mb-1">
              <span className="text-[9px] text-white/40 font-mono">ETH</span>
              <span className="text-[9px] text-primary font-black">+2.8%</span>
            </div>
            <Sparkline color="#635bff" points={ethPoints} animated />
            <p className="text-[10px] font-black text-white font-mono mt-1">
              $<AnimatedPrice base={3540} range={8} />
            </p>
          </div>

          {/* XAU Sparkline */}
          <div className="bg-[#070b24] p-3">
            <div className="flex justify-between mb-1">
              <span className="text-[9px] text-white/40 font-mono">XAU</span>
              <span className="text-[9px] text-yellow-400 font-black">+1.1%</span>
            </div>
            <Sparkline color="#facc15" points={xauPoints} animated />
            <p className="text-[10px] font-black text-white font-mono mt-1">
              $<AnimatedPrice base={2340} range={4} />
            </p>
          </div>

          {/* Open Positions */}
          <div className="col-span-2 bg-[#070b24] p-3">
            <p className="text-[9px] text-white/30 uppercase tracking-widest mb-2">Open Positions</p>
            {[
              { pair: 'EUR/USD', dir: 'BUY', pnl: '+$1,240', color: 'text-tertiary' },
              { pair: 'GBP/JPY', dir: 'SELL', pnl: '+$890', color: 'text-tertiary' },
              { pair: 'BTC/USDT', dir: 'BUY', pnl: '-$320', color: 'text-red-400' },
            ].map((pos, i) => (
              <div key={i} className="flex items-center justify-between py-0.5">
                <span className="text-[10px] font-mono text-white/70">{pos.pair}</span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${pos.dir === 'BUY' ? 'bg-tertiary/10 text-tertiary' : 'bg-red-500/10 text-red-400'}`}>{pos.dir}</span>
                <span className={`text-[10px] font-black font-mono ${pos.color}`}>{pos.pnl}</span>
              </div>
            ))}
          </div>

          {/* Daily P&L */}
          <div className="bg-[#070b24] p-3 flex flex-col justify-between">
            <p className="text-[9px] text-white/30 uppercase tracking-widest">Daily P&L</p>
            <div>
              <p className="text-lg font-black text-tertiary font-mono">+$1,810</p>
              <div className="flex gap-1 mt-2">
                {[40, 55, 35, 70, 60, 80, 65].map((h, i) => (
                  <div key={i} className="flex-1 bg-white/5 rounded-sm overflow-hidden flex items-end" style={{ height: '24px' }}>
                    <div className="w-full bg-primary/60 rounded-sm" style={{ height: `${h}%`, transition: 'height 1s ease' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ─── Footer ─────────────────────────────── */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#0d112a] border-t border-white/5">
          <div className="flex gap-3">
            {['MT5', 'TradingView', 'cTrader'].map((t) => (
              <span key={t} className="text-[9px] text-white/20 font-bold uppercase tracking-wider">{t}</span>
            ))}
          </div>
          <span className="text-[9px] text-white/20 font-mono">Secured · SSL</span>
        </div>
      </div>
    </div>
  );
};
