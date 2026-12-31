import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { ArrowDownToLine, ClipboardList, IndianRupee, LayoutDashboard, ShieldCheck, Trophy, Users } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import ScreenHeader from '@/components/layout/ScreenHeader';
import { cn } from '@/lib/utils';
import LiquidGlassSurface from '@/components/ui/LiquidGlassSurface';

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/tournaments', label: 'Tournaments', icon: Trophy },
  { to: '/admin/results', label: 'Results', icon: ClipboardList },
  { to: '/admin/requests', label: 'Deposit Requests', icon: IndianRupee },
  { to: '/admin/withdrawals', label: 'Withdrawals', icon: ArrowDownToLine },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/security', label: 'Security', icon: ShieldCheck },
];

export default function AdminLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user?.role) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center text-xs text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="font-display text-lg font-semibold">Admins only</p>
        <p className="max-w-xs text-xs text-muted-foreground">
          You don't have access to the admin panel.
        </p>
        <Button onClick={() => navigate('/')} className="rounded-full">
          Back to app
        </Button>
      </div>
    );
  }

  return (
    <div className="app-ambient-base min-h-[100dvh] pb-16" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 4rem)' }}>
      <LiquidGlassSurface
        variant="hero"
        className="sticky top-0 z-30 w-full flex-col rounded-none border-b border-white/10"
        style={{ paddingTop: 'env(safe-area-inset-top)', display: 'flex', width: '100%' }}
      >
        <div className="mx-auto max-w-6xl px-4 py-4 md:px-6">
          <ScreenHeader
            icon={Trophy}
            title="Scrims.ff Admin"
            subtitle="Tournament control"
          />
        </div>
        <nav className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 no-scrollbar md:px-6">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold transition-all',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'glass-soft text-muted-foreground hover:text-foreground'
                )
              }
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </LiquidGlassSurface>
      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>
    </div>
  );
}