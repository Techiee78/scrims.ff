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

  return (
    <TabMemoryProvider>
      <div className="relative min-h-[100dvh]">
        <AppBackground />
        <TopBar user={user} onProfile={() => navigate('/profile')} />
        <main className="app-shell-content mx-auto w-full max-w-md overflow-x-hidden px-4 md:max-w-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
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
