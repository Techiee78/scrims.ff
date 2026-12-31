import { Flame } from 'lucide-react';
import { initials } from '@/lib/format';
import TopBarStatus from './TopBarStatus';
import LiquidGlassSurface from '@/components/ui/LiquidGlassSurface';

export default function TopBar({ user, onProfile }) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 px-4"
      style={{ paddingTop: 'calc(env(safe-area-inset-top) + 1rem)' }}
    >
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-2 md:max-w-2xl">
        <LiquidGlassSurface variant="soft" className="app-topbar-surface shrink-0 items-center gap-2 py-2 pl-2 pr-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Flame className="h-3.5 w-3.5" />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight min-[400px]:inline">
            Scrims<span className="text-primary">.ff</span>
          </span>
        </LiquidGlassSurface>

        <TopBarStatus />

        <LiquidGlassSurface variant="soft" className="h-11 w-11 shrink-0 items-center justify-center rounded-full p-0">
          <button
            type="button"
            onClick={onProfile}
            aria-label="Profile"
            className="flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-xs font-semibold text-primary-foreground">
              {initials(user)}
            </span>
          </button>
        </LiquidGlassSurface>
      </div>
    </header>
  );
}
