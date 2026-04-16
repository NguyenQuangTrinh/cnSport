'use client';

import React from 'react';
import Image from 'next/image';

interface ProductCardProps {
  image: string;
  category: string;
  name: string;
  price: string;
  tag?: string;
  icon?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ image, category, name, price, tag, icon }) => {
  return (
    <div className="bg-surface-container-lowest p-5 group cursor-pointer transition-all hover:bg-white rounded-2xl border border-outline-variant/10 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 duration-500">
      <div className="aspect-[4/5] relative overflow-hidden bg-surface-container rounded-xl mb-6">
        <Image 
          src={image} 
          alt={name} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {tag && (
          <div className="absolute top-4 left-4 bg-primary text-on-primary text-[10px] font-headline font-black px-4 py-1.5 uppercase tracking-widest rounded-full shadow-lg">
            {tag}
          </div>
        )}
        
        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 scale-95 group-hover:scale-100 duration-500">
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all shadow-xl">
            <span className="material-symbols-outlined">add_shopping_cart</span>
          </button>
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all shadow-xl">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        </div>
      </div>
      
      <div className="flex justify-between items-start mb-3 px-1">
        <div>
          <p className="text-outline text-[10px] font-black uppercase tracking-[0.2em] mb-1">{category}</p>
          <h4 className="text-on-surface font-headline font-black text-lg tracking-tight group-hover:text-primary transition-colors underline-offset-4 group-hover:underline">
            {name}
          </h4>
        </div>
        <span className="text-on-surface font-headline font-black text-xl tracking-tighter italic">{price}</span>
      </div>
      
      {icon && (
        <div className="flex gap-2 items-center text-outline/60 text-[10px] font-black uppercase tracking-widest px-1">
          <span className="material-symbols-outlined text-sm text-primary/60">{icon}</span>
          <span>Technical Spec Approved</span>
        </div>
      )}
    </div>
  );
};
