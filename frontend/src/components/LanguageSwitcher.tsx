'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setLanguage } from '../store/slices/uiSlice';
import { Language } from '../i18n/translations';

export const LanguageSwitcher: React.FC = () => {
  const dispatch = useDispatch();
  const currentLang = useSelector((state: RootState) => state.ui.language);

  const toggleLanguage = (lang: Language) => {
    dispatch(setLanguage(lang));
  };

  return (
    <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full border border-outline-variant/10 shadow-sm">
      <button
        onClick={() => toggleLanguage('en')}
        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
          currentLang === 'en'
            ? 'bg-primary text-on-primary shadow-sm scale-105'
            : 'text-outline hover:text-primary'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => toggleLanguage('vi')}
        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
          currentLang === 'vi'
            ? 'bg-primary text-on-primary shadow-sm scale-105'
            : 'text-outline hover:text-primary'
        }`}
      >
        VI
      </button>
    </div>
  );
};
