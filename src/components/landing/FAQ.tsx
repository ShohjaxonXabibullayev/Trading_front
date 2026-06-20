'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`faq-card glass-card rounded-[2.5rem] border border-white/5 overflow-hidden group cursor-pointer transition-all ${isOpen ? 'bg-white/5 border-primary/30' : ''}`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center p-10 md:p-12">
        <h4 className="text-[#ffffff] text-xl md:text-2xl font-black uppercase italic tracking-tight leading-tight">
          {question}
        </h4>
        <ChevronDown className={`text-[#ffffff] w-8 h-8 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </div>
      <div 
        className={`px-10 md:px-12 overflow-hidden transition-all duration-400 ease-out`}
        style={{ maxHeight: isOpen ? '500px' : '0', paddingBottom: isOpen ? '3rem' : '0' }}
      >
        <p className="text-[#ffffff] text-lg font-medium leading-relaxed opacity-90 border-t border-white/10 pt-6">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const FAQ = () => {
  const t = useTranslations('Landing.faq');

  return (
    <section className="py-32 bg-background relative" id="faq">
      <div className="section-container opacity-0 reveal">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-4xl md:text-7xl font-black text-[#ffffff] tracking-tighter uppercase italic leading-none mb-4">
            {t('title_prefix')} <span className="text-primary">{t('title_suffix')}</span>
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full"></div>
        </div>
        
        <div className="max-w-5xl mx-auto space-y-8">
          {[0, 1, 2, 3].map((index) => (
            <FAQItem 
              key={index}
              question={t(`items.${index}.q`)}
              answer={t(`items.${index}.a`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
