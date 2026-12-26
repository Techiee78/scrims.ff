import { useEffect, useRef } from 'react';

export default function CrystalGlassHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    let glass;
    let gone = false;

    import('./liquid-glass.js')
      .then(() => {
        if (gone || !heroRef.current) return undefined;
        return window.LiquidGlass.attach(heroRef.current, {
          look: 'crystal',
          mode: 'drag',
          size: 136,
          at: [0.82, 0.5],
        });
      })
      .then((instance) => {
        if (!instance) return;
        if (gone) instance.destroy();
        else {
          glass = instance;
          heroRef.current?.setAttribute('data-crystal-status', instance.fallback ? 'fallback' : 'webgl');
        }
      })
      .catch((error) => {
        heroRef.current?.setAttribute('data-crystal-status', 'error');
        console.error('[Scrims.ff] Crystal glass failed:', error);
      });

    return () => {
      gone = true;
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
