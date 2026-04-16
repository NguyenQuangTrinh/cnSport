'use client';

import React from 'react';
import { AquaticsSpecsData } from '@/types/product';
import { FormField } from './FormField';

interface SpecsAquaticsProps {
  data: Partial<AquaticsSpecsData>;
  onUpdate: (data: Partial<AquaticsSpecsData>) => void;
}

export const SpecsAquatics: React.FC<SpecsAquaticsProps> = ({ data, onUpdate }) => {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 animate-in fade-in duration-500">
      <FormField label="Material Composition">
        <select
          value={data.materialComposition || ''}
          onChange={(e) => onUpdate({ materialComposition: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select aquatic material</option>
          <option value="Neoprene / Lycra">Neoprene / Lycra</option>
          <option value="Silicone (Hypoallergenic)">Silicone (Hypoallergenic)</option>
          <option value="Recycled Ocean Plastic">Recycled Ocean Plastic</option>
          <option value="Polyester / Spandex Blend">Polyester / Spandex Blend</option>
        </select>
      </FormField>

      <FormField label="UV Resistance">
        <select
          value={data.uvResistanceLevel || ''}
          onChange={(e) => onUpdate({ uvResistanceLevel: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select protection level</option>
          <option value="UPF 50+ (Maximum)">UPF 50+ (Maximum)</option>
          <option value="UPF 30+">UPF 30+</option>
          <option value="Standard">Standard</option>
        </select>
      </FormField>

      <FormField label="Chlorine Rating">
        <select
          value={data.chlorineRating || ''}
          onChange={(e) => onUpdate({ chlorineRating: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select chlorine resistance</option>
          <option value="High (Pro-Training)">High (Pro-Training)</option>
          <option value="Standard">Standard</option>
          <option value="Basic">Basic</option>
        </select>
      </FormField>

      <FormField label="Waterproof Depth (m)">
        <div className="relative">
          <input
            type="number"
            value={data.waterproofDepthM || ''}
            onChange={(e) => onUpdate({ waterproofDepthM: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 50"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">m</span>
        </div>
      </FormField>

      <FormField label="Fit / Adjustability System">
        <input
          type="text"
          value={data.fitSystem || ''}
          onChange={(e) => onUpdate({ fitSystem: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
          placeholder="e.g. Dual-Strap / SpeedFit"
        />
      </FormField>

      <FormField label="Goggles Specialization">
        <div className="flex items-center gap-4 h-full">
           <label className="relative inline-flex items-center cursor-pointer">
             <input 
               type="checkbox" 
               checked={data.hasGoggles || false} 
               onChange={(e) => onUpdate({ hasGoggles: e.target.checked })} 
               className="sr-only peer"
             />
             <div className="w-12 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
             <span className="ml-3 text-[9px] font-black uppercase tracking-widest text-slate-500">Includes Mirror Lens</span>
           </label>
        </div>
      </FormField>
    </div>
  );
};
