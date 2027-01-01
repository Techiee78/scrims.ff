import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Coins, Swords, Trophy, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import GlassHero from '@/components/glass/GlassHero';
import useTournamentData from '@/hooks/useTournamentData';
import TournamentCard from '@/components/tournaments/TournamentCard';
import StateScreen from '@/components/states/StateScreen';
import { getTimeStatus } from '@/lib/tournamentTime';

const sectionMotion = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const { loading, error, user, tournaments, registrations, reload } = useTournamentData();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const upcoming = tournaments
    .filter((item) => getTimeStatus(item) !== 'completed')
    .slice()
    .sort((a, b) => new Date(a.match_time || 0) - new Date(b.match_time || 0));
  const joined = new Set(registrations.map((row) => row.tournament_id));
  const featured = upcoming[0];

  const reveal = reduceMotion
    ? { initial: false, animate: 'visible', variants: { visible: { opacity: 1 } } }
    : {
        initial: 'hidden',
        animate: 'visible',
        variants: sectionMotion,
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <motion.div
      className="space-y-6"
      initial={false}
      animate="visible"
      variants={{
        visible: {
          transition: reduceMotion
            ? { staggerChildren: 0 }
            : { staggerChildren: 0.075, delayChildren: 0.025 },
        },
      }}
    >
      {/* Keep the measured WebGL crystal hero layers untouched; animate only
          the outer layout wrapper so the glass engine remains in control. */}
      <motion.div {...reveal}>
        <GlassHero
          look="crystal"
          mode="drag"
          refreshKey={user?.full_name || ''}
          className="relative overflow-hidden rounded-[30px] p-5 sm:p-6"
          style={{
            background:
              'linear-gradient(150deg, hsl(var(--card)) 0%, hsl(252 30% 7%) 55%, hsl(var(--primary) / 0.14) 130%)',
          }}
        >
          <div
            data-glass-layer
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(420px 220px at 85% -10%, hsl(var(--primary) / 0.28), transparent 65%), radial-gradient(360px 200px at -10% 110%, hsl(var(--accent) / 0.22), transparent 65%)',
            }}
          />
          <div className="relative">
            <p data-glass-layer className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Scrims.ff arena
            </p>
            <h1
              data-glass-layer
              className="mt-2 max-w-[16rem] font-display text-4xl font-bold leading-[1.05] tracking-tight"
            >
              Ready to drop in{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}?
            </h1>
            <p data-glass-layer className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Find your next room, lock your slot and play for the win.
            </p>
            <Link
              to="/tournaments"
              className="crystal-btn mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Explore tournaments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </GlassHero>
      </motion.div>

      <motion.section {...reveal} className="grid grid-cols-2 gap-3">
        <Link to="/my-matches" className="glass-soft flex items-center gap-3 rounded-[22px] p-3.5 transition-transform active:scale-[0.98]">
          <span className="crystal-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-primary"><Swords className="h-5 w-5" /></span>
          <span className="min-w-0"><span className="block text-xs text-muted-foreground">Your bookings</span><span className="font-display text-lg font-semibold">{registrations.length} matches</span></span>
        </Link>
        <Link to="/wallet" className="glass-soft flex items-center gap-3 rounded-[22px] p-3.5 transition-transform active:scale-[0.98]">
          <span className="crystal-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-accent"><Coins className="h-5 w-5" /></span>
          <span className="min-w-0"><span className="block text-xs text-muted-foreground">Your coins</span><span className="font-display text-lg font-semibold">Open wallet</span></span>
        </Link>
      </motion.section>

      <motion.section {...reveal} className="space-y-3">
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
          <div className="glass rounded-[26px] p-5 text-center">
            <CalendarDays className="mx-auto h-6 w-6 text-muted-foreground" />
            <p className="mt-2 font-display font-semibold">No upcoming rooms yet</p>
            <p className="mt-1 text-sm text-muted-foreground">New tournaments will appear here.</p>
          </div>
        )}
      </motion.section>

      <motion.section {...reveal} className="glass-soft flex items-center gap-3 rounded-[24px] p-4">
        <span className="crystal-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-primary"><Users className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold">Your next win starts here</p>
          <p className="text-xs text-muted-foreground">Browse Full Map and CS rooms to find your squad.</p>
        </div>
        <Trophy className="h-5 w-5 shrink-0 text-primary/70" />
      </motion.section>
    </motion.div>
  );
}
