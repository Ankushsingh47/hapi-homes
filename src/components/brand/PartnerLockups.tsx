import React from 'react';
import { HapiCombinationMark, LogoTone } from './HapiLogo';

interface PartnerLockupsProps {
  tone?: LogoTone;
  showCoBranding?: boolean;
}

/**
 * PDF Page 35 ("Brand Partnerships" & "Spacing Our Logo"):
 * Partner logos sized cleanly in proportional harmony with the Hapi Mark height
 * (and clear space >= Hapi Mark width when paired directly).
 * Partners: The Home Depot, AD (Architectural Digest), HAY, and SONOS.
 */
export const PartnerLockups: React.FC<PartnerLockupsProps> = ({
  tone = 'graphite',
  showCoBranding = false,
}) => {
  const color = tone === 'graphite' ? '#161F28' : '#F5F5F5';

  const partners = [
    {
      name: 'The Home Depot',
      el: (
        <div
          className="h-11 w-11 flex items-center justify-center border border-current p-1"
          aria-label="The Home Depot"
        >
          <span className="block -rotate-45 text-[8px] font-bold leading-[0.92] tracking-tight text-center uppercase">
            THE
            <br />
            HOME
            <br />
            DEPOT
          </span>
        </div>
      ),
    },
    {
      name: 'Architectural Digest',
      el: (
        <span
          className="text-[38px] leading-none tracking-[-0.06em] select-none"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700 }}
          aria-label="Architectural Digest"
        >
          AD
        </span>
      ),
    },
    {
      name: 'HAY',
      el: (
        <span
          className="text-[28px] font-bold tracking-[0.06em] leading-none select-none"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label="HAY"
        >
          HAY
        </span>
      ),
    },
    {
      name: 'SONOS',
      el: (
        <span
          className="text-[24px] font-semibold tracking-[0.22em] leading-none select-none"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label="SONOS"
        >
          SONOS
        </span>
      ),
    },
  ];

  if (showCoBranding) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ color }}>
        {partners.map((p) => (
          <div
            key={p.name}
            className="flex items-center justify-between px-6 py-5 border border-current/15"
          >
            <HapiCombinationMark variant="horizontal" tone={tone} width={120} />
            <div className="flex items-center gap-6">
              <span className="h-8 w-[1px] bg-current/20" />
              <div className="min-w-[90px] flex justify-end">{p.el}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-4 items-center gap-8 sm:gap-12"
      style={{ color }}
      aria-label="Hapi Homes Brand Partners"
    >
      {partners.map((p) => (
        <div key={p.name} className="flex items-center justify-center sm:justify-start">
          {p.el}
        </div>
      ))}
    </div>
  );
};
