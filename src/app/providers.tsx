'use client';
import { ReactNode } from 'react';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/Navbar';
export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <div className="premium-bg min-h-screen">
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
          {children}
        </main>
      </div>
    </AppProvider>
  );
}