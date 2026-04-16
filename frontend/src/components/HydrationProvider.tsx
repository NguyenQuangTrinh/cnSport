'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setLanguage } from '../store/slices/uiSlice';
import { setAuthenticated, setInitialized } from '../store/slices/authSlice';
import { authService } from '../services/authService';
import { Language } from '../i18n/translations';

export const HydrationProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const user = await authService.getProfile();
        dispatch(setAuthenticated({ user }));
      } catch (err) {
        // No valid session found or JWT expired
        dispatch(setInitialized(true));
      } finally {
        setIsHydrated(true);
      }
    };

    // Read preference once hydration is complete
    const saved = localStorage.getItem('cnsport_lang') as Language;
    if (saved === 'vi' || saved === 'en') {
      dispatch(setLanguage(saved));
    }
    
    initAuth();
  }, [dispatch]);

  // If you want to avoid flash of English when preference is Vietnamese
  // You could return null here until isHydrated is true, but that breaks SSR SEO
  // So we just render children and let the flip happen
  return <>{children}</>;
};
