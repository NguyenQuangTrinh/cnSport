'use client';

import React from 'react';

interface PerformanceSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  minLabel?: string;
  maxLabel?: string;
  onChange: (value: number) => void;
  className?: string;
}

export const PerformanceSlider: React.FC<PerformanceSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  minLabel,
  maxLabel,
  onChange,
  className = '',
}) => {
  return (
    <div className={`col-span-2 py-4 ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest leading-none">
          {label}
        </label>
        <span className="text-xs font-black text-primary px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 shadow-sm shadow-primary/5">
          {value} {unit}
        </span>
      </div>
      
      <div className="relative h-6 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-primary transition-all duration-300"
          style={{
            background: `linear-gradient(to right, #006b0a 0%, #006b0a ${( (value - min) / (max - min) ) * 100}%, #e2e8f0 ${( (value - min) / (max - min) ) * 100}%, #e2e8f0 100%)`
          }}
        />
      </div>
      
      {(minLabel || maxLabel) && (
        <div className="flex justify-between mt-3">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">
            {minLabel || `${min}${unit}`}
          </span>
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">
            {maxLabel || `${max}${unit}`}
          </span>
        </div>
      )}
    </div>
  );
};
