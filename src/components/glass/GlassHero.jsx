import { useEffect, useRef } from 'react';

/**
 * Clear-crystal Liquid Glass hero (charles-liquid-glass skill, "crystal" look).
 *
 * The WebGL tile bends the hero's own photo/gradient and headline — mark those
 * layers with `data-glass-layer`. Text/controls that must stay clickable stay
 * unmarked: they sit above the glass. No data-glass attribute here: we attach
 * imperatively so React owns the element (no double-attach).
 *
 * Look numbers live in liquid-glass.js and are measured from reference clips —
 * do not re-tune them here. `refreshKey` should change whenever marked
 * content changes (e.g. the signed-in player's name in the headline).
 */
export default function GlassHero({
  children,
  look = 'crystal',
  mode = 'drag',
  refreshKey,
  className,
  style,
  ...props
}) {
  const ref = useRef(null);
  const glassRef = useRef(null);

  useEffect(() => {
    let glass;
    let gone = false;
    import('./liquid-glass.js')
      .then(() => (gone || !ref.current
        ? undefined
        : window.LiquidGlass.attach(ref.current, { look, mode })))
      .then((g) => {
        if (g && gone) g.destroy();
        else {
          glass = g;
          glassRef.current = g;
        }
      })
      .catch((err) => console.error('[glass-hero]', err));
    return () => {
      gone = true;
      glass?.destroy();
      if (glassRef.current === glass) glassRef.current = null;
    };
  }, [look, mode]);

  useEffect(() => {
    if (refreshKey !== undefined) glassRef.current?.refresh().catch(() => {});
  }, [refreshKey]);

  return (
    <section ref={ref} className={className} style={style} {...props}>
      {children}
    </section>
  );
}
