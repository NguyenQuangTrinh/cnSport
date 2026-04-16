'use client';

import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { translations } from '../i18n/translations';

export const useTranslation = () => {
  const lang = useSelector((state: RootState) => state.ui.language);
  return translations[lang];
};
