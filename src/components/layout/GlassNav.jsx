import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { House, Trophy, Swords, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import LiquidGlassSurface from '@/components/ui/LiquidGlassSurface';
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
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-40 px-3 sm:px-4"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.75rem)' }}>
      <LiquidGlassSurface variant="hero" className="app-nav-surface mx-auto w-full max-w-md items-center gap-0.5 md:max-w-2xl"
        style={{
          transform: `scale(${compact ? 0.96 : 1})`,
          transformOrigin: 'bottom center',
          transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
          display: 'flex',
        }}>
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            onClick={(event) => {
              if (!memory || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              memory.onTabClick(to, activeRoot === to);
            }}
            className={({ isActive }) => cn(
              'app-nav-link flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-2 text-[11px] font-semibold leading-tight transition-colors duration-300 sm:text-xs',
              isActive ? 'text-primary' : 'text-white/85'
            )}>
            {({ isActive }) => (
              <>
                <Icon className={cn('h-[19px] w-[19px] transition-transform duration-300', isActive ? 'scale-110 text-primary' : 'text-white/85')} />
                <span className="whitespace-nowrap">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </LiquidGlassSurface>
    </nav>
  );
}
