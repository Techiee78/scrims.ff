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

const glassStyle = {
  background:
    'radial-gradient(120% 100% at 0% 0%, rgba(255,255,255,.16), transparent 48%), linear-gradient(135deg, rgba(255,255,255,.09), rgba(10,18,31,.28) 58%, rgba(36,214,232,.09)), rgba(9,16,29,.28)',
  backdropFilter: 'blur(30px) saturate(205%) contrast(1.08)',
  WebkitBackdropFilter: 'blur(30px) saturate(205%) contrast(1.08)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow:
    '0 12px 38px rgba(2,6,18,.34), inset 0 1.2px 0 rgba(255,255,255,.24), inset 0 -1px 0 rgba(255,255,255,.06)',
};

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
      className="fixed inset-x-0 bottom-0 z-40 px-4"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)' }}
    >
      <div
        className="mx-auto flex w-full max-w-md items-center gap-0.5 rounded-[28px] p-1 md:max-w-2xl"
        style={{
          ...glassStyle,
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
                'flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-3xl px-0 py-2 text-sm font-semibold leading-tight tracking-tight transition-colors duration-300',
                isActive ? 'text-primary' : 'text-white'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-[18px] w-[18px] transition-transform duration-300',
                    isActive ? 'scale-110 text-primary' : 'text-white'
                  )}
                />
                <span className="whitespace-nowrap">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}