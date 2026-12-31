import { Glass } from '@samasante/liquid-glass';
import { cn } from '@/lib/utils';

const optics = {
  strength: 0.18,
  depth: 0.82,
  curvature: 0.42,
  bend: 0.58,
  bendWidth: 0.18,
  dispersion: 0.24,
  frost: 5,
  sheen: 0.78,
  sheenWidth: 4,
  sheenFalloff: 1.45,
  glow: 0.16,
  glowSpread: 1.1,
  glowFalloff: 0.55,
  specular: 1,
  brightness: 0.015,
};

const fills = {
  soft: 'rgba(9, 19, 34, 0.105)',
  standard: 'rgba(9, 19, 34, 0.145)',
  hero: 'rgba(9, 19, 34, 0.18)',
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
        display: 'inline-flex',
        backgroundColor: fills[variant] || fills.standard,
        ...style,
      }}
    >
      {children}
    </Glass>
  );
}
