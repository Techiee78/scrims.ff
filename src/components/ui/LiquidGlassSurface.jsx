import { Glass } from '@samasante/liquid-glass';
import { cn } from '@/lib/utils';

// Low-frost lens profile: prioritize visible transparency and edge refraction.
const optics = {
  strength: 0.16,
  depth: 0.2,
  curvature: 0.55,
  bend: 0.25,
  bendWidth: 0.08,
  dispersion: 0.15,
  frost: 3,
  saturate: 1.28,
  sheen: 0.95,
  sheenWidth: 2,
  sheenFalloff: 1.5,
  glow: 0.15,
  glowSpread: 1,
  glowFalloff: 1.5,
  specular: 1,
  brightness: 0,
};

const fills = {
  soft: 'rgba(10, 20, 36, 0.025)',
  standard: 'rgba(10, 20, 36, 0.045)',
  hero: 'rgba(10, 20, 36, 0.06)',
};

const reflections = {
  soft: 'linear-gradient(138deg, rgba(255,255,255,.13), rgba(255,255,255,.018) 22%, transparent 48%)',
  standard: 'linear-gradient(138deg, rgba(255,255,255,.19), rgba(255,255,255,.025) 22%, transparent 50%)',
  hero: 'linear-gradient(138deg, rgba(255,255,255,.24), rgba(255,255,255,.035) 24%, transparent 52%)',
};

export default function LiquidGlassSurface({
  variant = 'standard',
  className,
  style,
  children,
  ...props
}) {
  return (
    <Glass
      {...props}
      optics={optics}
      className={cn('liquid-glass-engine', className)}
      style={{
        display: 'block',
        backgroundColor: fills[variant] || fills.standard,
        backgroundImage: reflections[variant] || reflections.standard,
        border: '1px solid rgba(225, 245, 255, 0.30)',
        boxShadow: '0 10px 28px rgba(0, 4, 16, 0.16), inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(220,242,255,.10)',
        ...style,
      }}
    >
      {children}
    </Glass>
  );
}
