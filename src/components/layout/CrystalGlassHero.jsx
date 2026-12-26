import { useEffect, useRef } from 'react';

export default function CrystalGlassHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    let glass;
    let cancelled = false;

    import('./liquid-glass.js')
      .then(({ default: api }) => api || window.LiquidGlass)
      .then((api) => {
        if (cancelled || !heroRef.current) return null;
        return api.attach(heroRef.current, {
          look: 'crystal',
          mode: 'drag',
          size: 96,
          at: [0.86, 0.48],
          dot: true,
        });
      })
      .then((instance) => {
        if (!instance) return;
        if (cancelled) instance.destroy();
        else glass = instance;
      })
      .catch((error) => {
        console.warn('[Scrims.ff] Crystal glass fallback active:', error);
      });

    return () => {
      cancelled = true;
      glass?.destroy();
    };
  }, []);

  return (
    <section ref={heroRef} className="scrims-crystal-hero">
      <h1 data-glass-layer className="font-display text-2xl font-semibold tracking-tight">
        Tournaments
      </h1>
      <p data-glass-layer className="mt-1 text-sm text-muted-foreground">
        Pick a room, book your slot, drop in.
      </p>
    </section>
  );
}
