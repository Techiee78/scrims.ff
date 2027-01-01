import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { House, Trophy, Swords, Wallet } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { tabRootOf, useTabMemory } from './TabMemory';

const items = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/tournaments', label: 'Tournament', icon: Trophy },
  { to: '/my-matches', label: 'My Matches', icon: Swords },
  { to: '/wallet', label: 'Wallet', icon: Wallet },
];

const STEP = 8;

export default function GlassNav() {
  const [compact, setCompact] = useState(false);
  const lastY = useRef(0);
  const queued = useRef(false);
  const { pathname } = useLocation();
  const memory = useTabMemory();
  const activeRoot = tabRootOf(pathname);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    lastY.current = window.scrollY;
    const handleScroll = () => {
      if (queued.current) return;
      queued.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const diff = y - lastY.current;
        if (Math.abs(diff) >= STEP) {
          setCompact(diff > 0 && y > 40);
          lastY.current = y;
        }
        queued.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 sm:px-4"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.75rem)' }}
    >
      <motion.div
        className="glass-strong app-nav-surface mx-auto flex w-full max-w-md items-center gap-0.5 md:max-w-2xl"
        animate={{ scale: compact && !reduceMotion ? 0.96 : 1 }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 32, mass: 0.7 }}
        style={{ transformOrigin: 'bottom center' }}
      >
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={(event) => {
              if (!memory || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              memory.onTabClick(to, activeRoot === to);
            }}
            className={({ isActive }) => cn(
              'app-nav-link relative isolate flex min-w-0 flex-1 flex-col items-center justify-center gap-1 overflow-hidden px-0.5 py-2 text-[11px] font-semibold leading-tight sm:text-xs',
              isActive ? 'text-primary' : 'text-white/85'
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="scrims-active-tab"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-[22px] bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_3px_12px_rgba(0,0,0,0.12)]"
                    transition={reduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 34, mass: 0.65 }}
                  />
                )}
                <motion.span
                  className="flex items-center justify-center"
                  animate={{ y: isActive && !reduceMotion ? -1 : 0, scale: isActive && !reduceMotion ? 1.08 : 1 }}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 440, damping: 28 }}
                >
                  <Icon className={cn('h-[19px] w-[19px]', isActive ? 'text-primary' : 'text-white/85')} />
                </motion.span>
                <span className="whitespace-nowrap">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </motion.div>
    </nav>
  );
}
