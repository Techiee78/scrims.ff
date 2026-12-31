import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Coins, Gamepad2, Swords, Trophy, Users } from 'lucide-react';
import useTournamentData from '@/hooks/useTournamentData';
import TournamentCard from '@/components/tournaments/TournamentCard';
import StateScreen from '@/components/states/StateScreen';
import LiquidGlassSurface from '@/components/ui/LiquidGlassSurface';
import { getTimeStatus } from '@/lib/tournamentTime';

export default function Home() {
  const { loading, error, user, tournaments, registrations, reload } = useTournamentData();
  const navigate = useNavigate();
  const upcoming = tournaments
    .filter((item) => getTimeStatus(item) !== 'completed')
    .slice()
    .sort((a, b) => new Date(a.match_time || 0) - new Date(b.match_time || 0));
  const joined = new Set(registrations.map((row) => row.tournament_id));
  const featured = upcoming[0];

  return (
    <div className="space-y-6">
      <LiquidGlassSurface variant="hero" className="relative w-full rounded-[30px] p-5 sm:p-6" style={{ overflow: 'hidden' }}>
        <div aria-hidden className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-[70px]" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Scrims.ff arena</p>
          <h1 className="mt-2 max-w-[18rem] font-display text-3xl font-semibold leading-tight tracking-tight">
            Ready to drop in{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}?
          </h1>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Find your next room, lock your slot and play for the win.
          </p>
          <Link to="/tournaments" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-transform active:scale-[0.98]">
            Explore tournaments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-4 right-4 rotate-[-12deg] text-primary/20">
          <Gamepad2 className="h-24 w-24" strokeWidth={1.1} />
        </div>
      </LiquidGlassSurface>

      <section className="grid grid-cols-2 gap-3">
        <LiquidGlassSurface variant="soft" className="rounded-[22px]" style={{ overflow: 'hidden' }}>
          <Link to="/my-matches" className="flex items-center gap-3 p-3.5 transition-transform active:scale-[0.98]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary"><Swords className="h-5 w-5" /></span>
            <span className="min-w-0"><span className="block text-xs text-muted-foreground">Your bookings</span><span className="font-display text-lg font-semibold">{registrations.length} matches</span></span>
          </Link>
        </LiquidGlassSurface>
        <LiquidGlassSurface variant="soft" className="rounded-[22px]" style={{ overflow: 'hidden' }}>
          <Link to="/wallet" className="flex items-center gap-3 p-3.5 transition-transform active:scale-[0.98]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent"><Coins className="h-5 w-5" /></span>
            <span className="min-w-0"><span className="block text-xs text-muted-foreground">Your coins</span><span className="font-display text-lg font-semibold">Open wallet</span></span>
          </Link>
        </LiquidGlassSurface>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between px-1">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Up next</p>
            <h2 className="mt-1 font-display text-xl font-semibold">Featured room</h2>
          </div>
          <Link to="/tournaments" className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary">All rooms <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
        {loading && <div className="glass h-44 animate-pulse rounded-[26px]" />}
        {!loading && error && <StateScreen variant="error" title="Couldn't load the arena" hint="Try refreshing the tournament list." showRetry onRetry={reload} />}
        {!loading && !error && featured && (
          <TournamentCard
            tournament={featured}
            joined={joined.has(featured.id)}
            registration={registrations.find((row) => row.tournament_id === featured.id)}
            onJoin={() => navigate(`/match/${featured.id}`)}
          />
        )}
        {!loading && !error && !featured && (
          <LiquidGlassSurface variant="standard" className="rounded-[26px] p-5 text-center">
            <CalendarDays className="mx-auto h-6 w-6 text-muted-foreground" />
            <p className="mt-2 font-display font-semibold">No upcoming rooms yet</p>
            <p className="mt-1 text-sm text-muted-foreground">New tournaments will appear here.</p>
          </LiquidGlassSurface>
        )}
      </section>

      <LiquidGlassSurface variant="soft" className="flex items-center gap-3 rounded-[24px] p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Users className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold">Your next win starts here</p>
          <p className="text-xs text-muted-foreground">Browse Full Map and CS rooms to find your squad.</p>
        </div>
        <Trophy className="h-5 w-5 shrink-0 text-primary/70" />
      </LiquidGlassSurface>
    </div>
  );
}
