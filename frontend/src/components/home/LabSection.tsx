'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '../../hooks/useTranslation';

export const LabSection: React.FC = () => {
  const t = useTranslation();

  return (
    <section className="bg-slate-950 py-32 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1920px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
        {/* Left: Interactive 3D Visualization Mock */}
        <div className="relative group order-2 lg:order-1 animate-in fade-in zoom-in duration-1000">
          <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl group-hover:bg-primary/10 transition-all duration-700"></div>
          <div className="relative z-10 border border-white/5 p-6 rounded-2xl bg-slate-900/40 backdrop-blur-sm overflow-hidden">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD76JJzYFoz6lU0o7fRdBeqDd-XdEq0o6ZYRQ9HY0PIPtzHsjkpOuyDSnWC9EJskfv4JzMt7ETjuEpfDCDXNySfTAb0xQ_qov2NvgmqocN1L1cjdeS53cf-n1k3wK3vL9fSWeXfsLIcYfnCX6ERt139gcgMe2_zjxBPEqJrKQpLHj0tKSQivqGZCUIgtG9Gl5PFDdOPN4byT4JKeV94s4AgsQdOuAJ_pnm4GlnINQpnN97j5272L2ZPYb4reQ3QW43n2lO1Omi_9DrG" 
              alt="3D Scanning Technology" 
              width={800}
              height={600}
              className="w-full h-auto rounded-xl mix-blend-screen opacity-70 group-hover:opacity-90 transition-all duration-700 drop-shadow-[0_0_15px_rgba(89,238,80,0.2)]"
            />
            
            {/* Holographic Overlay Elements */}
            <div className="absolute top-8 left-8 flex flex-col gap-1">
              <div className="h-0.5 w-16 bg-primary animate-pulse"></div>
              <span className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Scan Active</span>
            </div>
            
            <div className="absolute bottom-8 right-8 flex gap-2">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-sm">view_in_ar</span>
              </div>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-sm">3d_rotation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-4 bg-primary/10 px-4 py-2 rounded-full mb-8 border border-primary/20">
            <span className="material-symbols-outlined text-primary text-sm animate-spin-slow">precision_manufacturing</span>
            <span className="text-primary font-headline font-black text-[10px] tracking-[0.3em] uppercase underline-offset-4 underline decoration-primary/30">
              The Precision Lab
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter mb-8 leading-[0.9] uppercase italic">
            Atelier <br /><span className="text-primary">{t.home.labTitle.split(' ')[1]}</span>
          </h2>
          
          <p className="text-slate-400 font-body text-lg mb-10 max-w-xl leading-relaxed">
            {t.home.labSub}
          </p>
          
          <ul className="space-y-8 mb-14">
            <li className="flex items-start gap-6 group">
              <div className="w-10 h-10 rounded-xl bg-surface-container-highest/10 border border-white/5 flex items-center justify-center group-hover:border-primary transition-all duration-500">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">check_circle</span>
              </div>
              <div>
                <h4 className="text-white font-headline font-black text-sm tracking-tight uppercase italic">{t.home.labPoint1}</h4>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">{t.home.labPoint1Sub}</p>
              </div>
            </li>
            <li className="flex items-start gap-6 group">
              <div className="w-10 h-10 rounded-xl bg-surface-container-highest/10 border border-white/5 flex items-center justify-center group-hover:border-primary transition-all duration-500">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">check_circle</span>
              </div>
              <div>
                <h4 className="text-white font-headline font-black text-sm tracking-tight uppercase italic">{t.home.labPoint2}</h4>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">{t.home.labPoint2Sub}</p>
              </div>
            </li>
          </ul>
          
          <button className="relative px-10 py-4 group overflow-hidden bg-transparent border-2 border-primary/40 rounded-full hover:border-primary transition-all duration-500">
            <span className="relative z-10 text-primary font-headline font-black text-xs tracking-[0.3em] uppercase group-hover:text-on-primary-container transition-colors duration-500">
              {t.home.btnBook}
            </span>
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
};
