'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '../../hooks/useTranslation';

export const Footer: React.FC = () => {
  const t = useTranslation();

  return (
    <footer className="bg-slate-950 text-white w-full py-24 px-8 lg:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-16 lg:gap-8 pb-20 border-b border-white/5">
          {/* Brand & Mission */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-1 mb-8 group cursor-pointer">
              <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">bolt</span>
              <span className="text-2xl font-black italic tracking-tighter uppercase">CNSport</span>
            </div>
            <p className="text-slate-400 font-body text-sm leading-relaxed mb-10 max-w-sm opacity-70">
              {t.footer.mission}
            </p>
            <div className="flex gap-4">
              {['public', 'alternate_email', 'share', 'contact_support'].map((icon) => (
                <button key={icon} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all duration-300">
                  <span className="material-symbols-outlined text-base">{icon}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <span className="font-headline font-black text-xs tracking-[0.3em] uppercase mb-8 block text-primary">
              {t.footer.services}
            </span>
            <ul className="space-y-4">
              {[t.footer.support, t.footer.shipping, t.footer.specs, 'Track Kinetic Order'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 font-body text-xs hover:text-white transition-colors opacity-70 hover:opacity-100 flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-4 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <span className="font-headline font-black text-xs tracking-[0.3em] uppercase mb-8 block text-primary">
              {t.footer.company}
            </span>
            <ul className="space-y-4">
              {[t.footer.sustainability, t.footer.atelier, 'Kinetic Patents', t.auth.terms].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 font-body text-xs hover:text-white transition-colors opacity-70 hover:opacity-100 flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-4 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <span className="font-headline font-black text-xs tracking-[0.3em] uppercase mb-8 block text-primary">
              {t.footer.newsletter}
            </span>
            <div className="relative group">
              <input 
                className="bg-transparent border-0 border-b-2 border-white/10 py-4 px-0 text-white text-xs w-full focus:ring-0 focus:border-primary placeholder:text-slate-600 placeholder:uppercase placeholder:font-black placeholder:tracking-widest transition-all" 
                placeholder="Email coordinates" 
                type="email"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-primary material-symbols-outlined hover:translate-x-2 transition-transform">
                arrow_forward
              </button>
            </div>
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] mt-6 leading-relaxed">
              {t.footer.newsDesc}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="font-body text-[10px] uppercase font-black tracking-widest text-slate-500">
            © 2024 CNSport Atelier. Engineered for High Performance.
          </span>
          <div className="flex flex-wrap justify-center gap-10">
            {['Privacy Protocol', 'Cookies', 'Kinetic Accessibility', 'Cyber Security'].map((link) => (
              <Link key={link} href="#" className="text-slate-500 font-body text-[10px] uppercase font-black tracking-widest hover:text-white transition-colors opacity-60 hover:opacity-100">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
