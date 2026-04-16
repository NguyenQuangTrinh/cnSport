'use client';

import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Image as ImageIcon, 
  Upload, 
  X, 
  Box, 
  Eye, 
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { MediaData } from '@/types/product';
import { FormField } from './FormField';
import { useTranslation } from '@/hooks/useTranslation';

interface StepMediaProps {
  data: MediaData;
  onUpdate: (data: Partial<MediaData>) => void;
  onBack: () => void;
  onNext: () => void;
}

export const StepMedia: React.FC<StepMediaProps> = ({ data, onUpdate, onBack, onNext }) => {
  const t = useTranslation();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Mock image upload: create a blob URL
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      onUpdate({ images: [...data.images, url] });
    }
  };

  const removeImage = (index: number) => {
    onUpdate({ images: data.images.filter((_, i) => i !== index) });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Media Uploads */}
        <div className="col-span-12 lg:col-span-8 space-y-10">
          <div className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
             <div className="flex items-center justify-between mb-10">
               <h2 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900 leading-none flex items-center gap-4">
                 <span className="p-2.5 bg-primary/10 rounded-2xl text-primary"><ImageIcon size={24} /></span>
                 {t.admin.create.mediaPage.gallery}
               </h2>
               <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{data.images.length} / 8 slots used</span>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {data.images.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-3xl overflow-hidden border-2 border-slate-50 group relative shadow-lg shadow-slate-200/50 animate-in zoom-in-95">
                    <img src={img} alt={`Product ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                       <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-900 hover:text-primary transition-colors shadow-xl"><Eye size={18} /></button>
                       <button onClick={() => removeImage(idx)} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-900 hover:text-error transition-colors shadow-xl"><X size={18} /></button>
                    </div>
                    {idx === 0 && (
                      <div className="absolute top-4 left-4 bg-primary text-white text-[8px] font-black uppercase px-3 py-1.5 rounded-lg shadow-lg shadow-primary/20 tracking-widest border border-white/20">HERO</div>
                    )}
                  </div>
                ))}

                {data.images.length < 8 && (
                  <label className="aspect-square rounded-[2rem] border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white hover:border-primary/30 hover:scale-105 transition-all text-slate-400 hover:text-primary group duration-500">
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    <div className="w-14 h-14 rounded-[1.5rem] bg-white shadow-xl shadow-slate-200/20 flex items-center justify-center transition-all group-hover:shadow-primary/10 group-hover:-translate-y-1">
                       <Upload size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Add Media</span>
                  </label>
                )}
             </div>

             <div className="mt-12 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
               <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm"><Sparkles size={20} /></div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t.admin.create.mediaPage.optimization}</p>
               </div>
               <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide leading-relaxed italic">
                 For professional results, use high-contrast images on neutral backgrounds. Minimum resolution: 1200x1200px. Aspect ratio 1:1 preferred.
               </p>
             </div>
          </div>

          <div className="bg-slate-900 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
               <div className="w-32 h-32 bg-white/5 rounded-[2.5rem] backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:rotate-12 transition-transform duration-700">
                  <Box className="text-primary-fixed" size={56} strokeWidth={1} />
               </div>
               <div className="flex-1 text-center md:text-left space-y-4">
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white uppercase">{t.admin.create.mediaPage.visualization}</h3>
                  <p className="text-xs font-semibold text-white/50 leading-relaxed uppercase tracking-widest max-w-sm">
                    Enhance your listing with interactive 3D assets. High-performing products with AR/VR visualization see a 45% lift in athlete engagement.
                  </p>
                  
                  <div className="flex items-center justify-center md:justify-start gap-4 h-full pt-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={data.has3DAsset} 
                        onChange={(e) => onUpdate({ has3DAsset: e.target.checked })} 
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      <span className="ml-4 text-[10px] font-black uppercase tracking-widest text-[#59ee50]">{t.admin.create.mediaPage.enable3d}</span>
                    </label>
                  </div>
               </div>
             </div>

             {/* Asset URL Input (Dynamic) */}
             {data.has3DAsset && (
               <div className="relative z-10 mt-10 pt-10 border-t border-white/10 animate-in slide-in-from-top-4">
                  <FormField label="3D Model URL (.GLB / .USDZ)" className="text-white/60">
                    <div className="relative">
                       <Layers className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-primary transition-colors" size={20} />
                       <input 
                         type="text"
                         value={data.modelUrl}
                         onChange={(e) => onUpdate({ modelUrl: e.target.value })}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-8 py-5 text-sm font-black text-white focus:bg-white/10 focus:border-primary/40 transition-all outline-none"
                         placeholder="Paste secure asset link..."
                       />
                    </div>
                  </FormField>
               </div>
             )}

             {/* Kinetic Graphics */}
             <div className="absolute top-[-20%] right-[-10%] w-[150px] h-[150px] bg-primary/20 rounded-full blur-[80px]"></div>
          </div>
        </div>

        {/* Right Sidebar: Tips & Warnings */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 space-y-10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 italic mb-4">{t.admin.create.mediaPage.checklist}</p>
              
              <ul className="space-y-8">
                 <li className="flex gap-5">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary transition-colors font-black text-[10px]">01</div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">High Contrast Hero</p>
                       <p className="text-[11px] font-medium text-slate-400 lowercase italic">Ensure the main image is clear and engaging.</p>
                    </div>
                 </li>
                 <li className="flex gap-5">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-black text-[10px]">02</div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Detail Snapshots</p>
                       <p className="text-[11px] font-medium text-slate-400 lowercase italic">Upload close-ups of technical features mentioned in Step 3.</p>
                    </div>
                 </li>
                 <li className="flex gap-5">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 font-black text-[10px]">03</div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Responsive View</p>
                       <p className="text-[11px] font-medium text-slate-400 lowercase italic">Assets will be served globally across all viewport sizes.</p>
                    </div>
                 </li>
              </ul>

              <div className="pt-10 border-t border-slate-50">
                 <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Platform Recommendation</p>
                    <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase">
                       Product listings with <span className="text-primary">3D Asset</span> coverage receive prioritized placement in category discovery.
                    </p>
                 </div>
              </div>
           </div>
           
           <button className="w-full p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-slate-200 transition-all shadow-sm hover:shadow-xl hover:shadow-slate-200/50">
              <div className="text-left space-y-1">
                 <p className="text-[11px] font-black uppercase tracking-tighter text-slate-400">{t.admin.create.next} Recommended Step</p>
                 <p className="text-sm font-black uppercase tracking-tighter italic text-slate-800">{t.admin.create.inventory}</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/5 transition-all shadow-sm">
                 <ArrowRight size={20} />
              </div>
           </button>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-16 flex justify-between items-center pt-10 border-t border-slate-100">
        <button 
          onClick={onBack}
          className="px-10 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all flex items-center gap-3 group"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" size={16} strokeWidth={2} />
          {t.admin.create.technical}
        </button>
        <button 
          onClick={onNext}
          className="px-12 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-3 transition-all bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 group"
        >
          {t.admin.create.next}: {t.admin.create.inventory}
          <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};
