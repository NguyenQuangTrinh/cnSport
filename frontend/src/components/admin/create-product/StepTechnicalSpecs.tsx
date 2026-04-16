'use client';

import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Settings, 
  Info,
  Activity,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { MacroCategory, TechnicalSpecsData, ClassificationData } from '@/types/product';
import { SpecsRacket } from './SpecsRacket';
import { SpecsBall } from './SpecsBall';
import { SpecsRunning } from './SpecsRunning';
import { SpecsFitness } from './SpecsFitness';
import { SpecsAquatics } from './SpecsAquatics';
import { useTranslation } from '@/hooks/useTranslation';

interface StepTechnicalSpecsProps {
  classification: ClassificationData;
  data: Partial<TechnicalSpecsData>;
  onUpdate: (data: Partial<TechnicalSpecsData>) => void;
  onBack: () => void;
  onNext: () => void;
}

export const StepTechnicalSpecs: React.FC<StepTechnicalSpecsProps> = ({ 
  classification, 
  data, 
  onUpdate, 
  onBack, 
  onNext 
}) => {
  const t = useTranslation();

  const renderSpecForm = () => {
    switch (classification.macroCategory) {
      case MacroCategory.RACKET:
        return <SpecsRacket data={data as any} onUpdate={onUpdate as any} />;
      case MacroCategory.BALL:
        return <SpecsBall data={data as any} onUpdate={onUpdate as any} />;
      case MacroCategory.OUTDOOR:
        return <SpecsRunning data={data as any} onUpdate={onUpdate as any} />;
      case MacroCategory.FITNESS:
        return <SpecsFitness data={data as any} onUpdate={onUpdate as any} />;
      case MacroCategory.AQUATICS:
        return <SpecsAquatics data={data as any} onUpdate={onUpdate as any} />;
      default:
        return (
          <div className="p-12 text-center bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
            <Settings className="mx-auto text-slate-300 mb-4" size={48} strokeWidth={1} />
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{t.admin.create.specsPage.title}</p>
            <p className="text-xs text-slate-300 mt-2 italic">{t.admin.create.specsPage.engineSub}</p>
          </div>
        );
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-12 gap-10">
        {/* Left Column: Dynamic Form */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Settings className="text-slate-900" size={120} />
            </div>
            
            <div className="flex items-end gap-5 mb-12">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">{t.admin.create.specsPage.title}</h2>
              <div className="h-1 flex-1 bg-slate-50 mb-2 rounded-full"></div>
              <span className="text-[10px] font-black px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full uppercase tracking-widest">
                Sport: {classification.macroCategory ? ((t.nav.subcategories as any)[classification.macroCategory.toLowerCase()]?.[classification.discipline || ''] || classification.discipline?.replace('_', ' ')) : 'General'}
              </span>
            </div>

            {renderSpecForm()}
          </div>

          <div className="bg-primary/5 p-10 rounded-[3rem] border border-primary/10 flex items-start gap-6 group">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/10 text-primary shrink-0 group-hover:scale-110 transition-transform">
               <Activity size={28} />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tighter text-slate-900 mb-2">{t.admin.create.specsPage.engine}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {t.admin.create.specsPage.engineSub}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Guide & Visualization */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl group">
             <div className="relative z-10 space-y-8">
                <h4 className="text-xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
                  <span className="p-2 bg-primary/20 rounded-lg"><Info size={18} /></span>
                  {t.admin.create.specsPage.guide}
                </h4>
                
                <div className="space-y-8">
                  <div className="group/item">
                    <h5 className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-3 flex items-center gap-2">
                       <Zap size={12} className="group-hover/item:text-yellow-400 transition-colors" /> Impact Dynamics
                    </h5>
                    <p className="text-xs font-semibold text-white/60 leading-relaxed uppercase tracking-wide">
                      For elite products, impact dampening and power transfer are critical for matching with professional-level user queries.
                    </p>
                  </div>
                  
                  <div className="group/item">
                    <h5 className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-3 flex items-center gap-2">
                       <ShieldCheck size={12} className="group-hover/item:text-green-400 transition-colors" /> Professional Grade
                    </h5>
                    <p className="text-xs font-semibold text-white/60 leading-relaxed uppercase tracking-wide">
                      Any technical metric exceeding the 7.5 threshold triggers "Professional Grade" badging on the global storefront.
                    </p>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-white/5 rounded-[2rem] border border-white/10 italic text-[11px] font-bold text-white/50 leading-relaxed">
                   "Precision in data entry ensures the matching engine finds the perfect athlete for this product."
                </div>
             </div>
             
             {/* BG FX */}
             <div className="absolute top-[-20%] right-[-10%] w-[150px] h-[150px] bg-primary/20 rounded-full blur-[80px]"></div>
          </div>

          <div className="group relative overflow-hidden rounded-[3rem] h-[340px] shadow-2xl">
             <img 
               src="https://lh3.googleusercontent.com/d/1vN_N1qI1L_I1L_I1L_I1L_I1L_I1L_I1" 
               alt="Sport Visualization" 
               className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
             <div className="absolute bottom-8 left-8 right-8">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Visual Reference</p>
                <p className="text-xl font-black text-white italic uppercase tracking-tighter">Pro-Series Infrastructure</p>
             </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-16 flex justify-between items-center pt-10 border-t border-slate-100">
        <button 
          onClick={onBack}
          className="px-10 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all flex items-center gap-3 group"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" size={16} strokeWidth={2} />
          {t.admin.create.basics}
        </button>
        <button 
          onClick={onNext}
          className="px-12 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-3 transition-all bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 group"
        >
          {t.admin.create.next}: {t.admin.create.media}
          <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};
