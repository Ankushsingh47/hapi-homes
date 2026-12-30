import React from 'react';

export type PatternScheme =
  | 'sand-graphite'
  | 'graphite-sand'
  | 'warm-wood-sand'
  | 'sand-warm-wood'
  | 'sawdust-canvas';

const SCHEME_COLORS: Record<PatternScheme, { bg: string; line: string }> = {
  'sand-graphite': { bg: '#D9D4C8', line: '#161F28' },
  'graphite-sand': { bg: '#161F28', line: '#D9D4C8' },
  'warm-wood-sand': { bg: '#DD4223', line: '#D9D4C8' },
  'sand-warm-wood': { bg: '#D9D4C8', line: '#DD4223' },
  'sawdust-canvas': { bg: '#AAA295', line: '#F5F5F5' },
};

interface HapiPatternBandProps {
  scheme?: PatternScheme;
  variant?: 'stepped' | 'perspective';
  className?: string;
  opacity?: number;
  /**
   * PDF Page 45 ("Pattern Animation"):
   * Enables smooth continuous geometric lattice drift when true.
   */
  kinetic?: boolean;
}

/**
 * PDF Page 44 & Page 58 ("Patterns" / "Showroom Wallpaper"):
 * Decorative architectural line patterns inspired by the Hapi Mark where
 * the mark itself dissolves into an interlocking geometric lattice.
 * NEVER place a Hapi Homes logo directly on top of a pattern (PDF p.39).
 */
export const HapiPatternBand: React.FC<HapiPatternBandProps> = ({
  scheme = 'sand-graphite',
  variant = 'stepped',
  className = '',
  opacity = 1,
  kinetic = true,
}) => {
  const { bg, line } = SCHEME_COLORS[scheme];
  const patternId = `hapi-pattern-${scheme}-${variant}`;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        className={`block ${
          kinetic
            ? variant === 'stepped'
              ? 'hapi-pattern-kinetic h-[calc(100%+336px)] w-[calc(100%+240px)]'
              : 'hapi-pattern-perspective-kinetic h-[calc(100%+208px)] w-[calc(100%+192px)]'
            : 'h-full w-full'
        }`}
        style={{ opacity }}
      >
        <defs>
          {variant === 'stepped' ? (
            <pattern
              id={patternId}
              width="120"
              height="168"
              patternUnits="userSpaceOnUse"
            >
              <g stroke={line} strokeWidth="2.1" fill="none" strokeLinecap="square">
                <line x1="20" y1="0" x2="20" y2="56" />
                <line x1="48" y1="0" x2="48" y2="168" />
                <line x1="20" y1="18" x2="48" y2="18" />
                <line x1="20" y1="56" x2="80" y2="56" />
                <line x1="0" y1="68" x2="20" y2="56" />
                <line x1="48" y1="78" x2="80" y2="56" />
                <line x1="80" y1="0" x2="80" y2="168" />
                <line x1="108" y1="0" x2="108" y2="168" />
                <line x1="48" y1="78" x2="108" y2="78" />
                <line x1="80" y1="116" x2="108" y2="116" />
                <line x1="80" y1="154" x2="120" y2="154" />
                <line x1="108" y1="78" x2="120" y2="70" />
                <line x1="58" y1="168" x2="80" y2="154" />
                <line x1="0" y1="168" x2="20" y2="154" />
                <line x1="20" y1="154" x2="20" y2="168" />
              </g>
            </pattern>
          ) : (
            <pattern
              id={patternId}
              width="96"
              height="104"
              patternUnits="userSpaceOnUse"
            >
              <g stroke={line} strokeWidth="2.1" fill="none" strokeLinecap="square">
                <line x1="0" y1="18" x2="96" y2="18" />
                <line x1="0" y1="64" x2="96" y2="64" />
                <line x1="20" y1="0" x2="20" y2="104" />
                <line x1="50" y1="0" x2="50" y2="104" />
                <line x1="96" y1="0" x2="96" y2="104" />
                <line x1="20" y1="41" x2="50" y2="41" />
                <line x1="50" y1="18" x2="96" y2="0" />
                <line x1="50" y1="80" x2="96" y2="64" />
                <line x1="0" y1="18" x2="20" y2="9" />
                <line x1="0" y1="80" x2="20" y2="64" />
              </g>
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};
