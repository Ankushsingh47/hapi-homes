import React from 'react';
import { Link } from 'react-router-dom';
import { HapiMark } from '../brand/HapiLogo';
import { PartnerLockups } from '../brand/PartnerLockups';
import { HAPI_MODELS } from '../../data/models';

interface SiteFooterProps {
  onReplayMnemonic?: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onReplayMnemonic }) => {
  return (
    <footer className="bg-[#161F28] text-[#F5F5F5] border-t border-[#F5F5F5]/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-12">
        {/* Top Row: Secondary Hapi Mark (PDF p.31 footer rule) + Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F5F5F5]/12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex items-start gap-6">
              <Link to="/" aria-label="Hapi Homes Home" className="shrink-0">
                <HapiMark tone="canvas" size={56} />
              </Link>
              <div>
                <p className="hapi-eyebrow text-[#AAA295] mb-3">Brand Blueprint</p>
                <p className="hapi-headline text-2xl sm:text-3xl text-[#F5F5F5] max-w-sm">
                  Rethinking the future <span className="hapi-italic">of living.</span>
                </p>
              </div>
            </div>

            {onReplayMnemonic && (
              <div>
                <button
                  type="button"
                  onClick={onReplayMnemonic}
                  className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#D9D4C8] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <span className="inline-block h-[1px] w-5 bg-[#DD4223]" />
                  Replay Hapi Mnemonic
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <h3 className="hapi-eyebrow text-[#AAA295] mb-5">Platform</h3>
              <ul className="space-y-3 text-sm text-[#D9D4C8]">
                <li>
                  <Link to="/" className="hover:text-[#F5F5F5] transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link to="/models" className="hover:text-[#F5F5F5] transition-colors">
                    15 Home Models
                  </Link>
                </li>
                <li>
                  <Link to="/configurator" className="hover:text-[#F5F5F5] transition-colors">
                    Web Configurator
                  </Link>
                </li>
                <li>
                  <Link to="/process" className="hover:text-[#F5F5F5] transition-colors">
                    12-Week Engineering
                  </Link>
                </li>
                <li>
                  <Link to="/showroom" className="hover:text-[#F5F5F5] transition-colors">
                    Concierge Showroom
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-2">
              <h3 className="hapi-eyebrow text-[#AAA295] mb-5">Home Model Index</h3>
              <ul className="grid grid-cols-3 gap-x-4 gap-y-2.5 text-sm text-[#D9D4C8]">
                {HAPI_MODELS.map((m) => (
                  <li key={m.slug}>
                    <Link
                      to={`/models/${m.slug}`}
                      className="hover:text-[#DD4223] transition-colors"
                    >
                      {m.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Partner Ecosystem Lockup Row per PDF p.35 */}
        <div className="py-10 border-b border-[#F5F5F5]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xs">
            <p className="hapi-eyebrow text-[#AAA295] mb-2">Brand Partnerships</p>
            <p className="text-xs text-[#D9D4C8]/85 leading-relaxed">
              Curated interior fixtures, architectural acoustic audio, and precision hardware partners.
            </p>
          </div>
          <div className="lg:flex-1 lg:max-w-2xl">
            <PartnerLockups tone="canvas" />
          </div>
        </div>

        {/* Bottom Copyright & Official 5-Color Swatch Indicator */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AAA295]">
          <p>
            © {new Date().getFullYear()} Hapi Homes Inc. Pre-engineered light steel gauge architecture.
          </p>
          <div className="flex items-center gap-6">
            <span>Be the engineer of your dreams.</span>
            <div className="flex items-center gap-1.5" title="Hapi Homes 5-Color System">
              <span className="h-2.5 w-2.5 bg-[#F5F5F5] border border-white/25" title="Off-Blank Canvas" />
              <span className="h-2.5 w-2.5 bg-[#D9D4C8]" title="Light Sand" />
              <span className="h-2.5 w-2.5 bg-[#AAA295]" title="Sawdust" />
              <span className="h-2.5 w-2.5 bg-[#DD4223]" title="Warm Wood" />
              <span className="h-2.5 w-2.5 bg-[#161F28] border border-white/30" title="Graphite" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
