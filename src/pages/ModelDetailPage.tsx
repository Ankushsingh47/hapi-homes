import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HAPI_MODELS } from '../data/models';
import { MODEL_ICON_SEGMENTS, ModelIconLockup } from '../components/icons/HapiModelIcons';

export const ModelDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const model = HAPI_MODELS.find((m) => m.slug === slug) ?? HAPI_MODELS[0];
  const [planTab, setPlanTab] = useState<'3d' | 'blueprint'>('3d');
  const [showAnchor, setShowAnchor] = useState(true);
  const [showGridRules, setShowGridRules] = useState(true);

  const siblings = HAPI_MODELS.filter((m) => m.slug !== model.slug).slice(0, 3);
  const segs = MODEL_ICON_SEGMENTS[model.slug];

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#161F28]/10 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-between">
          <Link
            to="/models"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#161F28] hover:text-[#DD4223] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All 15 Models</span>
          </Link>
          <span className="text-xs uppercase tracking-[0.16em] text-[#161F28]/65">
            {model.category} · {model.roofProfile}
          </span>
        </div>
      </div>

      {/* Hero Split */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <ModelIconLockup
              slug={model.slug}
              name={model.name}
              iconHeight={60}
              highlightAnchorH={showAnchor}
              animated
            />
            <h1 className="mt-8 hapi-headline text-3xl sm:text-5xl text-[#161F28]">
              {model.tagline}{' '}
              <span className="hapi-italic block sm:inline">{model.headlineEmphasis}</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#161F28]/80">{model.description}</p>

            {/* Exact PDF-style specification line */}
            <div className="mt-8 p-5 bg-[#D9D4C8]">
              <p className="text-xs font-medium tracking-[0.06em] text-[#161F28]">
                {model.sqft} sq ft ({model.sqm}) &nbsp;|&nbsp; {model.livingSpaces} Living &nbsp;|&nbsp;{' '}
                {model.kitchens} Kitchen &nbsp;|&nbsp; {model.bedrooms} Bedroom &nbsp;|&nbsp;{' '}
                {model.bathrooms} Bathroom
              </p>
              <p className="mt-2 text-xs text-[#161F28]/75">{model.dimensions}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 py-6 border-y border-[#161F28]/12">
              <div>
                <p className="hapi-eyebrow text-[#161F28]/60">Base Build Estimate</p>
                <p className="hapi-headline text-3xl text-[#161F28] mt-1">
                  ${model.basePrice.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="hapi-eyebrow text-[#161F28]/60">Turnkey Timeline</p>
                <p className="hapi-headline text-3xl text-[#161F28] mt-1">
                  {model.deliveryWeeks} <span className="hapi-italic">weeks</span>
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="hapi-eyebrow text-[#161F28]/60 mb-3">Ideal Applications</p>
              <ul className="space-y-2">
                {model.idealFor.map((use) => (
                  <li key={use} className="flex items-center gap-3 text-sm text-[#161F28]">
                    <Check className="w-4 h-4 text-[#DD4223]" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to={`/configurator?model=${model.slug}`}
                className="inline-flex items-center gap-2.5 bg-[#161F28] text-[#F5F5F5] px-6 py-3.5 text-sm font-medium hover:bg-[#DD4223] transition-colors"
              >
                <span>Customize {model.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/showroom"
                className="inline-flex items-center gap-2.5 bg-[#D9D4C8]/65 text-[#161F28] px-6 py-3.5 text-sm font-medium hover:bg-[#D9D4C8] transition-colors"
              >
                <span>Request Site Check</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/10] overflow-hidden bg-[#D9D4C8]">
              <img
                src={model.heroImage}
                alt={`${model.name} primary exterior`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#D9D4C8]">
                <img
                  src={model.secondaryImage}
                  alt={`${model.name} interior & architectural context`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* PDF Page 47 Icon Architecture Blueprint Diagram */}
              <div className="bg-[#D9D4C8] p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="hapi-eyebrow text-[#161F28]/65">Icon Architecture</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowGridRules((g) => !g)}
                      className="text-[10px] uppercase tracking-[0.14em] text-[#161F28]/70 hover:text-[#161F28] cursor-pointer"
                    >
                      {showGridRules ? 'Hide Grid' : 'Show Grid'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAnchor((s) => !s)}
                      className="text-[10px] uppercase tracking-[0.14em] text-[#DD4223] font-medium cursor-pointer"
                    >
                      {showAnchor ? 'Hide H' : 'Show H'}
                    </button>
                  </div>
                </div>

                <div className="py-5 flex justify-center">
                  <svg viewBox="200 280 1740 1380" className="h-36 w-full" fill="none">
                    {/* PDF p.47 construction datum lines: +10% overextension zone, logo height, base */}
                    {showGridRules && (
                      <g stroke="#161F28" strokeOpacity="0.24" strokeWidth="6">
                        <line x1="220" y1="340" x2="1920" y2="340" strokeDasharray="12 12" />
                        <line x1="220" y1="507" x2="1920" y2="507" />
                        <line x1="220" y1="1544" x2="1920" y2="1544" />
                        <line x1="1025" y1="280" x2="1025" y2="507" strokeOpacity="0.45" />
                      </g>
                    )}
                    <g stroke="#161F28" strokeWidth="22" strokeLinecap="square" strokeLinejoin="miter">
                      {segs.map(([x1, y1, x2, y2], idx) => (
                        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />
                      ))}
                    </g>
                    {showAnchor && (
                      <g stroke="#DD4223" strokeWidth="26" strokeLinecap="square">
                        <line x1="864" y1="700" x2="864" y2="1348" />
                        <line x1="1188" y1="700" x2="1188" y2="1348" />
                        <line x1="864" y1="1024" x2="1188" y2="1024" />
                      </g>
                    )}
                  </svg>
                </div>

                <p className="text-xs text-[#161F28]/80 leading-relaxed">
                  {model.structuralHighlight}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floorplan & Technical Blueprint Switcher (PDF p.5) */}
      <section className="bg-[#161F28] text-[#F5F5F5] border-y border-[#F5F5F5]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="hapi-eyebrow text-[#AAA295] mb-3">Spatial Layout &amp; Engineering</p>
              <h2 className="hapi-headline text-3xl sm:text-4xl text-[#F5F5F5]">
                Floorplan &amp;{' '}
                <span className="hapi-italic text-[#D9D4C8]">blueprint geometry</span>
              </h2>
            </div>

            <div className="inline-flex bg-[#F5F5F5]/10 p-1">
              <button
                type="button"
                onClick={() => setPlanTab('3d')}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  planTab === '3d' ? 'bg-[#F5F5F5] text-[#161F28]' : 'text-[#D9D4C8]'
                }`}
              >
                3D Top-Down Plan
              </button>
              <button
                type="button"
                onClick={() => setPlanTab('blueprint')}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  planTab === 'blueprint' ? 'bg-[#F5F5F5] text-[#161F28]' : 'text-[#D9D4C8]'
                }`}
              >
                Technical CAD Blueprint
              </button>
            </div>
          </div>

          <div className="bg-[#D9D4C8] p-4 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.img
                key={planTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                src={planTab === '3d' ? model.floorplanImage : model.blueprintImage}
                alt={`${model.name} architectural floorplan`}
                className="w-full max-h-[540px] object-contain mx-auto"
              />
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Related Models */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="hapi-headline text-2xl text-[#161F28]">
            Explore more <span className="hapi-italic">Hapi architectures</span>
          </h3>
          <Link
            to="/models"
            className="text-xs uppercase tracking-[0.16em] text-[#161F28] hover:text-[#DD4223]"
          >
            View All 15
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              to={`/models/${s.slug}`}
              className="bg-[#D9D4C8]/35 p-6 hover:bg-[#D9D4C8]/75 transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <ModelIconLockup slug={s.slug} name={s.name} iconHeight={36} />
                <p className="mt-3 text-xs text-[#161F28]/70">
                  {s.sqft} sq ft · {s.bedrooms} Bed · ${s.basePrice.toLocaleString()}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#161F28]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
