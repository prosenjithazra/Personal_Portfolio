'use client';

import AppThemeProvider from '@/mui-theme/AppThemeProvider';
import { StyledComponentsRegistry } from '@/styles/StyledComponentsRegistry';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as React from 'react';
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 0,
    },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <StyledComponentsRegistry>
        <AppThemeProvider>
          <Toaster
            position='top-center'
            reverseOrder={false}
            gutter={8}
            toastOptions={{
              duration: 2000,
            }}
          />
          {children}
        </AppThemeProvider>
      </StyledComponentsRegistry>
    </QueryClientProvider>
  );
}
