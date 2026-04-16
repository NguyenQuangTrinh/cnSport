'use client';

import React from 'react';
import { 
  ChevronLeft, 
  Check, 
  DollarSign, 
  Package, 
  AlertCircle, 
  Hash, 
  TrendingDown,
  Rocket,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { InventoryData, ProductStatus } from '@/types/product';
import { FormField } from './FormField';
import { useTranslation } from '@/hooks/useTranslation';

interface StepInventoryProps {
  data: InventoryData;
  onUpdate: (data: Partial<InventoryData>) => void;
  onBack: () => void;
  onFinish: () => void;
  isSubmitting?: boolean;
}

export const StepInventory: React.FC<StepInventoryProps> = ({ 
  data, 
  onUpdate, 
  onBack, 
  onFinish,
  isSubmitting = false
}) => {
  const t = useTranslation();
  const isComplete = data.price && data.stockQuantity !== '' && data.sku;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Pricing & Stock */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
           <div className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-10">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900 leading-none flex items-center gap-4">
                <span className="p-2.5 bg-green-500/10 rounded-2xl text-green-600"><DollarSign size={24} /></span>
                {t.admin.create.inventoryPage.commercial}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <FormField label={t.admin.create.inventoryPage.price} required helpText="Retail price (USD)">
                    <div className="relative group">
                       <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors font-black">$</div>
                       <input 
                         type="number"
                         value={data.price}
                         onChange={(e) => onUpdate({ price: Number(e.target.value) })}
                         className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-12 pr-6 py-5 text-lg font-black placeholder:text-slate-200 transition-all outline-none"
                         placeholder="0.00"
                       />
                    </div>
                 </FormField>

                 <FormField label={t.admin.create.inventoryPage.compare} helpText="Show strike-through price">
                    <div className="relative group">
                       <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-500 transition-colors font-black">$</div>
                       <input 
                         type="number"
                         value={data.comparePrice}
                         onChange={(e) => onUpdate({ comparePrice: Number(e.target.value) })}
                         className="w-full bg-slate-50 border-2 border-transparent focus:border-slate-100 focus:bg-white rounded-2xl pl-12 pr-6 py-5 text-lg font-black text-slate-400 placeholder:text-slate-200 transition-all outline-none"
                         placeholder="0.00"
                       />
                    </div>
                 </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50">
                 <FormField label={t.admin.create.inventoryPage.stock} required>
                    <div className="relative group">
                       <Package className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={20} strokeWidth={2.5} />
                       <input 
                         type="number"
                         value={data.stockQuantity}
                         onChange={(e) => onUpdate({ stockQuantity: Number(e.target.value) })}
                         className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-14 pr-6 py-5 text-sm font-black placeholder:text-slate-200 transition-all outline-none uppercase"
                         placeholder="Current Inventory Count"
                       />
                    </div>
                 </FormField>

                 <FormField label={t.admin.create.inventoryPage.threshold} helpText="Notify when below this count">
                    <div className="relative group">
                       <AlertCircle className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={20} strokeWidth={2.5} />
                       <input 
                         type="number"
                         value={data.lowStockThreshold}
                         onChange={(e) => onUpdate({ lowStockThreshold: Number(e.target.value) })}
                         className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-14 pr-6 py-5 text-sm font-black placeholder:text-slate-200 transition-all outline-none"
                         placeholder="e.g. 5"
                       />
                    </div>
                 </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50">
                 <FormField label="Inventory SKU" required>
                    <div className="relative group">
                       <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={20} strokeWidth={2.5} />
                       <input 
                         type="text"
                         value={data.sku}
                         onChange={(e) => onUpdate({ sku: e.target.value })}
                         className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl pl-14 pr-6 py-5 text-sm font-black placeholder:text-slate-200 transition-all outline-none"
                         placeholder="BARCODE / SKU ID"
                       />
                    </div>
                 </FormField>

                 <FormField label={t.admin.create.inventoryPage.status}>
                    <select 
                      value={data.status}
                      onChange={(e) => onUpdate({ status: e.target.value as ProductStatus })}
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-8 py-5 text-sm font-black uppercase tracking-widest appearance-none transition-all outline-none"
                    >
                       <option value={ProductStatus.DRAFT}>SAVE AS DRAFT</option>
                       <option value={ProductStatus.ACTIVE}>PUBLISH IMMEDIATELY</option>
                       <option value={ProductStatus.INACTIVE}>INACTIVE / ARCHIVED</option>
                    </select>
                 </FormField>
              </div>
           </div>

           <div className="bg-slate-900 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                 <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center text-primary-fixed border border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-500">
                    <Rocket size={32} strokeWidth={1} />
                 </div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">{t.admin.create.inventoryPage.ready}</h3>
                 <p className="text-xs font-semibold text-white/50 leading-relaxed uppercase tracking-[0.2em] max-w-sm">
                    Upon confirmation, your high-performance product will be integrated into the global matching engine and storefront.
                 </p>
                 <div className="h-2 w-48 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[95%] animate-pulse"></div>
                 </div>
              </div>
              
              <div className="absolute top-[-20%] right-[-10%] w-[180px] h-[180px] bg-primary/10 rounded-full blur-[80px]"></div>
           </div>
        </div>

        {/* Right Sidebar: Analytics Guide */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 space-y-10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 italic mb-4">{t.admin.create.inventoryPage.strategy}</p>
              
              <div className="space-y-8">
                 <div className="flex gap-5">
                    <TrendingDown className="text-primary mt-1" size={20} strokeWidth={2.5} />
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Dynamic Discounting</p>
                       <p className="text-[11px] font-medium text-slate-400 lowercase italic">Compare-at price creates visual urgency during sales events.</p>
                    </div>
                 </div>
                 
                 <div className="flex gap-5">
                    <div className="w-8 h-8 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-black text-[10px] shrink-0">AI</div>
                    <div className="space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-widest text-slate-800">Global Logistics</p>
                       <p className="text-[11px] font-medium text-slate-400 lowercase italic">Sync SKU with our 3PL network for automated fulfillment.</p>
                    </div>
                 </div>
              </div>

              <div className="pt-10 border-t border-slate-50">
                 <div className="p-8 bg-green-500/5 rounded-[2.5rem] border border-green-500/10 space-y-4">
                    <div className="flex items-center gap-3">
                       <Sparkles size={16} className="text-primary" />
                       <span className="text-[9px] font-black uppercase tracking-widest text-primary">Conversion Tip</span>
                    </div>
                    <p className="text-[10px] font-black uppercase text-slate-500 leading-relaxed tracking-wider">
                       Psychologically, prices ending in <span className="text-primary text-xs">.99</span> see a 12% improvement in conversion for recreational athletes.
                    </p>
                 </div>
              </div>
           </div>

           <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 text-center animate-pulse">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">Phase 5 Complete</span>
           </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-16 flex justify-between items-center pt-10 border-t border-slate-100">
        <button 
          disabled={isSubmitting}
          onClick={onBack}
          className="px-10 py-5 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all flex items-center gap-3 group disabled:opacity-50"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" size={16} strokeWidth={2} />
          {t.admin.create.media}
        </button>
        <button 
          disabled={!isComplete || isSubmitting}
          onClick={onFinish}
          className={`px-14 py-6 rounded-[2rem] text-xs uppercase tracking-[0.2em] font-black flex items-center gap-4 transition-all ${
            isComplete && !isSubmitting
              ? 'bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 group'
              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-3">
               <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
               SYSTEM UPDATING...
            </div>
          ) : (
            <>
              {t.admin.create.finish}
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
