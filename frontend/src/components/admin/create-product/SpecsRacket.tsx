'use client';

import React from 'react';
import { RacketSpecsData } from '@/types/product';
import { FormField } from './FormField';
import { PerformanceSlider } from './PerformanceSlider';
import { useTranslation } from '@/hooks/useTranslation';

interface SpecsRacketProps {
  data: Partial<RacketSpecsData>;
  onUpdate: (data: Partial<RacketSpecsData>) => void;
}

export const SpecsRacket: React.FC<SpecsRacketProps> = ({ data, onUpdate }) => {
  const t = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 animate-in fade-in duration-500">
      <FormField label={t.admin.specs.frameMaterial}>
        <select
          value={data.frameMaterial || ''}
          onChange={(e) => onUpdate({ frameMaterial: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">{t.admin.specs.selectTech}</option>
          <option value="High Modulus Graphite">High Modulus Graphite</option>
          <option value="Nanometric Carbon">Nanometric Carbon</option>
          <option value="Titanium Mesh">Titanium Mesh</option>
          <option value="Aero-Grade Aluminum">Aero-Grade Aluminum</option>
        </select>
      </FormField>

      <FormField label={t.admin.specs.stringType}>
        <select
          value={data.stringType || ''}
          onChange={(e) => onUpdate({ stringType: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">{t.admin.specs.selectString}</option>
          <option value="Synthetic Gut">Synthetic Gut</option>
          <option value="Multifilament">Multifilament</option>
          <option value="Natural Gut">Natural Gut</option>
          <option value="Polyester">Polyester</option>
        </select>
      </FormField>

      <div className="col-span-2">
        <PerformanceSlider
          label={`${t.admin.specs.tension} (${t.admin.specs.lbs})`}
          value={data.tensionMax || 26}
          min={15}
          max={35}
          unit={t.admin.specs.lbs}
          minLabel={`15 ${t.admin.specs.lbs} (Beginner)`}
          maxLabel={`35 ${t.admin.specs.lbs} (Pro)`}
          onChange={(v) => onUpdate({ tensionMax: v, tensionMin: v - 4 })}
        />
      </div>

      <FormField label={`${t.admin.specs.weight} (${t.admin.specs.g})`}>
        <div className="relative">
          <input
            type="number"
            value={data.weightG || ''}
            onChange={(e) => onUpdate({ weightG: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 85"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">{t.admin.specs.g}</span>
        </div>
      </FormField>

      <FormField label={`${t.admin.specs.balance} (${t.admin.specs.mm})`}>
        <div className="relative">
          <input
            type="number"
            value={data.balancePointMm || ''}
            onChange={(e) => onUpdate({ balancePointMm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 295"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px) font-black uppercase text-slate-300 tracking-widest">{t.admin.specs.mm}</span>
        </div>
      </FormField>

      <div className="col-span-2 grid grid-cols-3 gap-6 pt-6 border-t border-slate-50">
        <PerformanceSlider
          label={t.admin.specs.aero}
          value={data.aerodynamics || 5.0}
          min={1.0}
          max={10.0}
          step={0.1}
          onChange={(v) => onUpdate({ aerodynamics: v })}
          className="col-span-1"
        />
        <PerformanceSlider
          label={t.admin.specs.vibration}
          value={data.vibrationDampening || 5.0}
          min={1.0}
          max={10.0}
          step={0.1}
          onChange={(v) => onUpdate({ vibrationDampening: v })}
          className="col-span-1"
        />
        <PerformanceSlider
          label={t.admin.specs.power}
          value={data.powerIndex || 5.0}
          min={1.0}
          max={10.0}
          step={0.1}
          onChange={(v) => onUpdate({ powerIndex: v })}
          className="col-span-1"
        />
      </div>
    </div>
  );
};
