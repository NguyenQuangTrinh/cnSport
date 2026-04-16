'use client';

import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { ProductCard } from '../shared/ProductCard';

export const ProductGrid: React.FC = () => {
  const t = useTranslation();

  const products = [
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOT_xovdqksNWOlOPY1lpj1cBiZeWKTcx5EMiPWWGMxlgqqCisvzYirZ2PGob0O0ZBedOblKKpX-WjlFYNsSc6Z6T_IAFq83Ef9i-tZp0-bvuLXAycWYTRs6YlVhR7KCCG0_M5ka3GMmiiGHe8gcUcVcj87NBFYTJ6Qn9Gm5HSql0SinIAsLyY71qD15CoLtyf1zXuMgg0SYliQ_Ly_HgpkTATjwNtwe47SkYGl-kgDXoAXR2DiDSVKKIRBFXFphlKtFSJo2S8NyB9",
      category: "Training / Footwear",
      name: "Vortex Elite X1",
      price: "$240.00",
      tag: "New",
      icon: "bolt"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-UU9Thyf85oX3FKmYvlcogcG5deg3PzXjXQyqg3HCKvqFhhxzWtzR0OwxK1lwgGKPPyTLQCbpADNubjHJJy6zENdlF9KztHQinmOEDv2bUWnQ52TGaWvfzCexY3qXAkwHWa1r2xycT1qqZb7FBW3V4dH2JpsElkYSOMhzdAA3vJ6Fsfx8jyW_xBM7d_3MWep3o9Iig4aDQcrutbD8ZrjzFBjT-vUI8WZOA-K3hmrkGOwUGhRsQY0fIauXv5tTVlBI1sEpUCbgQi_d",
      category: "Field / Equipment",
      name: "Apex Match Ball",
      price: "$160.00",
      icon: "air"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFZvHtsttaF8VgS8GXU3w7UuIK77ZppXtd4zgDzFrZHllXk99vt6HKeni-QoTUOMG07KtGwBR3iyIOMtZZp7MLsD4HoFt6Mad-ylzALORWACvipRYbvTkxHhCk8-FMvcJUXONuJXbfJgKiT5xq1nlDeK723cduBOErep_-vRGdWeQ6ty1oGp7R3_KBnMRFNRuGFAnZh7kAqYd066P71O5IDLB6Ur6CY9cL6jd6DgskopKc-ZNIJLGxl1m70jR5fO_-2EcZvj197CBC",
      category: "Outdoor / Footwear",
      name: "Terra-Form Pro",
      price: "$310.00",
      icon: "terrain"
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6MUCZSLBK2Dy3Ydk7EipnnqBX6VWBdV0TpxYKy5WVo1u3epO7VqKOe2-Z4y6SokNCUU_q4HmMUfLWIOiUa6c1bKnKqYZUzbh075H-Nupkbctmy7Uc8dq0JtvuMZ9buDMWHaVaULnUDDkXb6Msu20YJolrkUxJeF_gBokfsRUMtymvoPJZNMMGvEerndykEfJDHjnFuC17M2OzK6eyrYG7tX3r-020HwFUCwgJNdIjJEgdEg2-TpdVoBFvTRFSetlk3pRBHWqxh-nt",
      category: "Racket / Equipment",
      name: "Swift-Strike V2",
      price: "$285.00",
      icon: "weight"
    }
  ];

  return (
    <section className="py-32 px-8 max-w-[1920px] mx-auto bg-surface-container-low">
      <div className="flex flex-col items-center text-center mb-24 animate-in fade-in slide-in-from-bottom-6 duration-700">
        <span className="text-primary font-headline font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">
          {t.home.latestDrops}
        </span>
        <h2 className="text-5xl md:text-7xl font-headline font-black tracking-tighter text-on-surface uppercase italic leading-none">
          {t.home.newArrivals}
        </h2>
        <div className="w-24 h-1.5 bg-primary mt-8 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <div key={product.name} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ transitionDelay: `${index * 100}ms` }}>
            <ProductCard {...product} />
          </div>
        ))}
      </div>
      
      <div className="mt-20 flex justify-center">
        <button className="px-12 py-5 bg-white border border-outline-variant/20 rounded-full font-headline font-black text-xs tracking-[0.2em] text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-500 shadow-xl shadow-black/5 uppercase">
          Explore Academy Equipment
        </button>
      </div>
    </section>
  );
};
