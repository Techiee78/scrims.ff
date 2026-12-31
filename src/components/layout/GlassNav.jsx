import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Trophy, Swords, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tabRootOf, useTabMemory } from './TabMemory';

const items = [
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
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-4"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)' }}
    >
      <div
        className="glass-strong app-nav-surface mx-auto flex w-full max-w-md items-center gap-1 md:max-w-2xl"
        style={{
          transform: `scale(${compact ? 0.93 : 1})`,
          transformOrigin: 'bottom center',
          transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={(event) => {
              if (!memory) return;
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
                return;
              }
              event.preventDefault();
              memory.onTabClick(to, activeRoot === to);
            }}
            className={({ isActive }) =>
              cn(
                'app-nav-link flex flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-sm font-semibold leading-tight transition-colors duration-300',
                isActive ? 'text-primary' : 'text-white/90'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-[19px] w-[19px] transition-transform duration-300',
                    isActive ? 'scale-110 text-primary' : 'text-white/85'
                  )}
                />
                <span className="whitespace-nowrap text-xs">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
