import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HapiPatternBand } from '../components/brand/HapiPatterns';

const TIMELINE_PHASES = [
  {
    weeks: 'Weeks 01–02',
    title: 'Software-Enabled Design & Permitting',
    summary:
      'Your web configurator choices convert directly into stamped structural drawings, energy modeling, and municipal permit packages.',
    deliverable: 'CNC Fabrication Code + Permit Submittal',
    image: '/images/process-duotone.jpg',
  },
  {
    weeks: 'Weeks 03–06',
    title: 'Cold-Formed Light Steel Gauge Fabrication',
    summary:
      'Automated roll-formers punch, dimple, and label every galvanized steel wall stud, roof truss, and floor joist to 0.5 mm tolerance.',
    deliverable: 'Precision Pre-Engineered Structural Kit',
    image: '/images/steel-frame-duotone.jpg',
  },
  {
    weeks: 'Weeks 07–09',
    title: 'Envelope, Glazing & Pre-Fitted MEP',
    summary:
      'High-R continuous insulation, triple-pane glazing, cedar rainscreen panels, and pre-harnessed mechanical chases assemble indoors.',
    deliverable: 'Weather-Tight Architectural Shell',
    image: '/images/floorplan-blueprint-sand.jpg',
  },
  {
    weeks: 'Weeks 10–12',
    title: 'Flat-Pack Transport & Rapid Site Assembly',
    summary:
      'Compact modular transport minimizes site disruption and ecological footprint—craned and commissioned for move-in by week 12.',
    deliverable: 'Turnkey Handover & Inspection',
    image: '/images/steel-frame.jpg',
  },
];

export const ProcessPage: React.FC = () => {
  const [activePhase, setActivePhase] = useState(0);
  const current = TIMELINE_PHASES[activePhase];

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Duotone Hero */}
      <section className="bg-[#D9D4C8] text-[#161F28] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="hapi-eyebrow text-[#161F28]/65 mb-4">
                Process &amp; Technology · Duotone Standard
              </p>
              <h1 className="hapi-headline text-4xl sm:text-6xl text-[#161F28]">
                Be the engineer <span className="hapi-italic">of your dreams</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#161F28]/85 max-w-xl">
                Hapi Homes is a tech-led company — bringing technological innovation to shopping
                for a home, as well as home design and light steel gauge construction.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/configurator"
                  className="inline-flex items-center gap-2.5 bg-[#161F28] text-[#F5F5F5] px-6 py-3.5 text-sm font-medium hover:bg-[#DD4223] transition-colors"
                >
                  <span>Start Web Configuration</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden">
                <img
                  src="/images/process-duotone.jpg"
                  alt="Hapi Homes Light Sand and Graphite duotone engineering drafting process"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 12-Week Delivery Timeline */}
      <section className="bg-[#161F28] text-[#F5F5F5] border-b border-[#F5F5F5]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="hapi-eyebrow text-[#AAA295] mb-3">Manufacturing Schedule</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#F5F5F5]">
                From digital spec to keys{' '}
                <span className="hapi-italic text-[#D9D4C8]">in 12 weeks</span>
              </h2>
            </div>
            <p className="text-sm text-[#D9D4C8]/80 max-w-sm">
              Zero weather delays, zero framing waste. Precision roll-formed steel meets clean
              architectural finishes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {TIMELINE_PHASES.map((phase, idx) => {
                const active = idx === activePhase;
                return (
                  <button
                    key={phase.weeks}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`relative w-full text-left p-6 border transition-colors cursor-pointer ${
                      active
                        ? 'text-[#161F28] border-[#D9D4C8]'
                        : 'bg-transparent text-[#F5F5F5] border-[#F5F5F5]/15 hover:border-[#F5F5F5]/40'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="process-phase-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-[#D9D4C8]"
                      />
                    )}
                    <div className="relative z-10">
                      <span
                        className={`block text-[11px] uppercase tracking-[0.2em] ${
                          active ? 'text-[#DD4223] font-medium' : 'text-[#AAA295]'
                        }`}
                      >
                        {phase.weeks}
                      </span>
                      <h3 className="mt-2 hapi-headline text-xl">{phase.title}</h3>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 border border-[#F5F5F5]/15 bg-[#161F28] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.weeks}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#D9D4C8]">
                    <img
                      src={current.image}
                      alt={current.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F5F5F5]/12">
                      <span className="hapi-eyebrow text-[#DD4223]">{current.weeks}</span>
                      <span className="text-xs text-[#D9D4C8]">{current.deliverable}</span>
                    </div>
                    <h3 className="mt-5 hapi-headline text-2xl sm:text-3xl text-[#F5F5F5]">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D9D4C8]/85">
                      {current.summary}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Comparison Table + Kinetic Pattern */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="hapi-eyebrow text-[#161F28]/65">Small Footprint · High Precision</p>
            <h2 className="hapi-headline text-3xl sm:text-4xl text-[#161F28]">
              Live sustainably <span className="hapi-italic">with a Hapi Home.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#161F28]/80">
              Light steel gauge frames are 100% recyclable, dimensionally stable across climates,
              impervious to rot or termites, and generate under 2% factory offcut waste.
            </p>
            <HapiPatternBand
              scheme="warm-wood-sand"
              variant="perspective"
              kinetic
              className="h-32"
            />
          </div>

          <div className="lg:col-span-7 bg-[#D9D4C8]/30">
            <div className="grid grid-cols-3 bg-[#161F28] text-[#F5F5F5] px-6 py-4 text-xs uppercase tracking-[0.16em]">
              <span>Metric</span>
              <span>Hapi Pre-Engineered</span>
              <span className="text-[#AAA295]">Conventional Stick-Built</span>
            </div>
            {[
              ['Build Timeline', '10–12 Weeks Fixed', '9–16 Months Variable'],
              ['Structural Frame', 'CNC Cold-Formed Light Steel', 'Site-Cut Timber Framing'],
              ['Dimensional Tolerance', '±0.5 mm Digital Fabrication', '±12–20 mm Field Framing'],
              ['Jobsite Waste', '< 2% Recyclable Offcuts', '20–30% Landfill Framing Scrap'],
              ['Pricing Transparency', 'Locked in Web Configurator', 'Subject to Field Change Orders'],
            ].map(([metric, hapi, conv]) => (
              <div
                key={metric}
                className="grid grid-cols-3 px-6 py-4 border-t border-[#161F28]/12 text-xs sm:text-sm items-center"
              >
                <span className="font-medium text-[#161F28]">{metric}</span>
                <span className="text-[#DD4223] font-medium">{hapi}</span>
                <span className="text-[#161F28]/65">{conv}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
