'use client';

import { useEffect } from 'react';
import { Hero } from '@/components/landing/Hero';
import { Stats } from '@/components/landing/Stats';
import { Features } from '@/components/landing/Features';
import { Strategy } from '@/components/landing/Strategy';
import { Competitions } from '@/components/landing/Competitions';
import { PrizePool } from '@/components/landing/PrizePool';
import { Security } from '@/components/landing/Security';
import { FAQ } from '@/components/landing/FAQ';
import { Support } from '@/components/landing/Support';
import { Footer } from '@/components/landing/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function HomePage() {
  useScrollReveal();

  return (
    <main className="bg-background text-on-background min-h-screen">
      <Hero />
      <div className="reveal"><Stats /></div>
      <div className="reveal"><Features /></div>
      <div className="reveal"><Strategy /></div>
      <div className="reveal"><Competitions /></div>
      <div className="reveal"><PrizePool /></div>
      <div className="reveal"><Security /></div>
      <div className="reveal"><FAQ /></div>
      <div className="reveal"><Support /></div>
      <Footer />
    </main>
  );
}

