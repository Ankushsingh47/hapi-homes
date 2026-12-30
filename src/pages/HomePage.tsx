import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  BRAND_PERSONALITY,
  DREAM_USE_CASES,
  HAPI_MODELS,
  VISION_PILLARS,
} from '../data/models';
import { HomeModelIcon, ModelIconLockup, ModelSlug } from '../components/icons/HapiModelIcons';
import { HapiPatternBand } from '../components/brand/HapiPatterns';
import { HapiCombinationMark } from '../components/brand/HapiLogo';
import { PartnerLockups } from '../components/brand/PartnerLockups';

const DUALITY_MODES = [
  {
    id: 'creator-hero',
    leftTitle: 'Creator',
    rightTitle: 'Hero',
    leftDetail: ['Imagination', 'Creativity', 'Invention', 'Storytelling'],
    rightDetail: ['Execution', 'Decisiveness', 'Precision', 'Craft'],
  },
  {
    id: 'dreamer-doer',
    leftTitle: 'The Dreamer',
    rightTitle: 'The Doer',
    leftDetail: ['Possibility', 'Personal vision', 'Custom aesthetics', 'Aspiration'],
    rightDetail: ['12-week delivery', 'Turnkey build', 'Site engineering', 'Structural rigor'],
  },
  {
    id: 'brains',
    leftTitle: 'Right Brain',
    rightTitle: 'Left Brain',
    leftDetail: ['Imagination', 'Creativity', 'Magic', 'Invention', 'Ideas'],
    rightDetail: ['Technical', 'Engineering', 'Practical', 'Architectural', 'Problem solving'],
  },
];

const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HomePage: React.FC = () => {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeDualityIdx, setActiveDualityIdx] = useState(2);
  const [selectedSlug, setSelectedSlug] = useState<ModelSlug>('kenmare');
  const [showAnchorH, setShowAnchorH] = useState(true);
  const [activeDreamId, setActiveDreamId] = useState(DREAM_USE_CASES[0].id);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  const activePillar = VISION_PILLARS[activePillarIdx];
  const activeDuality = DUALITY_MODES[activeDualityIdx];
  const activeModel = HAPI_MODELS.find((m) => m.slug === selectedSlug) ?? HAPI_MODELS[0];
  const activeDream = DREAM_USE_CASES.find((d) => d.id === activeDreamId) ?? DREAM_USE_CASES[0];

  return (
    <div>
      {/* 1. EDITORIAL ARCHITECTURAL HERO (Above-the-fold composition on Off-Blank Canvas #F5F5F5) */}
      <section ref={heroRef} className="bg-[#F5F5F5] border-b border-[#161F28]/10 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_ARCH }}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div>
                <p className="hapi-eyebrow text-[#161F28]/65 mb-5">
                  Light Steel Gauge · Pre-Engineered Living
                </p>
                <h1 className="hapi-headline text-[42px] sm:text-[56px] xl:text-[68px] text-[#161F28]">
                  Rethinking the future{' '}
                  <span className="hapi-italic block sm:inline">of living</span>
                </h1>
                <p className="mt-6 text-[16px] leading-[1.6] text-[#161F28]/80 max-w-md">
                  Hapi Homes is at the forefront of revolutionizing the construction and sale of
                  homes. We specialize in providing clients worldwide with pre-engineered building
                  solutions, including accessory dwelling units (ADUs) and prefabricated houses.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/models"
                  className="group inline-flex items-center gap-3 bg-[#161F28] text-[#F5F5F5] px-6 py-3.5 text-sm font-medium hover:bg-[#DD4223] transition-colors duration-200"
                >
                  <span>Explore 15 Models</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/configurator"
                  className="inline-flex items-center gap-2.5 bg-[#D9D4C8]/65 text-[#161F28] px-6 py-3.5 text-sm font-medium hover:bg-[#D9D4C8] transition-colors duration-200"
                >
                  <span>Open Web Configurator</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              </div>

              {/* Architectural Spec Bar */}
              <div className="mt-10 pt-6 border-t border-[#161F28]/12 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block hapi-eyebrow text-[#161F28]/55">Portfolio</span>
                  <span className="mt-1.5 block font-medium text-sm text-[#161F28]">15 Models</span>
                </div>
                <div>
                  <span className="block hapi-eyebrow text-[#161F28]/55">Turnkey</span>
                  <span className="mt-1.5 block font-medium text-sm text-[#161F28]">12 Weeks</span>
                </div>
                <div>
                  <span className="block hapi-eyebrow text-[#161F28]/55">Structure</span>
                  <span className="mt-1.5 block font-medium text-sm text-[#161F28]">Light Steel</span>
                </div>
              </div>
            </motion.div>

            {/* Right Architectural Visual with Scroll Parallax */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_ARCH }}
              className="lg:col-span-7"
            >
              <div className="relative bg-[#D9D4C8] overflow-hidden">
                <div className="aspect-[16/10] sm:aspect-[16/11] overflow-hidden">
                  <motion.img
                    style={{ y: heroImageY }}
                    src="/images/kenmare-hero.jpg"
                    alt="Kenmare prefabricated gable residence by Hapi Homes"
                    className="h-[110%] w-full object-cover"
                  />
                </div>
                <div className="bg-[#D9D4C8] px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#161F28]/10">
                  <div className="flex flex-wrap items-center gap-6">
                    <ModelIconLockup slug="kenmare" name="Kenmare" iconHeight={40} animated />
                    <span className="text-xs text-[#161F28]/75 tracking-[0.04em]">
                      1024 sq ft &nbsp;|&nbsp; 1 Living &nbsp;|&nbsp; 1 Kitchen &nbsp;|&nbsp; 2 Bed &nbsp;|&nbsp; 1 Bath
                    </span>
                  </div>
                  <Link
                    to="/models/kenmare"
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161F28] hover:text-[#DD4223] transition-colors"
                  >
                    <span>Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BRAND EDITORIAL TRIPTYCH (Direct faithful realization of PDF Page 61) */}
      <section className="bg-[#F5F5F5] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Panel 1: Light Sand Delivery Promise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_ARCH }}
              className="bg-[#D9D4C8] text-[#161F28] p-7 sm:p-8 flex flex-col justify-between min-h-[460px]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="aspect-[4/3] w-36 sm:w-44 overflow-hidden">
                  <img
                    src="/images/windsor-front.jpg"
                    alt="Windsor architectural gable facade"
                    className="h-full w-full object-cover"
                  />
                </div>
                <HapiCombinationMark variant="stacked" tone="graphite" width={82} />
              </div>

              <div className="my-8">
                <h2 className="hapi-headline text-3xl sm:text-4xl text-[#161F28]">
                  Your dream home{' '}
                  <span className="hapi-italic block mt-1">delivered in 12 weeks</span>
                </h2>
              </div>

              <div className="pt-5 border-t border-[#161F28]/15 flex items-end justify-between gap-3">
                <div className="aspect-[16/10] w-32 overflow-hidden">
                  <img
                    src="/images/interior-living.jpg"
                    alt="Modern modular interior dining and kitchen"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-right">
                  <div className="flex justify-end mb-2">
                    <HomeModelIcon slug="kenmare" size={32} />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.14em] font-medium">Kenmare</p>
                  <p className="text-[10px] text-[#161F28]/70">
                    1024 sq ft · 2 Bed · 1 Bath
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Panel 2: Duotone Process + Stacked Off-Blank Canvas Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_ARCH }}
              className="relative min-h-[460px] overflow-hidden bg-[#161F28] flex items-center justify-center p-8"
            >
              <img
                src="/images/process-duotone.jpg"
                alt="Architectural scale model and blueprint drafting in Light Sand and Graphite duotone"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#161F28]/45" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <HapiCombinationMark variant="stacked" tone="canvas" width={116} />
                <span className="mt-5 hapi-eyebrow text-[#D9D4C8]">
                  Software-Enabled Craft
                </span>
              </div>
            </motion.div>

            {/* Panel 3: Graphite Sustainability Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_ARCH }}
              className="bg-[#161F28] text-[#F5F5F5] p-7 sm:p-8 flex flex-col justify-between min-h-[460px]"
            >
              <div className="flex items-start justify-between gap-4">
                <HapiCombinationMark variant="stacked" tone="canvas" width={82} />
                <div className="aspect-[4/3] w-36 sm:w-44 overflow-hidden">
                  <img
                    src="/images/lifestyle-warm.jpg"
                    alt="Warm cedar studio interior glow"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="my-8">
                <h2 className="hapi-headline text-3xl sm:text-4xl text-[#F5F5F5]">
                  Live sustainably{' '}
                  <span className="hapi-italic block mt-1 text-[#D9D4C8]">with a Hapi Home.</span>
                </h2>
              </div>

              <div className="pt-5 border-t border-[#F5F5F5]/15 flex items-end justify-between gap-4">
                <div className="aspect-[4/3] w-24 overflow-hidden shrink-0">
                  <img
                    src="/images/cleo-studio.jpg"
                    alt="Cleo backyard studio"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#D9D4C8]/85">
                  With Hapi Homes, you can experience a small footprint without compromising
                  functionality or style.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. VISION & 5 PILLARS MONOLITH (PDF pp. 7-11) */}
      <section className="bg-[#161F28] text-[#F5F5F5] border-b border-[#F5F5F5]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="hapi-eyebrow text-[#AAA295] mb-4">Our Vision · Five Pillars</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#F5F5F5]">
                Hapi Homes is{' '}
                <span className="text-[#DD4223]">rethinking</span> the future{' '}
                <span className="hapi-italic text-[#D9D4C8]">of living.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D9D4C8]/85 max-w-md">
                With our pre-engineered buildings and custom design options, everyone can become
                the architect of their own dream living space.
              </p>

              <div className="mt-10 divide-y divide-[#F5F5F5]/12 border-y border-[#F5F5F5]/12">
                {VISION_PILLARS.map((pillar, idx) => {
                  const active = idx === activePillarIdx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIdx(idx)}
                      className="relative w-full text-left py-4 px-3 flex items-start gap-4 transition-colors cursor-pointer hover:bg-[#F5F5F5]/4"
                    >
                      {active && (
                        <motion.span
                          layoutId="vision-pillar-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#F5F5F5]/7 pointer-events-none"
                        />
                      )}
                      <span
                        className={`relative z-10 text-xs font-medium tracking-[0.18em] pt-1 ${
                          active ? 'text-[#DD4223]' : 'text-[#AAA295]'
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <span className="relative z-10 text-[15px] sm:text-base leading-snug">
                        <span className={active ? 'text-[#DD4223] font-medium' : 'text-[#D9D4C8]'}>
                          {pillar.verb}
                        </span>{' '}
                        <span className={active ? 'text-[#F5F5F5]' : 'text-[#D9D4C8]/75'}>
                          {pillar.rest}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161F28]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_ARCH }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activePillar.image}
                      alt={activePillar.rest}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161F28]/92 via-[#161F28]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 flex flex-col justify-end">
                      <span className="hapi-eyebrow text-[#D9D4C8] mb-3">
                        Vision · {activePillar.num}
                      </span>
                      <p className="hapi-headline text-2xl sm:text-3xl lg:text-4xl text-[#F5F5F5] max-w-2xl">
                        <span className="text-[#DD4223]">{activePillar.verb}</span>{' '}
                        {activePillar.rest}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#F5F5F5]/20">
                        <p className="text-xs sm:text-sm text-[#D9D4C8]">{activePillar.caption}</p>
                        <Link
                          to={activePillar.ctaTo}
                          className="inline-flex items-center gap-2 bg-[#DD4223] text-[#F5F5F5] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#F5F5F5] hover:text-[#161F28] transition-colors"
                        >
                          <span>{activePillar.ctaLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO WORLDS DUALITY & PERSONALITY (PDF pp. 16-20) */}
      <section className="bg-[#D9D4C8] text-[#161F28] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#161F28]/15">
            <div>
              <p className="hapi-eyebrow text-[#161F28]/65 mb-3">Brand Blueprint</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#161F28]">
                Hapi Homes brings two{' '}
                <span className="hapi-italic">worlds together</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DUALITY_MODES.map((mode, i) => {
                const isSelected = activeDualityIdx === i;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveDualityIdx(i)}
                    className={`relative px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                      isSelected ? 'text-[#F5F5F5]' : 'text-[#161F28] hover:text-[#DD4223]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="duality-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#161F28]"
                      />
                    )}
                    <span className="relative z-10">
                      {mode.leftTitle} / {mode.rightTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDuality.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_ARCH }}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-3 space-y-2 order-2 lg:order-1">
                <p className="hapi-eyebrow text-[#161F28]/65">Vision &amp; Expression</p>
                <ul className="space-y-2 text-base font-medium text-[#161F28]">
                  {activeDuality.leftDetail.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-3.5 bg-[#DD4223]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                <svg
                  viewBox="0 0 640 310"
                  className="w-full max-w-[600px]"
                  aria-label="Hapi Homes Duality Venn Diagram"
                >
                  <circle cx="210" cy="155" r="142" fill="none" stroke="#161F28" strokeWidth="1.75" />
                  <circle cx="430" cy="155" r="142" fill="none" stroke="#161F28" strokeWidth="1.75" />
                  <text
                    x="170"
                    y="162"
                    textAnchor="middle"
                    fill="#161F28"
                    fontSize="24"
                    fontWeight="500"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeDuality.leftTitle}
                  </text>
                  <text
                    x="470"
                    y="162"
                    textAnchor="middle"
                    fill="#161F28"
                    fontSize="24"
                    fontWeight="500"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeDuality.rightTitle}
                  </text>
                  <text
                    x="320"
                    y="148"
                    textAnchor="middle"
                    fill="#DD4223"
                    fontSize="15"
                    fontWeight="600"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Hapi
                  </text>
                  <text
                    x="320"
                    y="168"
                    textAnchor="middle"
                    fill="#DD4223"
                    fontSize="15"
                    fontWeight="600"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Homes
                  </text>
                </svg>
              </div>

              <div className="lg:col-span-3 space-y-2 lg:text-right order-3">
                <p className="hapi-eyebrow text-[#161F28]/65">Precision &amp; Craft</p>
                <ul className="space-y-2 text-base font-medium text-[#161F28]">
                  {activeDuality.rightDetail.map((item) => (
                    <li key={item} className="flex items-center lg:justify-end gap-2.5">
                      <span>{item}</span>
                      <span className="h-1 w-3.5 bg-[#161F28]" />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Brand Personality (PDF p.20) - Open architectural rule columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#161F28]/15">
            {BRAND_PERSONALITY.map((trait, index) => (
              <div key={trait.title} className="space-y-3">
                <span className="hapi-eyebrow text-[#161F28]/60">0{index + 1} · Personality</span>
                <h3 className="hapi-headline text-2xl sm:text-3xl text-[#161F28]">{trait.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#161F28]/80 max-w-xs">
                  {trait.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 15-MODEL ICON EXPLORER WITH H-ANCHORED ANIMATIONS (PDF pp. 46-49) */}
      <section className="bg-[#F5F5F5] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="hapi-eyebrow text-[#161F28]/65 mb-3">
                Home Icon Library · 15 Architectures
              </p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#161F28]">
                Retiring the <span className="hapi-italic">one size fits all</span> approach
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setShowAnchorH((s) => !s)}
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#161F28] bg-[#D9D4C8]/50 px-4 py-2.5 hover:bg-[#D9D4C8] transition-colors cursor-pointer"
              >
                <span className={`h-2.5 w-2.5 ${showAnchorH ? 'bg-[#DD4223]' : 'bg-[#AAA295]'}`} />
                <span>H Anchor Guide</span>
              </button>
              <Link
                to="/models"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#161F28] hover:text-[#DD4223] transition-colors"
              >
                <span>Compare All 15</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Tonal 15 Model Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {HAPI_MODELS.map((model) => {
              const isSelected = model.slug === selectedSlug;
              return (
                <button
                  key={model.slug}
                  type="button"
                  onClick={() => setSelectedSlug(model.slug)}
                  className={`group p-4 sm:p-6 flex flex-col items-center justify-between gap-3.5 transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#161F28] text-[#F5F5F5]'
                      : 'bg-[#D9D4C8]/35 text-[#161F28] hover:bg-[#D9D4C8]/75'
                  }`}
                >
                  <HomeModelIcon
                    slug={model.slug}
                    size={50}
                    highlightAnchorH={showAnchorH}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="text-center">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em]">
                      {model.name}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        isSelected ? 'text-[#D9D4C8]' : 'text-[#161F28]/65'
                      }`}
                    >
                      {model.sqft} sq ft
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Live Preview Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModel.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_ARCH }}
              className="mt-6 grid grid-cols-1 lg:grid-cols-12 bg-[#D9D4C8]/45"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] bg-[#D9D4C8] overflow-hidden">
                <img
                  src={activeModel.heroImage}
                  alt={`${activeModel.name} exterior`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-5 left-5 bg-[#161F28] text-[#F5F5F5] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em]">
                  {activeModel.roofProfile} · {activeModel.category}
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#161F28]/12">
                    <ModelIconLockup
                      slug={activeModel.slug}
                      name={activeModel.name}
                      iconHeight={48}
                      highlightAnchorH={showAnchorH}
                      animated
                    />
                    <span className="text-xs text-[#161F28]/65 uppercase tracking-[0.16em]">
                      {activeModel.deliveryWeeks} Weeks
                    </span>
                  </div>

                  <h3 className="mt-6 hapi-headline text-2xl sm:text-3xl text-[#161F28]">
                    {activeModel.tagline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#161F28]/80">
                    {activeModel.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 gap-4 pt-5 border-t border-[#161F28]/12 text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.16em] text-[#161F28]/65">Area</dt>
                      <dd className="mt-1 font-medium text-sm text-[#161F28]">
                        {activeModel.sqft} sq ft
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.16em] text-[#161F28]/65">Layout</dt>
                      <dd className="mt-1 font-medium text-sm text-[#161F28]">
                        {activeModel.bedrooms} Bed · {activeModel.bathrooms} Bath
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.16em] text-[#161F28]/65">Starting</dt>
                      <dd className="mt-1 font-medium text-sm text-[#161F28]">
                        ${activeModel.basePrice.toLocaleString()}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/configurator?model=${activeModel.slug}`}
                    className="inline-flex items-center gap-2.5 bg-[#161F28] text-[#F5F5F5] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors"
                  >
                    <span>Configure {activeModel.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/models/${activeModel.slug}`}
                    className="inline-flex items-center gap-2 bg-[#F5F5F5] text-[#161F28] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#161F28] hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>Full Floorplan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. DREAM HOMES USE CASES (PDF p.12) */}
      <section className="bg-[#F5F5F5] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="hapi-eyebrow text-[#161F28]/65 mb-3">Flexible Living Spaces</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#161F28]">
                Dream homes can look <span className="hapi-italic">like</span>
              </h2>
              <ul className="mt-8 space-y-1 border-t border-[#161F28]/12 pt-3">
                {DREAM_USE_CASES.map((item) => {
                  const active = item.id === activeDreamId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveDreamId(item.id)}
                        className={`relative w-full text-left py-3.5 px-4 flex items-center justify-between transition-colors cursor-pointer ${
                          active ? 'text-[#DD4223]' : 'text-[#161F28] hover:text-[#DD4223]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="dream-active-bg"
                            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                            className="absolute inset-0 bg-[#D9D4C8]/55"
                          />
                        )}
                        <span className="relative z-10 text-lg sm:text-xl font-medium tracking-[-0.015em]">
                          {item.title}
                        </span>
                        <span className="relative z-10 text-[11px] uppercase tracking-[0.18em] text-[#161F28]/65">
                          {item.modelName}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDream.id}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_ARCH }}
                  className="bg-[#D9D4C8]"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={activeDream.image}
                      alt={activeDream.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <span className="hapi-eyebrow text-[#161F28]/65">
                        Recommended · {activeDream.modelName}
                      </span>
                      <p className="mt-2 text-sm sm:text-base text-[#161F28] max-w-lg">
                        {activeDream.summary}
                      </p>
                    </div>
                    <Link
                      to={`/models/${activeDream.modelSlug}`}
                      className="shrink-0 inline-flex items-center gap-2 bg-[#161F28] text-[#F5F5F5] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors"
                    >
                      <span>See {activeDream.modelName}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ENGINEERING DUOTONE & KINETIC PATTERN (PDF pp. 44-45 & p.51) */}
      <section className="bg-[#D9D4C8] text-[#161F28]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 sm:p-14 lg:p-20 flex flex-col justify-between gap-10">
            <div>
              <p className="hapi-eyebrow text-[#161F28]/65 mb-4">Pre-Engineered Precision</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#161F28]">
                Be the engineer <span className="hapi-italic">of your dreams</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#161F28]/85 max-w-lg">
                And architect your own reality. Light steel gauge fabrication combines software
                intelligence with minimal-waste site construction.
              </p>
              <div className="mt-8">
                <Link
                  to="/process"
                  className="inline-flex items-center gap-3 bg-[#161F28] text-[#F5F5F5] px-6 py-3.5 text-sm font-medium hover:bg-[#DD4223] transition-colors"
                >
                  <span>Explore Steel Engineering</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Kinetic Architectural Pattern (PDF p.45, kept free of logos) */}
            <div>
              <HapiPatternBand
                scheme="sand-graphite"
                variant="stepped"
                kinetic
                className="h-24"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-rows-2 min-h-[460px]">
            <div className="relative overflow-hidden">
              <img
                src="/images/process-duotone.jpg"
                alt="Architectural CAD blueprint drafting and scale house model in duotone"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-5 bg-[#161F28] text-[#F5F5F5] px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
                01 · Software-Enabled Design
              </span>
            </div>
            <div className="relative overflow-hidden">
              <img
                src="/images/steel-frame-duotone.jpg"
                alt="Light steel gauge pre-engineered residential framing in Light Sand and Graphite duotone"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-5 bg-[#161F28] text-[#F5F5F5] px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
                02 · Light Steel Gauge Assembly
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CO-BRANDED PARTNER LOCKUPS SHOWCASE (PDF p.35) */}
      <section className="bg-[#F5F5F5] border-b border-[#161F28]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="hapi-eyebrow text-[#161F28]/65 mb-2">Brand Partnerships</p>
              <h2 className="hapi-headline text-2xl sm:text-4xl text-[#161F28]">
                Engineered alongside{' '}
                <span className="hapi-italic">iconic design partners</span>
              </h2>
            </div>
            <p className="text-xs text-[#161F28]/70 max-w-sm">
              Every partner specification integrates natively into our web configurator and 12-week
              assembly schedule.
            </p>
          </div>
          <PartnerLockups tone="graphite" showCoBranding />
        </div>
      </section>

      {/* 9. CONCIERGE SHOWROOM WARM WOOD FEATURE BAND (PDF p.8 & p.38) */}
      <section className="bg-[#DD4223] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="hapi-eyebrow text-[#F5F5F5]/85 mb-3">Concierge Showroom</p>
              <h2 className="hapi-headline text-3xl sm:text-5xl text-[#F5F5F5]">
                Experience material craft{' '}
                <span className="hapi-italic">in person</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F5F5F5]/90 max-w-lg">
                Walk full-scale material boards, inspect Light Sand, Cedar, and Graphite finishes,
                and configure your lot placement directly with our architectural advisors.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/showroom"
                  className="inline-flex items-center gap-2.5 bg-[#161F28] text-[#F5F5F5] px-6 py-3.5 text-sm font-medium hover:bg-[#F5F5F5] hover:text-[#161F28] transition-colors"
                >
                  <span>Book Showroom Visit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/showroom-interior.jpg"
                  alt="Hapi Homes minimalist concierge showroom with architectural scale models"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
