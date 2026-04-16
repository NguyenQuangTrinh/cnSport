'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '../../hooks/useTranslation';

export const ExpertGuides: React.FC = () => {
  const t = useTranslation();

  const guides = [
    {
      title: "Thermal Regulation in High-Stakes Field Sports",
      sub: "Technical Analysis",
      desc: "Discover how adaptive micro-fabrics manage internal body temperature during intense aerobic exertion.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlCukft7PSGfoCps6tA23_29vbYvNpzoITQQSbEneg7zcfOAwQ1mDmmsN2C7BPrVE-5bHKMu3MI3wyf_vr7zzu2eXz3T__N4AIiPbRHXr5BCBlqvX7UN_hsGKLvgm2qhl3gZQDyKCkdht-iHYCkRBRTgHNXw1_AiuGjLovxNXpCaiVlcin2OVvSIjpq4PhFcH6og3YFHMHXX8A8A5YTGeSSQDMI5xIE1dEpc-ahyeq-toZo3X-ZopcQp2w45i3xbin0flvndkcQkRI"
    },
    {
      title: "The Physics of Vertical Propulsion: Sole Engineering",
      sub: "Biomechanics",
      desc: "An in-depth look at energy return ratios in the latest generation of carbon-plated athletic footwear.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA42yCqRh6XlbYLlXIYS8marf6rf8e2YmMt7WL8G8n9Uja4WZMJ97Ew-DKTf6UCUrzy2SIhmvJYpvlz5y56pN23qKQyMi5lJOG6ND3viD4rdUxrMaSPPYh5itDBkTKQdKn1--dDuEUxGEQmTr4uAQa_Z4md04g8v0F2RRfbvBfQ2A11hFmSQo2L3QoQtL9oDbhluSBy-NPk2t5SsVFPedlD44WKDnAHE9N1nadcVoFZvgBWZwdPpLBzeWTH1ie-lyIdAllwkWGW2CXt"
    }
  ];

  return (
    <section className="py-32 px-8 max-w-[1920px] mx-auto bg-background">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left: Sticky Info */}
        <div className="lg:col-span-4 lg:sticky lg:top-40">
          <span className="text-secondary font-headline font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">
            Expertise
          </span>
          <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter text-on-surface mb-8 uppercase leading-[1] italic">
            THE APEX <br />ETHOS <br /><span className="text-primary">{t.home.allGuides.split(' ')[1]}</span>
          </h2>
          <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-12 max-w-sm">
            {t.home.expertGuidesSub}
          </p>
          <button className="bg-on-surface text-white px-10 py-4 rounded-full font-headline font-black text-xs tracking-[0.2em] hover:bg-primary transition-all duration-300 shadow-xl shadow-black/10 uppercase">
            {t.home.allGuides}
          </button>
        </div>

        {/* Right: Article List */}
        <div className="lg:col-span-8 space-y-20">
          {guides.map((guide, index) => (
            <article key={guide.title} className="flex flex-col md:flex-row gap-10 group cursor-pointer animate-in fade-in slide-in-from-right-8 duration-700" style={{ transitionDelay: `${index * 200}ms` }}>
              <div className="md:w-1/2 aspect-video overflow-hidden rounded-2xl bg-surface-container relative">
                <Image 
                  src={guide.image} 
                  alt={guide.title} 
                  fill
                  className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
              <div className="md:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-[1px] bg-primary group-hover:w-12 transition-all"></div>
                  <span className="text-primary font-headline font-black text-[10px] tracking-widest uppercase">{guide.sub}</span>
                </div>
                <h3 className="text-3xl font-headline font-black text-on-surface tracking-tight mb-6 group-hover:text-primary transition-colors italic leading-none">
                  {guide.title}
                </h3>
                <p className="text-on-surface-variant/80 text-sm leading-relaxed mb-8 max-w-md">
                  {guide.desc}
                </p>
                <div className="flex items-center gap-3 text-on-surface font-headline font-black text-[10px] tracking-[0.3em] uppercase group-hover:text-primary transition-all">
                  Read Analysis 
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">trending_flat</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
