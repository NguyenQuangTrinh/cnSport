'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronLeft, 
  ChevronRight,
  Bell, 
  Settings as SettingsIcon,
  PackageCheck
} from 'lucide-react';
import { 
  CreateProductFormData, 
  ProductStatus
} from '@/types/product';
import { useTranslation } from '@/hooks/useTranslation';
import { toast } from 'react-hot-toast';

import { StepIndicator } from '@/components/admin/create-product/StepIndicator';
import { StepClassification } from '@/components/admin/create-product/StepClassification';
import { StepBasicInfo } from '@/components/admin/create-product/StepBasicInfo';
import { StepTechnicalSpecs } from '@/components/admin/create-product/StepTechnicalSpecs';
import { StepMedia } from '@/components/admin/create-product/StepMedia';
import { StepInventory } from '@/components/admin/create-product/StepInventory';

const INITIAL_DATA: CreateProductFormData = {
  classification: {
    macroCategory: null,
    discipline: null,
  },
  basicInfo: {
    name: '',
    sku: '',
    brand: '',
    shortDescription: '',
    detailedDescription: '',
    tags: [],
  },
  technicalSpecs: {},
  media: {
    images: [],
    has3DAsset: false,
    modelUrl: '',
  },
  inventory: {
    price: '',
    comparePrice: '',
    stockQuantity: '',
    lowStockThreshold: '',
    sku: '',
    status: ProductStatus.DRAFT,
  },
};

export default function CreateProductPage() {
  const router = useRouter();
  const t = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CreateProductFormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const STEPS = [
    { number: 1, label: t.admin.create.classification },
    { number: 2, label: t.admin.create.basics },
    { number: 3, label: t.admin.create.technical },
    { number: 4, label: t.admin.create.media },
    { number: 5, label: t.admin.create.inventory },
  ];

  const updateFormData = <K extends keyof CreateProductFormData>(
    key: K,
    data: Partial<CreateProductFormData[K]>
  ) => {
    setFormData(prev => ({
      ...prev,
      [key]: { ...prev[key], ...data },
    }));
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    
    // Normalize numerical types
    const submissionData = {
      ...formData,
      inventory: {
        ...formData.inventory,
        price: Number(formData.inventory.price) || 0,
        comparePrice: Number(formData.inventory.comparePrice) || 0,
        stockQuantity: Number(formData.inventory.stockQuantity) || 0,
        lowStockThreshold: Number(formData.inventory.lowStockThreshold) || 0,
      }
    };

    try {
      const response = await fetch('http://localhost:8080/api/v1/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Failed to publish product');
      
      toast.success(t.nav.hi + '! Product successfully integrated into Kinetic Engine!');
      router.push('/admin/products');
    } catch (err: any) {
      console.error('Publish failed:', err);
      toast.error(err.message || 'Integration failed. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepClassification 
            data={formData.classification}
            onUpdate={(d) => updateFormData('classification', d)}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <StepBasicInfo
            data={formData.basicInfo}
            onUpdate={(d) => updateFormData('basicInfo', d)}
            onBack={handleBack}
            onNext={handleNext}
          />
        );
      case 3:
        return (
          <StepTechnicalSpecs
            classification={formData.classification}
            data={formData.technicalSpecs}
            onUpdate={(d) => updateFormData('technicalSpecs', d)}
            onBack={handleBack}
            onNext={handleNext}
          />
        );
      case 4:
        return (
          <StepMedia
            data={formData.media}
            onUpdate={(d) => updateFormData('media', d)}
            onBack={handleBack}
            onNext={handleNext}
          />
        );
      case 5:
        return (
          <StepInventory
            data={formData.inventory}
            onUpdate={(d) => updateFormData('inventory', d)}
            onBack={handleBack}
            onFinish={handleFinish}
            isSubmitting={isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F6FF] flex flex-col font-['Be_Vietnam_Pro'] text-slate-900">
      {/* Header Sticky Context */}
      <header className="sticky top-0 z-[60] bg-white/70 backdrop-blur-2xl border-b border-slate-100/50 h-20 flex items-center px-12 justify-between shrink-0">
         <div className="flex items-center gap-8">
            <button 
              onClick={() => router.push('/admin/products')}
              className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-all group"
            >
               <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-primary/5 group-hover:text-primary transition-all">
                  <ChevronLeft size={16} strokeWidth={2} />
               </div>
               {t.admin.create.back}
            </button>
            <div className="w-px h-8 bg-slate-100"></div>
            <div className="flex flex-col">
               <h1 className="text-xl font-black italic uppercase tracking-tighter leading-none mb-1">{t.admin.products.addNew}</h1>
               <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">{t.admin.create.processor}</p>
            </div>
         </div>

         <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 px-6 py-2 bg-slate-50 rounded-full border border-slate-100">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kinetic Uplink Active</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
               <button className="hover:text-primary transition-colors"><Bell size={18} /></button>
               <button className="hover:text-primary transition-colors"><SettingsIcon size={18} /></button>
            </div>
         </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <section className="max-w-[1440px] mx-auto px-12 py-16">
          {/* Wizard Heading */}
          <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
             <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 text-primary rounded-xl border border-primary/20">
                   <PackageCheck size={16} />
                   <span className="text-[10px] font-black uppercase tracking-widest leading-none">{t.admin.create.step} {currentStep} {t.admin.create.of} {STEPS.length}</span>
                </div>
                <h2 className="text-6xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">
                  {STEPS[currentStep - 1].label}
                </h2>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[11px] max-w-xl">
                  {(t.admin.create.steps as any)[currentStep]}
                </p>
             </div>

             <div className="min-w-[450px]">
                <StepIndicator steps={STEPS} currentStep={currentStep} />
             </div>
          </div>

          {/* Stepper Content */}
          <div className="relative min-h-[600px]">
             {renderStep()}
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-100 px-12 flex justify-between items-end opacity-50 select-none pointer-events-none">
         <div className="space-y-2">
            <p className="text-5xl font-black italic tracking-tighter uppercase leading-none opacity-10">KINETIC ENGINE v3.4</p>
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">© 2024 Kinetic Atelier Infrastructure · Console Authorization Required</p>
         </div>
         <div className="flex gap-4">
            <div className="w-12 h-1 bg-primary"></div>
            <div className="w-12 h-1 bg-slate-200"></div>
            <div className="w-12 h-1 bg-slate-100"></div>
         </div>
      </footer>
    </div>
  );
}
