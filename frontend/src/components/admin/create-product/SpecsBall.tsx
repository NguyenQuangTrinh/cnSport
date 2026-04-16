'use client';

import React from 'react';
import { BallSpecsData } from '@/types/product';
import { FormField } from './FormField';
import { PerformanceSlider } from './PerformanceSlider';

interface SpecsBallProps {
  data: Partial<BallSpecsData>;
  onUpdate: (data: Partial<BallSpecsData>) => void;
}

export const SpecsBall: React.FC<SpecsBallProps> = ({ data, onUpdate }) => {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 animate-in fade-in duration-500">
      <FormField label="Ball Size / Category">
        <select
          value={data.size || ''}
          onChange={(e) => onUpdate({ size: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select official size</option>
          <option value="Size 5 (Official)">Size 5 (Official)</option>
          <option value="Size 4 (Junior)">Size 4 (Junior)</option>
          <option value="Size 3 (Youth)">Size 3 (Youth)</option>
          <option value="Standard Basketball">Standard Basketball</option>
          <option value="Official Volleyball">Official Volleyball</option>
        </select>
      </FormField>

      <FormField label="Circumference (cm)">
        <div className="relative">
          <input
            type="number"
            value={data.circumferenceCm || ''}
            onChange={(e) => onUpdate({ circumferenceCm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 70"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">cm</span>
        </div>
      </FormField>

      <div className="col-span-2">
        <PerformanceSlider
          label="Inflation Pressure (PSI)"
          value={data.pressurePsiMax || 9}
          min={5}
          max={15}
          unit="PSI"
          minLabel="5 PSI (Low)"
          maxLabel="15 PSI (High)"
          onChange={(v) => onUpdate({ pressurePsiMax: v, pressurePsiMin: v - 1 })}
        />
      </div>

      <FormField label="Panel / Panel Material">
        <input
          type="text"
          value={data.panelMaterial || ''}
          onChange={(e) => onUpdate({ panelMaterial: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
          placeholder="e.g. Synthetic Leather / 32 Panels"
        />
      </FormField>

      <FormField label="Surface Texture">
        <select
          value={data.surfaceTexture || ''}
          onChange={(e) => onUpdate({ surfaceTexture: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select surface profile</option>
          <option value="Smooth">Smooth</option>
          <option value="Pebbled / Recessed">Pebbled / Recessed</option>
          <option value="Textured / Aerodynamic">Textured / Aerodynamic</option>
          <option value="Hybrid Stitching">Hybrid Stitching</option>
        </select>
      </FormField>

      <FormField label="Approval Level">
        <select
          value={data.approvalLevel || ''}
          onChange={(e) => onUpdate({ approvalLevel: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select certification</option>
          <option value="FIFA Quality Pro">FIFA Quality Pro</option>
          <option value="FIBA Approved">FIBA Approved</option>
          <option value="Professional League">Professional League</option>
          <option value="Training Grade">Training Grade</option>
          <option value="Recreational">Recreational</option>
        </select>
      </FormField>

      <FormField label="Grip Material">
        <input
          type="text"
          value={data.gripMaterial || ''}
          onChange={(e) => onUpdate({ gripMaterial: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
          placeholder="e.g. High-Traction Composite"
        />
      </FormField>
    </div>
  );
};
