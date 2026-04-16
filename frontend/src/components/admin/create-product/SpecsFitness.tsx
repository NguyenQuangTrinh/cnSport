'use client';

import React from 'react';
import { FitnessSpecsData } from '@/types/product';
import { FormField } from './FormField';

interface SpecsFitnessProps {
  data: Partial<FitnessSpecsData>;
  onUpdate: (data: Partial<FitnessSpecsData>) => void;
}

export const SpecsFitness: React.FC<SpecsFitnessProps> = ({ data, onUpdate }) => {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 animate-in fade-in duration-500">
      <FormField label="Equipment Type">
        <select
          value={data.equipmentType || ''}
          onChange={(e) => onUpdate({ equipmentType: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select equipment class</option>
          <option value="Dumbbells / Free Weights">Dumbbells / Free Weights</option>
          <option value="Cardio Machine">Cardio Machine</option>
          <option value="Strength Bench">Strength Bench</option>
          <option value="Yoga / Floor Mat">Yoga / Floor Mat</option>
          <option value="Functional Trainer">Functional Trainer</option>
        </select>
      </FormField>

      <FormField label="Max Weight Capacity (kg)">
        <div className="relative">
          <input
            type="number"
            value={data.maxWeightCapacityKg || ''}
            onChange={(e) => onUpdate({ maxWeightCapacityKg: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 150"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">kg</span>
        </div>
      </FormField>

      <FormField label="Main Material">
        <input
          type="text"
          value={data.material || ''}
          onChange={(e) => onUpdate({ material: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
          placeholder="e.g. Industrial Steel / High-Density Foam"
        />
      </FormField>

      <div className="col-span-2 grid grid-cols-3 gap-6">
        <FormField label="Length (cm)">
          <input
            type="number"
            value={data.lengthCm || ''}
            onChange={(e) => onUpdate({ lengthCm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="Length"
          />
        </FormField>
        <FormField label="Width (cm)">
          <input
            type="number"
            value={data.widthCm || ''}
            onChange={(e) => onUpdate({ widthCm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="Width"
          />
        </FormField>
        <FormField label="Height (cm)">
          <input
            type="number"
            value={data.heightCm || ''}
            onChange={(e) => onUpdate({ heightCm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="Height"
          />
        </FormField>
      </div>

      <FormField label="Resistance Levels (if applicable)">
        <input
          type="number"
          value={data.resistanceLevels || ''}
          onChange={(e) => onUpdate({ resistanceLevels: Number(e.target.value) })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
          placeholder="e.g. 16"
        />
      </FormField>

      <FormField label="Certifications">
        <div className="flex flex-col gap-2">
           <div className="flex flex-wrap gap-2">
             {['CE', 'ISO 9001', 'TUV', 'RoHS'].map(cert => (
               <button 
                 key={cert}
                 onClick={() => {
                   const certs = data.certifications || [];
                   if (certs.includes(cert)) {
                     onUpdate({ certifications: certs.filter(c => c !== cert) });
                   } else {
                     onUpdate({ certifications: [...certs, cert] });
                   }
                 }}
                 className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 transition-all ${
                   (data.certifications || []).includes(cert)
                     ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                     : 'bg-slate-50 border-slate-50 text-slate-400 hover:border-slate-200'
                 }`}
               >
                 {cert}
               </button>
             ))}
           </div>
        </div>
      </FormField>
    </div>
  );
};
