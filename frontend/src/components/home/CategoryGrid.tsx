'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '../../hooks/useTranslation';

export const CategoryGrid: React.FC = () => {
  const t = useTranslation();

  return (
    <section className="py-32 w-full bg-background">
      <div className="px-8 max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl animate-in fade-in slide-in-from-left-6 duration-700">
            <span className="text-primary font-headline font-black tracking-[0.3em] uppercase text-[10px] mb-4 block">
              The Atelier Selection
            </span>
            <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter text-on-surface mb-6 uppercase italic">
              {t.home.disciplines}
            </h2>
            <p className="text-on-surface-variant/80 font-body text-lg leading-relaxed max-w-xl">
              {t.home.disciplinesSub}
            </p>
          </div>
          <button className="text-primary font-headline font-black text-xs border-b-2 border-primary/20 pb-1 hover:border-primary transition-all uppercase tracking-widest group flex items-center gap-2">
            {t.home.viewAll}
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[1000px] md:h-[700px]">
          {/* Main: Racket Sports */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden cursor-pointer bg-surface-container rounded-2xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9Whzc1vEmXFGt-iX-86cdOVXUB7KX1GZj2bJImwWwfhGSUrDvc7Ok9fY_9Z-Rgz0g23mo_on60aMqO5_ANgLOHXhoSdclv4OIMlllkRtaEFK4vx8n1u95ZEWefl6IToeoyJHuBRBzqwdrWDm0mbQzUAFP-hA_bY-Fd0lNKonYgYvcR7v7fEBUwS3aVQI4BL7wqv0nnkTwVkdBvp-fR6OtLiTRRqrTpsTwJuISYL03rScSGNWzzfG5zTApsi9XYypuX53PEdOURaiq" 
              alt="Badminton Rackets" 
              fill
              className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale-[0.5] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 transition-opacity group-hover:opacity-60"></div>
            <div className="absolute bottom-10 left-10 transition-transform duration-500 group-hover:-translate-y-2">
              <div className="w-12 h-12 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center border border-primary/30 mb-4 group-hover:bg-primary transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-2xl">sports_tennis</span>
              </div>
              <h3 className="text-white font-headline font-black text-4xl tracking-tighter uppercase italic drop-shadow-lg">
                {t.home.categories.racket}
              </h3>
              <p className="text-on-primary-container/80 text-[10px] font-black uppercase tracking-[0.4em] mt-2 border-l-2 border-primary pl-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                {t.home.categories.racketSub}
              </p>
            </div>
          </div>

          {/* Basketball */}
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden cursor-pointer bg-surface-container rounded-2xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtrRTeQtcKvVB3y1x8vUqXj1QIFMXv2EPZ5OAM4VV_uB3I9gcqU_zC8Y3QTw7N1vRfb7TheqVyA63MQKf2Yuy5TDKA0Ks4t224_rg6eVU3347olB_Bud-1hNBGRX4pt28FOwI06I1MP2MXipRwku9ZoFG9wM0rvs26KsjBj2_W39HddqC48oiymJhykMureY5peox9OvuTWF7-B1MLNL98cNuvnzgDiof7v1k3nbjHo1CeFWfeLpVfdNafw7a7tHvQtAwJV1zxtD2X" 
              alt="Basketball" 
              fill
              className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale-[0.8] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="text-primary material-symbols-outlined text-2xl mb-1 group-hover:scale-110 transition-transform">sports_basketball</span>
              <h3 className="text-white font-headline font-black text-xl tracking-tighter uppercase italic">{t.home.categories.ball}</h3>
            </div>
          </div>

          {/* Outdoor */}
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden cursor-pointer bg-surface-container rounded-2xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHqPzOFkrqD7EeOzL9dXsU6jet8KsYRo7uFZd6vyNXfFm35dCXNdmaN3rQn-4v-r31404JYDM3jRH1H_5DXjokoVjz_Stsa7GNoR0cDv98YznrO21Xq8ZzIFkT8Dqm92dsL15CBFif7NS8HrB5CEvA5R0jgbWTVbvhADK-jhL6MfZ2-qk5WHOKZXO6HlCXapL6cKowH2KAKKPL0zjWvpQCWgjM_V8LYRlgJtxXxbuKFcY_Im6xzxWLeYhruonIAaNF61QiFU60Fi8n" 
              alt="Hiking Gear" 
              fill 
              className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale-[0.8] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="text-primary material-symbols-outlined text-2xl mb-1 group-hover:scale-110 transition-transform">hiking</span>
              <h3 className="text-white font-headline font-black text-xl tracking-tighter uppercase italic">{t.home.categories.outdoor}</h3>
            </div>
          </div>

          {/* Fitness */}
          <div className="md:col-span-2 md:row-span-1 relative group overflow-hidden cursor-pointer bg-surface-container rounded-2xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOadYJc_AscWqAOpyjV6ZCeVMZpACJdnDUhKXukSbyfKwW5Np8w0AfDOh11DouWP2q-k8lkzrkUCrFGtcEEB_ooXcZgPLIWTOY6ZSVtqakqN-OoFUIo5eZ72JM4yu8Wr-PfNxXQudWXD5WDpZVMBA1LFqSH4WBZfpKAMlhafrm5bpKOk7XSoRDSFeBIntxhmS-DOrP7kjKNVMaiaMCW07IhfSDFyZuWW9KQ62Oav_mzciWPfHlwTWRZF6z6DTP0HMgRR238FGhWtBA" 
              alt="Fitness Center" 
              fill
              className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale-[0.8] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="text-primary material-symbols-outlined text-2xl mb-1 group-hover:scale-110 transition-transform">fitness_center</span>
              <h3 className="text-white font-headline font-black text-xl tracking-tighter uppercase italic">{t.home.categories.fitness}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
