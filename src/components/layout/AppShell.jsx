import { useEffect } from 'react';
import { useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '@/lib/AuthContext';
import AppBackground from './AppBackground';
import TopBar from './TopBar';
import GlassNav from './GlassNav';
import FloatingSupport from './FloatingSupport';
import ConnectionBanner from '@/components/states/ConnectionBanner';
import ShellErrorBoundary from './ShellErrorBoundary';
import { TabMemoryProvider } from './TabMemory';

export default function AppShell() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const outlet = useOutlet();

  // While the route fades, the moving page forces every fixed glass
  // surface (nav, top bar, lens filters) to repaint its backdrop each
  // frame — the main source of switch jank on phones. `route-switching`
  // (see materials.css) drops backdrop-filter for ~one transition, then
  // the browser restores it. Paint-only, no layout effect.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('route-switching');
    const timer = setTimeout(() => root.classList.remove('route-switching'), 320);
    return () => {
      clearTimeout(timer);
      root.classList.remove('route-switching');
    };
  }, [location.pathname]);

  return (
    <TabMemoryProvider>
      <div className="relative min-h-[100dvh]">
        <AppBackground />
        <TopBar user={user} onProfile={() => navigate('/profile')} />
        <main className="app-shell-content mx-auto w-full max-w-md overflow-x-hidden px-4 md:max-w-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <ConnectionBanner />
              <ShellErrorBoundary key={location.pathname}>{outlet}</ShellErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </main>
        <GlassNav />
        <FloatingSupport />
      </div>
    </TabMemoryProvider>
  );
}
