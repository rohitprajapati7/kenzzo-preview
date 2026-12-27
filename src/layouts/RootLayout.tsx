import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { DemoNotice } from '@/components/layout/DemoNotice';
import { PageLoader } from '@/components/common/PageLoader';
import { ScrollManager } from '@/components/common/ScrollManager';

/** Public site shell. A future member or admin area would get its own layout. */
export function RootLayout() {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xs bg-accent px-4 py-3 text-sm font-semibold text-accent-fg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <DemoNotice />
    </div>
  );
}
