'use client';

import React from 'react';
import { 
  ChevronRight,
  PlusCircle,
  Lightbulb
} from 'lucide-react';
import { MacroCategory, ProductCategory, ClassificationData } from '@/types/product';
import { useTranslation } from '@/hooks/useTranslation';

interface StepClassificationProps {
  data: ClassificationData;
  onUpdate: (data: Partial<ClassificationData>) => void;
  onNext: () => void;
}

export const StepClassification: React.FC<StepClassificationProps> = ({ data, onUpdate, onNext }) => {
  const t = useTranslation();

  const macroCategories = [
    {
      id: MacroCategory.RACKET,
      label: t.nav.racket,
      description: 'Tennis, Badminton, Squash',
      icon: 'sports_tennis',
      disciplines: [ProductCategory.BADMINTON, ProductCategory.TENNIS, ProductCategory.SQUASH, ProductCategory.TABLE_TENNIS, ProductCategory.PICKLEBALL]
    },
    {
      id: MacroCategory.BALL,
      label: t.nav.ball,
      description: 'Basketball, Soccer, Volley',
      icon: 'sports_basketball',
      disciplines: [ProductCategory.FOOTBALL, ProductCategory.BASKETBALL, ProductCategory.VOLLEYBALL, ProductCategory.HANDBALL, ProductCategory.RUGBY]
    },
    {
      id: MacroCategory.OUTDOOR,
      label: t.nav.outdoor,
      description: 'Hiking, Climbing, Camping',
      icon: 'hiking',
      disciplines: [ProductCategory.RUNNING, ProductCategory.HIKING, ProductCategory.CYCLING, ProductCategory.CLIMBING, ProductCategory.CAMPING]
    },
    {
      id: MacroCategory.FITNESS,
      label: t.nav.fitness,
      description: 'Weights, Yoga, Cardio',
      icon: 'fitness_center',
      disciplines: [ProductCategory.YOGA, ProductCategory.GYM, ProductCategory.CROSSFIT, ProductCategory.BOXING, ProductCategory.FITNESS]
    },
    {
      id: MacroCategory.AQUATICS,
      label: t.nav.water,
      description: 'Swimming, Diving, Surf',
      icon: 'pool',
      disciplines: [ProductCategory.SWIMMING, ProductCategory.SURFING, ProductCategory.KAYAKING, ProductCategory.DIVING]
    }
  ];

  const selectedMacro = macroCategories.find(c => c.id === data.macroCategory);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Category Selection */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-3">
              <span className="w-2 h-7 bg-primary rounded-full shadow-lg shadow-primary/20"></span>
              {t.admin.create.classificationPage.primary}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {macroCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onUpdate({ macroCategory: cat.id, discipline: null })}
                  className={`group p-8 rounded-3xl flex flex-col items-center gap-5 border-2 transition-all duration-500 relative overflow-hidden ${
                    data.macroCategory === cat.id
                      ? 'border-primary bg-primary/5 shadow-xl shadow-primary/10'
                      : 'border-slate-50 bg-slate-50/50 hover:border-primary/20 hover:bg-white hover:shadow-lg'
                  }`}
                >
                  <span className="material-symbols-outlined text-5xl text-primary transition-transform duration-500 group-hover:scale-110 group-active:scale-95 leading-none">
                    {cat.icon}
                  </span>
                  <div className="text-center relative z-10 w-full">
                    <p className={`font-black text-xs tracking-widest uppercase mb-1 ${
                      data.macroCategory === cat.id ? 'text-primary' : 'text-slate-800'
                    }`}>
                      {cat.label}
                    </p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest opacity-60 line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                  
                  {data.macroCategory === cat.id && (
                    <div className="absolute top-3 right-3">
                      <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-white text-[12px] font-black">check</span>
                      </div>
                    </div>
                  )}
                </button>
              ))}
              
              <button className="group p-8 rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/30 flex flex-col items-center justify-center gap-3 hover:border-primary/30 hover:bg-white transition-all duration-500">
                <PlusCircle className="text-slate-300 group-hover:text-primary transition-colors" size={32} strokeWidth={1.5} />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-primary">Other Sport</p>
              </button>
            </div>
          </div>

          {/* Discipline Selection */}
          <div className={`bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 transition-all duration-700 ${
            data.macroCategory ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-10 invisible'
          }`}>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-3 text-slate-800">
              <span className="w-2 h-7 bg-green-500 rounded-full shadow-lg shadow-green-500/20"></span>
              {t.admin.create.classificationPage.discipline}
            </h2>
            <div className="flex flex-wrap gap-4">
              {selectedMacro?.disciplines.map((discipline) => (
                <button
                  key={discipline}
                  onClick={() => onUpdate({ discipline })}
                  className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 border-2 ${
                    data.discipline === discipline
                      ? 'bg-primary text-white border-primary shadow-xl shadow-primary/30 scale-105'
                      : 'bg-slate-50 border-slate-50 text-slate-500 hover:bg-white hover:border-slate-200 hover:text-slate-800'
                  }`}
                >
                  {(t.nav.subcategories as any)[data.macroCategory?.toLowerCase() || 'racket']?.[discipline] || discipline.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Preview & Meta */}
        <div className="col-span-12 lg:col-span-4 space-y-6 lg:sticky lg:top-8">
          <div className="bg-primary p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-primary/30 group">
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10 shadow-xl group-hover:rotate-12 transition-transform duration-500">
                <Lightbulb className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-black italic uppercase tracking-tighter mb-4 leading-none">{t.admin.create.classificationPage.foundations}</h3>
              <p className="text-xs font-medium text-white/80 leading-relaxed uppercase tracking-wide">
                {t.admin.create.classificationPage.foundationsSub}
              </p>
            </div>
            
            {/* Kinetic Background Elements */}
            <div className="absolute top-[-20%] right-[-10%] w-[150px] h-[150px] bg-white/10 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[200px] h-[200px] bg-white/5 rounded-full blur-[60px]"></div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center justify-between">
              {t.admin.create.classificationPage.summary}
              <span className="w-10 h-[1px] bg-slate-100"></span>
            </p>
            <div className="space-y-6">
              <div className="flex justify-between items-end pb-3 border-b border-slate-50">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.admin.create.classificationPage.primary}</span>
                <span className="text-xs font-black uppercase tracking-tighter text-slate-800 italic">
                  {selectedMacro ? selectedMacro.label : '---'}
                </span>
              </div>
              <div className="flex justify-between items-end pb-4 border-b border-slate-50">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.admin.create.classificationPage.discipline}</span>
                <span className="text-xs font-black uppercase tracking-tighter text-slate-800 italic">
                  {data.discipline ? ((t.nav.subcategories as any)[data.macroCategory?.toLowerCase() || 'racket']?.[data.discipline] || data.discipline.replace('_', ' ')) : '---'}
                </span>
              </div>
              <div className="flex justify-between items-center py-4 bg-slate-50 px-6 rounded-3xl mt-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Template Engine</span>
                <span className="text-[9px] bg-primary/10 text-primary px-3 py-1 rounded-full font-black uppercase tracking-widest border border-primary/20">
                  {data.macroCategory ? `KINETIC-${data.macroCategory}-V3` : 'STNDRD-V3'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation Buttons */}
      <div className="mt-16 flex justify-between items-center pt-10 border-t border-slate-100">
        <button 
          className="px-10 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 hover:text-error hover:bg-error/5 transition-all flex items-center gap-3 group"
        >
          <span className="material-symbols-outlined text-[16px] group-hover:rotate-12 transition-transform">close</span>
          {t.admin.create.discard}
        </button>
        <div className="flex gap-5">
          <button className="px-10 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all">
            {t.admin.create.saveLater}
          </button>
          <button 
            disabled={!data.discipline}
            onClick={onNext}
            className={`px-12 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-3 transition-all ${
              data.discipline 
                ? 'bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 group'
                : 'bg-slate-100 text-slate-300 cursor-not-allowed'
            }`}
          >
            {t.admin.create.next}: {t.admin.create.basics}
            <ChevronRight className={`group-hover:translate-x-1 transition-transform ${data.discipline ? 'text-white' : 'text-slate-300'}`} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
