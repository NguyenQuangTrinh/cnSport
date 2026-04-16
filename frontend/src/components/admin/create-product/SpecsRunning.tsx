'use client';

import React from 'react';
import { RunningSpecsData } from '@/types/product';
import { FormField } from './FormField';
import { PerformanceSlider } from './PerformanceSlider';

interface SpecsRunningProps {
  data: Partial<RunningSpecsData>;
  onUpdate: (data: Partial<RunningSpecsData>) => void;
}

export const SpecsRunning: React.FC<SpecsRunningProps> = ({ data, onUpdate }) => {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 animate-in fade-in duration-500">
      <FormField label="Upper Material">
        <select
          value={data.upperMaterial || ''}
          onChange={(e) => onUpdate({ upperMaterial: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select upper material</option>
          <option value="Engineered Mesh">Engineered Mesh</option>
          <option value="Flyknit / Flyweave">Flyknit / Flyweave</option>
          <option value="Synthetic Leather">Synthetic Leather</option>
          <option value="Recycled Textile">Recycled Textile</option>
          <option value="Gore-Tex Membrane">Gore-Tex Membrane</option>
        </select>
      </FormField>

      <FormField label="Sole Type / Grip">
        <select
          value={data.soleType || ''}
          onChange={(e) => onUpdate({ soleType: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select traction profile</option>
          <option value="Rubber Lugged">Rubber Lugged</option>
          <option value="Carbon Fiber Plate">Carbon Fiber Plate</option>
          <option value="Vibram Megagrip">Vibram Megagrip</option>
          <option value="Road Surface Smooth">Road Surface Smooth</option>
          <option value="Hybrid Trail">Hybrid Trail</option>
        </select>
      </FormField>

      <FormField label="Stack Height (mm)">
        <div className="relative">
          <input
            type="number"
            value={data.stackHeightMm || ''}
            onChange={(e) => onUpdate({ stackHeightMm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 33"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">mm</span>
        </div>
      </FormField>

      <FormField label="Heel-to-Toe Drop (mm)">
        <div className="relative">
          <input
            type="number"
            value={data.dropMm || ''}
            onChange={(e) => onUpdate({ dropMm: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 8"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">mm</span>
        </div>
      </FormField>

      <FormField label="Width Category">
        <select
          value={data.widthCategory || ''}
          onChange={(e) => onUpdate({ widthCategory: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select fit</option>
          <option value="Standard / Medium">Standard / Medium</option>
          <option value="Wide (2E)">Wide (2E)</option>
          <option value="Extra Wide (4E)">Extra Wide (4E)</option>
          <option value="Narrow">Narrow</option>
        </select>
      </FormField>

      <FormField label="Waterproof Rating">
        <select
          value={data.waterproofRating || ''}
          onChange={(e) => onUpdate({ waterproofRating: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select weather resistance</option>
          <option value="None">None</option>
          <option value="Water Repellent (DWR)">Water Repellent (DWR) </option>
          <option value="Waterproof Membrane">Waterproof Membrane</option>
          <option value="Weather Guard">Weather Guard</option>
        </select>
      </FormField>

      <FormField label="Terrain Type">
        <select
          value={data.terrainType || ''}
          onChange={(e) => onUpdate({ terrainType: e.target.value })}
          className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold appearance-none transition-all outline-none"
        >
          <option value="">Select primary terrain</option>
          <option value="Road / Tarmac">Road / Tarmac</option>
          <option value="Trail / Off-road">Trail / Off-road</option>
          <option value="Track / Competition">Track / Competition</option>
          <option value="All-Mountain">All-Mountain</option>
        </select>
      </FormField>

      <FormField label="Weight (Single Shoe/g)">
        <div className="relative">
          <input
            type="number"
            value={data.weightG || ''}
            onChange={(e) => onUpdate({ weightG: Number(e.target.value) })}
            className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
            placeholder="e.g. 240"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-300 tracking-widest">g</span>
        </div>
      </FormField>
    </div>
  );
};
