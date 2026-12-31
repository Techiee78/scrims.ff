import { Glass } from '@samasante/liquid-glass';
import { cn } from '@/lib/utils';

// Stronger, Apple-inspired lens profile. Keep the fill translucent so the
// underlying page remains visible; the library adds its live lens where supported.
const optics = {
  strength: 0.34,
  depth: 0.96,
  curvature: 0.62,
  bend: 0.82,
  bendWidth: 0.24,
  dispersion: 0.32,
  frost: 10,
  saturate: 1.55,
  sheen: 1.05,
  sheenWidth: 5,
  sheenFalloff: 1.35,
  glow: 0.30,
  glowSpread: 1.15,
  glowFalloff: 0.52,
  specular: 1.25,
  brightness: 0.025,
};

const fills = {
  soft: 'rgba(10, 20, 36, 0.075)',
  standard: 'rgba(10, 20, 36, 0.105)',
  hero: 'rgba(10, 20, 36, 0.135)',
};

const reflections = {
  soft: 'linear-gradient(138deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.045) 18%, transparent 42%), radial-gradient(100% 85% at 8% 0%, rgba(255,255,255,.14), transparent 58%), linear-gradient(180deg, rgba(255,255,255,.035), transparent 48%)',
  standard: 'linear-gradient(138deg, rgba(255,255,255,.27) 0%, rgba(255,255,255,.055) 18%, transparent 44%), radial-gradient(100% 85% at 8% 0%, rgba(255,255,255,.19), transparent 58%), radial-gradient(80% 100% at 100% 100%, rgba(91,190,255,.10), transparent 62%), linear-gradient(180deg, rgba(255,255,255,.045), transparent 48%)',
  hero: 'linear-gradient(138deg, rgba(255,255,255,.32) 0%, rgba(255,255,255,.075) 18%, transparent 46%), radial-gradient(100% 85% at 8% 0%, rgba(255,255,255,.22), transparent 58%), radial-gradient(80% 100% at 100% 100%, rgba(91,190,255,.13), transparent 62%), linear-gradient(180deg, rgba(255,255,255,.055), transparent 48%)',
};

export default function LiquidGlassSurface({
  variant = 'standard',
  className,
  style,
  children,
  ...props
}) {
  const material = fills[variant] || fills.standard;
  return (
    <Glass
      {...props}
      optics={optics}
      className={cn('liquid-glass-engine', className)}
      style={{
        display: 'inline-flex',
        backgroundColor: material,
        backgroundImage: reflections[variant] || reflections.standard,
        border: '1px solid rgba(235, 248, 255, 0.28)',
        boxShadow: '0 12px 34px rgba(0, 4, 16, 0.22), inset 0 1px 0 rgba(255,255,255,.48), inset 0 -1px 0 rgba(220,242,255,.12)',
        ...style,
      }}
    >
      {children}
    </Glass>
  );
}
