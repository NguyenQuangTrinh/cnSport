'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '../../hooks/useTranslation';

export const Hero: React.FC = () => {
  const t = useTranslation();

  return (
    <section className="relative h-[90vh] min-h-[700px] w-full overflow-hidden bg-slate-950">
      {/* Background Image with Parallax-like scaling */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFWSDydnCdPLg6gySA3msAYhisoOYAAQ_ZbmQLqkQbdmexv4QfJYBwdMEEdoromDJ0lwl72t8Rk9RMB_ARvOFFDuiWqMJFr1IwXpqhaH4RoJc3-h2fWzA7I9RQXEjIMrrCeZGI1ezHfTt1OI_jXT_ZFTPWtrICPzMhgqJR_835TRUpmLGkzsalYq5go32enHviRe2_5rl_s6R4UV2BUVyXJSdB6ByWZ0ZgxRIkKpXEyOAZkTmhWwCxEtC0hmMh-E_8SeMLl1_dvpax" 
          alt="Multi-sport equipment composite" 
          fill
          className="object-cover opacity-50 mix-blend-luminosity scale-105"
          priority
        />
      </div>
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-center px-8 lg:px-24 max-w-[1920px] mx-auto pt-20">
        <div className="animate-in fade-in slide-in-from-left-8 duration-700">
          <span className="text-primary font-headline font-black tracking-[0.4em] uppercase text-xs mb-6 block drop-shadow-md">
            {t.hero.engineered}
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-black text-white leading-[0.85] tracking-tighter mb-10 max-w-5xl uppercase italic">
            {t.hero.beyond} <br />
            <span className="text-primary drop-shadow-[0_0_30px_rgba(89,238,80,0.3)]">{t.hero.limits}</span>
          </h1>
          <p className="text-surface-variant/80 font-body text-lg max-w-xl mb-12 leading-relaxed border-l-2 border-primary/40 pl-8">
            {t.hero.description}
          </p>
          
          <div className="flex flex-wrap gap-6">
            <button className="btn-primary-gradient px-12 py-5 rounded-full font-headline font-black text-xs tracking-[0.2em] text-on-primary-container shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
              {t.hero.btnExplore}
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </button>
            <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-12 py-5 rounded-full font-headline font-black text-xs tracking-[0.2em] hover:bg-white/10 transition-all">
              {t.hero.btnSpecs}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Data Point (Kinetic Glass) */}
      <div className="absolute bottom-20 right-24 z-30 hidden lg:block animate-in fade-in zoom-in duration-1000 delay-300">
        <div className="kinetic-glass p-8 rounded-2xl border border-white/5 flex flex-col gap-4 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#59ee50]"></div>
            <span className="text-white font-headline text-[10px] font-black tracking-[0.3em] uppercase opacity-80">
              {t.hero.liveBio}
            </span>
          </div>
          <div className="text-5xl font-headline font-black text-white tracking-tighter italic">0.024s</div>
          <div className="text-outline text-[10px] font-black uppercase tracking-[0.2em]">
            {t.hero.latency}
          </div>
          
          {/* Waveform Visualization Mockup */}
          <div className="flex items-end gap-1 h-8 mt-2 opacity-50">
            {[4, 7, 5, 9, 3, 6, 8, 4, 7, 5].map((h, i) => (
              <div 
                key={i} 
                className="w-1 bg-primary rounded-full animate-pulse" 
                style={{ height: `${h * 10}%`, transitionDelay: `${i * 100}ms` }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 opacity-40 hover:opacity-100 transition-opacity">
        <div className="w-px h-16 bg-gradient-to-t from-primary to-transparent"></div>
        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white rotate-90 translate-y-8">Scroll</span>
      </div>
    </section>
  );
};
