'use client';

import React from 'react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  helpText?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required,
  helpText,
  children,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex justify-between items-center">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">
          {label} {required && <span className="text-error">*</span>}
        </label>
        {helpText && (
          <span className="text-[9px] font-medium text-slate-400 italic">
            {helpText}
          </span>
        )}
      </div>
      
      <div className="relative group">
        {children}
        {error && (
          <span className="text-[10px] text-error font-bold mt-1 animate-in fade-in slide-in-from-top-1">
            {error}
          </span>
        )}
      </div>
    </div>
  );
};
