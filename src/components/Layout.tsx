import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AIBackground } from './AIBackground';

export const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <AIBackground />
      {!isDashboard && <Navbar />}
      <main className={!isDashboard ? "pt-24 min-h-screen" : "min-h-screen"}>
        <Outlet />
      </main>
      {!isDashboard && <Footer />}
    </div>
  );
};
