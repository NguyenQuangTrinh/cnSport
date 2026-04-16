'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  number: number;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center w-full mb-12">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.number;
        const isActive = currentStep === step.number;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
                  isCompleted
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : isActive
                    ? 'bg-gradient-to-br from-primary to-green-600 text-white shadow-xl shadow-primary/40 scale-110'
                    : 'bg-slate-100 text-slate-400 border-2 border-slate-200'
                }`}
              >
                {isCompleted ? <Check size={16} strokeWidth={3} /> : step.number}
              </div>
              <span
                className={`text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-colors ${
                  isActive ? 'text-primary' : isCompleted ? 'text-slate-500' : 'text-slate-300'
                }`}
              >
                {step.label}
              </span>
            </div>

            {!isLast && (
              <div className="flex-1 h-[2px] mx-3 mt-[-14px] rounded-full overflow-hidden bg-slate-100">
                <div
                  className={`h-full bg-primary transition-all duration-700 ${
                    isCompleted ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
