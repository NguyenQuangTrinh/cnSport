'use client';

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  Plus, 
  X, 
  Type, 
  Hash, 
  Store, 
  FileText,
  Tag
} from 'lucide-react';
import { BasicInfoData } from '@/types/product';
import { FormField } from './FormField';
import { useTranslation } from '@/hooks/useTranslation';

interface StepBasicInfoProps {
  data: BasicInfoData;
  onUpdate: (data: Partial<BasicInfoData>) => void;
  onBack: () => void;
  onNext: () => void;
}

export const StepBasicInfo: React.FC<StepBasicInfoProps> = ({ data, onUpdate, onBack, onNext }) => {
  const t = useTranslation();
  const [tagInput, setTagInput] = useState('');

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !data.tags.includes(trimmed)) {
      onUpdate({ tags: [...data.tags, trimmed] });
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    onUpdate({ tags: data.tags.filter(t => t !== tag) });
  };

  const isComplete = data.name && data.sku && data.brand && data.shortDescription;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Form Section */}
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-10">
            {/* Product Name & SKU */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField label={t.admin.create.basicsPage.name} required helpText="e.g. Kinetic Whey Isolate 3.0">
                <div className="relative">
                  <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors" size={18} />
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => onUpdate({ name: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
                    placeholder="Enter aerodynamic product name"
                  />
                </div>
              </FormField>

              <FormField label={t.admin.create.basicsPage.sku} required helpText="Unique ID for sync">
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors" size={18} />
                  <input
                    type="text"
                    value={data.sku}
                    onChange={(e) => onUpdate({ sku: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
                    placeholder="e.g. CN-ISO-999"
                  />
                </div>
              </FormField>
            </div>

            {/* Brand Selection */}
            <FormField label={t.admin.create.basicsPage.brand} required>
              <div className="relative">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors" size={18} />
                <select
                  value={data.brand}
                  onChange={(e) => onUpdate({ brand: e.target.value })}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-10 py-4 text-sm font-bold appearance-none transition-all outline-none"
                >
                  <option value="" disabled>Select a high-performance brand</option>
                  <option value="CNSport Elite">CNSport Elite</option>
                  <option value="AeroFuel Athletics">AeroFuel Athletics</option>
                  <option value="Titanium Nutrition">Titanium Nutrition</option>
                  <option value="HyperDrive Labs">HyperDrive Labs</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                  <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </div>
              </div>
            </FormField>

            {/* Short Description */}
            <FormField label={t.admin.create.basicsPage.shortDesc} required helpText="Max 150 chars">
              <div className="relative">
                <FileText className="absolute left-4 top-5 text-slate-300 group-hover:text-primary transition-colors" size={18} />
                <textarea
                  value={data.shortDescription}
                  onChange={(e) => onUpdate({ shortDescription: e.target.value })}
                  maxLength={150}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-6 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none resize-none h-[100px]"
                  placeholder="A brief, high-energy summary of the product's main benefit..."
                />
                <span className="absolute bottom-4 right-4 text-[9px] font-black uppercase text-slate-300 tracking-widest leading-none">
                  {data.shortDescription.length}/150
                </span>
              </div>
            </FormField>

            {/* Detailed Description */}
            <FormField label={t.admin.create.basicsPage.detailedDesc}>
              <div className="bg-slate-50 border-2 border-transparent focus-within:border-primary/20 rounded-[2rem] overflow-hidden focus-within:bg-white transition-all">
                <div className="px-6 py-3 flex items-center gap-4 border-b border-slate-100">
                  <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition-all"><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
                  <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition-all"><span className="material-symbols-outlined text-[18px]">format_italic</span></button>
                  <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition-all"><span className="material-symbols-outlined text-[18px]">list</span></button>
                  <div className="w-px h-4 bg-slate-200"></div>
                  <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition-all"><span className="material-symbols-outlined text-[18px]">image</span></button>
                </div>
                <textarea
                  value={data.detailedDescription}
                  onChange={(e) => onUpdate({ detailedDescription: e.target.value })}
                  className="w-full bg-transparent border-none p-8 text-sm font-bold leading-relaxed outline-none min-h-[300px]"
                  placeholder="Deep dive into technical specs, benefits, and usage instructions..."
                />
              </div>
            </FormField>

            {/* Tags Input */}
            <FormField label={t.admin.create.basicsPage.tags} helpText="Improve SEO and filtering">
              <div className="flex flex-wrap gap-2 mb-4">
                {data.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-primary/20 group/tag transition-all hover:bg-primary hover:text-white">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="text-primary group-hover/tag:text-white">
                      <X size={12} strokeWidth={3} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary transition-colors" size={18} />
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag(tagInput);
                    }
                  }}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-12 py-4 text-sm font-bold placeholder:text-slate-300 transition-all outline-none"
                  placeholder="Type and press enter to add tags..."
                />
                <button 
                   onClick={() => addTag(tagInput)}
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-all group/add"
                >
                  <Plus className="group-active/add:scale-90 transition-transform" size={20} strokeWidth={3} />
                </button>
              </div>
            </FormField>
          </div>
        </div>

        {/* Right Sidebar: Preview/Help */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl group">
            <div className="relative z-10 space-y-8">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10 shadow-xl group-hover:rotate-12 transition-transform duration-500">
                <Info className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-black italic uppercase tracking-tighter leading-none mb-4">{t.admin.create.basicsPage.core}</h3>
              <p className="text-xs font-semibold text-white/70 leading-[1.8] uppercase tracking-wide">
                {t.admin.create.basicsPage.coreSub}
              </p>
              
              <ul className="space-y-6 pt-4 border-t border-white/10">
                <li className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-white/80">
                  <span className="w-5 h-5 bg-primary rounded flex items-center justify-center text-white shrink-0"><span className="material-symbols-outlined text-[12px] font-black">check</span></span>
                  Hook users with the Short Description.
                </li>
                <li className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-white/80">
                  <span className="w-5 h-5 bg-primary rounded flex items-center justify-center text-white shrink-0"><span className="material-symbols-outlined text-[12px] font-black">check</span></span>
                  Use Tags to improve SEO and filtering.
                </li>
                <li className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-white/80">
                  <span className="w-5 h-5 bg-primary rounded flex items-center justify-center text-white shrink-0"><span className="material-symbols-outlined text-[12px] font-black">check</span></span>
                  Double-check SKU for inventory sync.
                </li>
              </ul>
            </div>
            
            {/* Morphing BG */}
            <div className="absolute top-[-10%] right-[-10%] w-[180px] h-[180px] bg-primary/20 rounded-full blur-[70px] group-hover:scale-150 transition-transform duration-1000 grayscale"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[200px] h-[200px] bg-primary/10 rounded-full blur-[60px] group-hover:translate-x-12 transition-transform duration-700"></div>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-100 p-8 rounded-[3.5rem] flex flex-col items-center justify-center text-center group">
            <div className="w-full aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden mb-6 flex flex-col items-center justify-center relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
               <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <span className="material-symbols-outlined text-6xl text-slate-200 group-hover:text-primary/20 transition-all scale-100 group-hover:scale-110">image_not_supported</span>
               <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 mt-4 group-hover:text-primary transition-colors">Visual Placeholder</span>
            </div>
            <p className="text-[10px] text-slate-400 font-bold italic leading-relaxed uppercase tracking-widest">
              Live preview will update as you populate the form fields in next steps.
            </p>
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
          {t.admin.create.classification}
        </button>
        <button 
          disabled={!isComplete}
          onClick={onNext}
          className={`px-12 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-3 transition-all ${
            isComplete
              ? 'bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 group'
              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
          }`}
        >
          {t.admin.create.next}: {t.admin.create.technical}
          <ChevronRight className={`group-hover:translate-x-1 transition-transform ${isComplete ? 'text-white' : 'text-slate-300'}`} size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};
