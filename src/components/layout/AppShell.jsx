import { useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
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
  const reduceMotion = useReducedMotion();

  const pageTransition = reduceMotion
    ? { duration: 0.12, ease: 'linear' }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

  return (
    <MotionConfig reducedMotion="user">
      <TabMemoryProvider>
        <div className="relative min-h-[100dvh]">
          <AppBackground />
          <TopBar user={user} onProfile={() => navigate('/profile')} />
          <main className="app-shell-content mx-auto w-full max-w-md overflow-x-hidden px-4 md:max-w-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={pageTransition}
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
    </MotionConfig>
  );
}
