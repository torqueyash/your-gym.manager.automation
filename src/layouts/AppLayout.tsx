import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ResponsiveSidebar from '@/navigation/ResponsiveSidebar';
import MobileBottomNavigation from '@/navigation/MobileBottomNavigation';

export default function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-ink-950">
      <ResponsiveSidebar />
      <main className="lg:pl-64 transition-[padding] duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-28 lg:pb-12">
          <Outlet />
        </div>
      </main>
      <MobileBottomNavigation />
    </div>
  );
}
