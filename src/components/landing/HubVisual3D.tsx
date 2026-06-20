'use client';

import { useEffect, useRef, useState } from 'react';

export const HubVisual3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setRotation({ x: y * 15, y: -x * 15 });
    };
    
    const current = containerRef.current;
    current?.addEventListener('mousemove', handleMove);
    return () => current?.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-[600px] aspect-square flex items-center justify-center select-none group"
      style={{ perspective: '1000px' }}
    >
      <div 
        className="relative w-full h-full transition-transform duration-500 ease-out flex items-center justify-center"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transformStyle: 'preserve-3d' }}
      >
        {/* Background Image Container */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 bg-surface-container-low shadow-2xl">
          {/* Main Original Image */}
          <img 
            alt="Professional Hub Base" 
            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLB1EwtvgJv9tK4NZh2YITHrsAEy5crEIYLSxbr3q8AB5N4WP62fgvn3caodnQ5yGC5ZCYyHzkeKBtXUlBmqLrP9dhQ2AMQYe8gurpRq7JecWVcdRBt9Uluj48MSCN3VnU-6BoGB9fvaKu6YozpCoO-Zu9Ep0fFWRiOiqzaUPWk6ycrE_AvfGeuNt2ec6pIv2Rv2kGHrZdD-r3OB85zzlt4kUHSsGrrnMhjLYbbzbbuXWgTLREGPWQo5RdAUr_3N7poN5rTtBIQjQ" 
          />
          {/* Tint Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-tertiary/5 mix-blend-overlay" />
        </div>

        {/* 3D "WOW" Elements - Positioned to align with the image's stairs and circle */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* THE RING (YUMALOQ) - Replaces/Enhances the one in the image */}
          <div className="absolute top-[21%] flex items-center justify-center" style={{ transform: 'translateZ(80px)' }}>
            {/* Spinning Outer Ring */}
            <div className="w-48 h-48 rounded-full border-[2px] border-primary/40 animate-spin-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-tertiary rounded-full shadow-[0_0_15px_#c9ff35]" />
            </div>
            
            {/* Inner Glow Core */}
            <div className="absolute w-32 h-32 rounded-full bg-primary/10 blur-xl animate-pulse" />
            <div className="absolute w-20 h-20 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center">
               <div className="w-12 h-12 bg-white rounded-full blur-md animate-pulse shadow-[0_0_30px_white]" />
            </div>
          </div>

          {/* Floating UI Elements (Parallax) */}
          <div className="absolute top-[25%] right-[12%] w-24 h-36 glass-card rounded-xl border-white/10 p-4 animate-float shadow-2xl" style={{ transform: 'translateZ(150px) rotateY(-10deg)' }}>
            <div className="w-full h-1 bg-tertiary/50 rounded-full mb-2" />
            <div className="w-2/3 h-1 bg-white/10 rounded-full" />
            <div className="mt-auto h-12 w-full bg-primary/20 rounded-lg flex items-center justify-center">
              <div className="w-1/2 h-1 bg-primary/40 rounded-full" />
            </div>
          </div>

          <div className="absolute bottom-[35%] left-[8%] w-32 h-20 glass-card rounded-xl border-white/10 p-4 animate-float-delayed shadow-2xl" style={{ transform: 'translateZ(120px) rotateY(10deg)' }}>
            <div className="flex gap-1 mb-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <div className="w-1.5 h-1.5 bg-tertiary rounded-full" />
            </div>
            <div className="w-full h-4 bg-white/5 rounded-md" />
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateZ(150px) rotateY(-10deg) translateY(0); }
          50% { transform: translateZ(150px) rotateY(-10deg) translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateZ(120px) rotateY(10deg) translateY(-10px); }
          50% { transform: translateZ(120px) rotateY(10deg) translateY(10px); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-float { animation: float 5s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};
