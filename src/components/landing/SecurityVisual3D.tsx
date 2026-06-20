'use client';

import { useEffect, useRef, useState } from 'react';

export const SecurityVisual3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setRotation({ x: y * 20, y: -x * 20 });
    };
    
    const current = containerRef.current;
    current?.addEventListener('mousemove', handleMove);
    return () => current?.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-[600px] aspect-square flex items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      <div 
        className="relative w-full h-full transition-transform duration-200 ease-out flex items-center justify-center"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transformStyle: 'preserve-3d' }}
      >
        {/* Background Glow */}
        <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full animate-pulse" />
        
        {/* The "Stairs" Platform Representation */}
        <div className="relative w-4/5 h-4/5 flex flex-col items-center justify-end pb-10">
          <div className="w-full h-12 bg-[#0d112a] border border-white/10 rounded-lg shadow-2xl transform translate-z-10" />
          <div className="w-4/5 h-12 bg-[#12183d] border border-white/10 rounded-lg shadow-2xl transform translate-z-20 -mt-6" />
          <div className="w-3/5 h-12 bg-[#1a2155] border border-white/10 rounded-lg shadow-2xl transform translate-z-30 -mt-6" />
          
          {/* The Portal / Ring */}
          <div className="absolute top-10 w-48 h-48 rounded-full border-[12px] border-primary/20 flex items-center justify-center animate-spin-slow" style={{ transform: 'translateZ(100px)' }}>
             <div className="absolute inset-0 rounded-full border-[4px] border-tertiary shadow-[0_0_30px_rgba(201,255,53,0.6)] animate-pulse" />
             <div className="w-full h-full rounded-full border-[1px] border-white/20 animate-reverse-spin" />
             
             {/* Glowing Core */}
             <div className="w-12 h-12 bg-white rounded-full blur-sm animate-pulse shadow-[0_0_40px_white]" />
          </div>
        </div>

        {/* Floating Data Points */}
        <div className="absolute top-20 right-10 w-24 h-32 glass-card rounded-xl border-white/10 flex flex-col p-4 gap-2 animate-float" style={{ transform: 'translateZ(150px)' }}>
            <div className="w-full h-2 bg-primary/40 rounded-full" />
            <div className="w-2/3 h-2 bg-white/10 rounded-full" />
            <div className="w-full h-2 bg-tertiary/40 rounded-full" />
        </div>

        <div className="absolute bottom-20 left-10 w-32 h-16 glass-card rounded-xl border-white/10 flex items-center justify-center animate-float-delayed" style={{ transform: 'translateZ(120px)' }}>
            <span className="text-[10px] font-black text-tertiary tracking-widest">SECURED</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: translateZ(100px) rotate(0deg); }
          to { transform: translateZ(100px) rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateZ(150px) translateY(0px); }
          50% { transform: translateZ(150px) translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateZ(120px) translateY(-10px); }
          50% { transform: translateZ(120px) translateY(10px); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-reverse-spin { animation: reverse-spin 4s linear infinite; }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};
