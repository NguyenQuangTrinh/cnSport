'use client';

import { Provider } from 'react-redux';
import { store } from '../store';
import { HydrationProvider } from '../components/HydrationProvider';

import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <HydrationProvider>{children}</HydrationProvider>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#272e42',
            color: '#f6f6ff',
            borderRadius: '12px',
            border: '1px solid rgba(165, 173, 198, 0.1)',
            fontSize: '12px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            padding: '12px 20px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: {
              primary: '#59ee50',
              secondary: '#005406',
            },
          },
          error: {
            iconTheme: {
              primary: '#f95630',
              secondary: '#ffffff',
            },
          },
        }}
      />
    </Provider>
  );
}
