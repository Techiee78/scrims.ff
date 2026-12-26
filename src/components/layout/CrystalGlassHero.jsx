import { useEffect, useRef } from 'react';
import LiquidGlass from './liquid-glass.js';

export default function CrystalGlassHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    let cancelled = false;
    let instance;

    Promise.resolve(LiquidGlass.ready)
      .then(() => LiquidGlass.attach(hero, {
        look: 'crystal',
        mode: 'drag',
        size: 136,
        at: [0.82, 0.5],
        dot: true,
      }))
      .then((glass) => {
        if (cancelled) {
          glass.destroy();
          return;
        }
        instance = glass;
        hero.dataset.crystalStatus = glass.fallback ? 'fallback' : 'webgl';
        if (glass.fallback) {
          console.warn('[Scrims.ff] Crystal glass engine is using its CSS fallback.');
        }
      })
      .catch((error) => {
        hero.dataset.crystalStatus = 'error';
        console.error('[Scrims.ff] Crystal glass initialization failed:', error);
      });

    return () => {
      cancelled = true;
      instance?.destroy();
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
