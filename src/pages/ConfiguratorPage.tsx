import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  RotateCcw,
  Share2,
  FileText,
  Sun,
  Moon,
  X,
  Printer,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HAPI_MODELS } from '../data/models';
import {
  HomeModelIcon,
  MODEL_ICON_SEGMENTS,
  ModelIconLockup,
  ModelSlug,
} from '../components/icons/HapiModelIcons';

interface CladdingOption {
  id: string;
  name: string;
  subtitle: string;
  swatchHex: string;
  bodyFill: string;
  ribStroke: string;
  frameHex: string;
  bgDay: string;
  priceDelta: number;
}

const CLADDING_OPTIONS: CladdingOption[] = [
  {
    id: 'graphite-cedar',
    name: 'Graphite Seam & Warm Cedar',
    subtitle: 'Matte standing-seam steel shell with oiled vertical cedar recesses',
    swatchHex: '#161F28',
    bodyFill: '#161F28',
    ribStroke: '#D9D4C8',
    frameHex: '#161F28',
    bgDay: '#D9D4C8',
    priceDelta: 0,
  },
  {
    id: 'light-sand',
    name: 'Light Sand Architectural Panel',
    subtitle: 'Mineral-toned high-density fiber cement with graphite mullion trims',
    swatchHex: '#D9D4C8',
    bodyFill: '#D9D4C8',
    ribStroke: '#161F28',
    frameHex: '#161F28',
    bgDay: '#F5F5F5',
    priceDelta: 6500,
  },
  {
    id: 'sawdust-timber',
    name: 'Sawdust Timber & Slate',
    subtitle: 'Weathered warm-gray larch rainscreen paired with dark architectural glazing',
    swatchHex: '#AAA295',
    bodyFill: '#AAA295',
    ribStroke: '#161F28',
    frameHex: '#161F28',
    bgDay: '#F5F5F5',
    priceDelta: 9200,
  },
  {
    id: 'warm-wood-accent',
    name: 'Warm Wood Terracotta Cladding',
    subtitle: 'Architectural baked terracotta metal ribs over a Graphite structural core',
    swatchHex: '#DD4223',
    bodyFill: '#DD4223',
    ribStroke: '#F5F5F5',
    frameHex: '#161F28',
    bgDay: '#D9D4C8',
    priceDelta: 11800,
  },
];

const PURPOSE_OPTIONS = [
  { id: 'primary', label: 'Primary Residence', delta: 0, note: 'Full residential code insulation & finishes' },
  { id: 'studio', label: 'Backyard Music Studio', delta: 7400, note: 'STC-58 acoustic wall isolation & studio wiring' },
  { id: 'adu-family', label: 'Grandma / Family ADU', delta: 4800, note: 'Zero-threshold entry & comfort grab blocking' },
  { id: 'office', label: 'Executive Home Office', delta: 3200, note: 'Dual-zone climate & concealed fiber conduit' },
  { id: 'rental', label: 'Income / Hospitality Suite', delta: 5500, note: 'Smart keypad entry & commercial-grade floors' },
];

const UPGRADE_SYSTEMS = [
  { id: 'sonos', partner: 'SONOS', name: 'Architectural In-Ceiling Audio', price: 3400 },
  { id: 'hay', partner: 'HAY', name: 'Curated Danish Lighting & Dining Edit', price: 8900 },
  { id: 'radiant', partner: 'HAPI MEP', name: 'Hydronic Radiant Underfloor Heating', price: 6800 },
  { id: 'solar', partner: 'SOLAR', name: 'Flush Roof Solar + 14kWh Storage Prep', price: 14500 },
];

export const ConfiguratorPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSlug = (searchParams.get('model') as ModelSlug) || 'kenmare';
  const validInitial = HAPI_MODELS.some((m) => m.slug === initialSlug) ? initialSlug : 'kenmare';
  const initialCladding = searchParams.get('cladding');
  const initialPurpose = searchParams.get('purpose');

  const [selectedSlug, setSelectedSlug] = useState<ModelSlug>(validInitial);
  const [claddingId, setCladdingId] = useState<string>(
    CLADDING_OPTIONS.some((c) => c.id === initialCladding) ? (initialCladding as string) : CLADDING_OPTIONS[0].id
  );
  const [purposeId, setPurposeId] = useState<string>(
    PURPOSE_OPTIONS.some((p) => p.id === initialPurpose) ? (initialPurpose as string) : PURPOSE_OPTIONS[0].id
  );
  const [upgrades, setUpgrades] = useState<string[]>(['sonos']);
  const [viewMode, setViewMode] = useState<'elevation' | 'photo' | 'floorplan'>('elevation');
  const [atmosphere, setAtmosphere] = useState<'day' | 'dusk'>('day');
  const [showAnchor, setShowAnchor] = useState<boolean>(true);
  const [showFinancing, setShowFinancing] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [lotLocation, setLotLocation] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const model = useMemo(
    () => HAPI_MODELS.find((m) => m.slug === selectedSlug) ?? HAPI_MODELS[0],
    [selectedSlug]
  );
  const cladding = useMemo(
    () => CLADDING_OPTIONS.find((c) => c.id === claddingId) ?? CLADDING_OPTIONS[0],
    [claddingId]
  );
  const purpose = useMemo(
    () => PURPOSE_OPTIONS.find((p) => p.id === purposeId) ?? PURPOSE_OPTIONS[0],
    [purposeId]
  );

  const selectedUpgradeItems = useMemo(
    () => UPGRADE_SYSTEMS.filter((u) => upgrades.includes(u.id)),
    [upgrades]
  );

  const totalPrice = useMemo(() => {
    const upgTotal = selectedUpgradeItems.reduce((sum, u) => sum + u.price, 0);
    return model.basePrice + cladding.priceDelta + purpose.delta + upgTotal;
  }, [model, cladding, purpose, selectedUpgradeItems]);

  // 20% down, 6.25% fixed APR, 30-year estimate
  const monthlyEstimate = useMemo(() => {
    const principal = totalPrice * 0.8;
    const r = 0.0625 / 12;
    const n = 360;
    const pmt = (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    return Math.round(pmt);
  }, [totalPrice]);

  const syncParams = (mSlug: ModelSlug, cId: string, pId: string) => {
    setSearchParams({ model: mSlug, cladding: cId, purpose: pId }, { replace: true });
  };

  const handleSelectModel = (slug: ModelSlug) => {
    setSelectedSlug(slug);
    syncParams(slug, claddingId, purposeId);
    setSubmittedRef(null);
  };

  const handleSelectCladding = (id: string) => {
    setCladdingId(id);
    syncParams(selectedSlug, id, purposeId);
    setSubmittedRef(null);
  };

  const handleSelectPurpose = (id: string) => {
    setPurposeId(id);
    syncParams(selectedSlug, claddingId, id);
    setSubmittedRef(null);
  };

  const toggleUpgrade = (id: string) => {
    setUpgrades((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSubmittedRef(null);
  };

  const resetConfig = () => {
    setCladdingId(CLADDING_OPTIONS[0].id);
    setPurposeId(PURPOSE_OPTIONS[0].id);
    setUpgrades([]);
    setAtmosphere('day');
    setSubmittedRef(null);
    syncParams(selectedSlug, CLADDING_OPTIONS[0].id, PURPOSE_OPTIONS[0].id);
  };

  const handleCopyShareLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    const refCode = `HAPI-${model.name.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const elevationSegs = MODEL_ICON_SEGMENTS[model.slug];
  const isDusk = atmosphere === 'dusk';

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Top Bar */}
      <section className="border-b border-[#161F28]/10 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="hapi-eyebrow text-[#161F28]/65 mb-3">
              Web Based App · Software-Enabled Design
            </p>
            <h1 className="hapi-headline text-3xl sm:text-5xl text-[#161F28]">
              Become the <span className="hapi-italic">architect</span> of your space
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#161F28] bg-[#D9D4C8]/50 hover:bg-[#D9D4C8] px-4 py-2.5 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#DD4223]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Spec Link Copied' : 'Share Config'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDossierOpen(true)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#161F28] bg-[#D9D4C8]/50 hover:bg-[#D9D4C8] px-4 py-2.5 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Spec Sheet</span>
            </button>
            <button
              type="button"
              onClick={resetConfig}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#161F28]/70 hover:text-[#161F28] px-3 py-2.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Split Studio */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Sticky Live Architectural Studio */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#D9D4C8]/35 border border-[#161F28]/12">
              {/* Viewport Toolbar */}
              <div className="px-5 sm:px-6 py-4 border-b border-[#161F28]/12 flex flex-wrap items-center justify-between gap-4 bg-[#F5F5F5]">
                <ModelIconLockup
                  slug={model.slug}
                  name={model.name}
                  iconHeight={32}
                  highlightAnchorH={showAnchor}
                  animated
                />

                <div className="flex flex-wrap items-center gap-3">
                  {viewMode === 'elevation' && (
                    <div className="inline-flex items-center bg-[#D9D4C8]/50 p-0.5">
                      <button
                        type="button"
                        onClick={() => setAtmosphere('day')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          atmosphere === 'day'
                            ? 'bg-[#F5F5F5] text-[#161F28]'
                            : 'text-[#161F28]/70'
                        }`}
                      >
                        <Sun className="w-3 h-3" />
                        <span>Day</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAtmosphere('dusk')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          atmosphere === 'dusk'
                            ? 'bg-[#161F28] text-[#F5F5F5]'
                            : 'text-[#161F28]/70'
                        }`}
                      >
                        <Moon className="w-3 h-3" />
                        <span>Dusk</span>
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-1 bg-[#D9D4C8]/45 p-1">
                    {(['elevation', 'photo', 'floorplan'] as const).map((tab) => {
                      const active = viewMode === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setViewMode(tab)}
                          className={`relative px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                            active ? 'text-[#F5F5F5]' : 'text-[#161F28]/75 hover:text-[#161F28]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="config-view-pill"
                              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                              className="absolute inset-0 bg-[#161F28]"
                            />
                          )}
                          <span className="relative z-10">{tab}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Viewport Canvas */}
              <div
                className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden flex items-center justify-center transition-colors duration-500"
                style={{
                  backgroundColor:
                    viewMode === 'elevation'
                      ? isDusk
                        ? '#161F28'
                        : cladding.bgDay
                      : '#D9D4C8',
                }}
              >
                <AnimatePresence mode="wait">
                  {viewMode === 'elevation' && (
                    <motion.div
                      key={`elev-${model.slug}-${cladding.id}-${atmosphere}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full p-5 sm:p-8 flex flex-col justify-between"
                    >
                      <div
                        className={`shrink-0 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] ${
                          isDusk ? 'text-[#D9D4C8]' : 'text-[#161F28]/70'
                        }`}
                      >
                        <span>Frontal Elevation · {model.dimensions}</span>
                        <button
                          type="button"
                          onClick={() => setShowAnchor((s) => !s)}
                          className="shrink-0 inline-flex items-center gap-1.5 hover:text-[#DD4223] cursor-pointer"
                        >
                          <span
                            className={`h-2 w-2 ${showAnchor ? 'bg-[#DD4223]' : 'bg-[#AAA295]'}`}
                          />
                          <span>Anchor H</span>
                        </button>
                      </div>

                      <div className="flex-1 min-h-0 flex items-center justify-center py-3">
                        <svg
                          viewBox="200 280 1740 1380"
                          preserveAspectRatio="xMidYMid meet"
                          className="h-full w-full max-h-full"
                          fill="none"
                        >
                          <defs>
                            {/* Cladding vertical rib texture */}
                            <pattern
                              id="cladding-ribs"
                              width="34"
                              height="100"
                              patternUnits="userSpaceOnUse"
                            >
                              <rect width="34" height="100" fill={cladding.bodyFill} fillOpacity="0.16" />
                              <line
                                x1="17"
                                y1="0"
                                x2="17"
                                y2="100"
                                stroke={isDusk ? '#D9D4C8' : cladding.ribStroke}
                                strokeOpacity="0.18"
                                strokeWidth="3"
                              />
                            </pattern>
                          </defs>

                          {/* Architectural subtle grid datum */}
                          <line
                            x1="220"
                            y1="1548"
                            x2="1920"
                            y2="1548"
                            stroke={isDusk ? '#AAA295' : '#161F28'}
                            strokeOpacity={isDusk ? 0.55 : 0.35}
                            strokeWidth="8"
                            strokeDasharray="16 16"
                          />
                          <line
                            x1="220"
                            y1="700"
                            x2="1920"
                            y2="700"
                            stroke={isDusk ? '#AAA295' : '#161F28'}
                            strokeOpacity="0.1"
                            strokeWidth="4"
                          />
                          <line
                            x1="220"
                            y1="1348"
                            x2="1920"
                            y2="1348"
                            stroke={isDusk ? '#AAA295' : '#161F28'}
                            strokeOpacity="0.1"
                            strokeWidth="4"
                          />

                          {/* Side wings material texture fill */}
                          <rect x="490" y="700" width="374" height="648" fill="url(#cladding-ribs)" />
                          <rect x="1188" y="700" width="372" height="648" fill="url(#cladding-ribs)" />

                          {/* Central H architectural glazing bay (warm dusk glow vs daylight sky reflection) */}
                          <rect
                            x="864"
                            y="700"
                            width="324"
                            height="648"
                            fill={isDusk ? '#DD4223' : cladding.swatchHex}
                            fillOpacity={isDusk ? 0.36 : 0.14}
                          />
                          {isDusk && (
                            <rect
                              x="894"
                              y="740"
                              width="264"
                              height="568"
                              fill="#F5F5F5"
                              fillOpacity="0.12"
                            />
                          )}

                          {/* Architectural perimeter & structural mullions */}
                          <g
                            stroke={isDusk ? '#F5F5F5' : cladding.frameHex}
                            strokeWidth="20"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                          >
                            {elevationSegs.map(([x1, y1, x2, y2], idx) => (
                              <motion.line
                                key={`${model.slug}-${idx}`}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                initial={{ pathLength: 0.25, opacity: 0.6 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 0.35, delay: idx * 0.015, ease: [0.22, 1, 0.36, 1] }}
                              />
                            ))}
                          </g>

                          {/* Central H Structural Anchor Guide (PDF p.47) */}
                          {showAnchor && (
                            <g stroke="#DD4223" strokeWidth="24" strokeLinecap="square">
                              <line x1="864" y1="700" x2="864" y2="1348" />
                              <line x1="1188" y1="700" x2="1188" y2="1348" />
                              <line x1="864" y1="1024" x2="1188" y2="1024" />
                            </g>
                          )}
                        </svg>
                      </div>

                      <div
                        className={`shrink-0 flex flex-wrap items-center justify-between gap-4 pt-3 border-t text-xs ${
                          isDusk
                            ? 'border-[#F5F5F5]/15 text-[#D9D4C8]'
                            : 'border-[#161F28]/15 text-[#161F28]'
                        }`}
                      >
                        <span>Envelope: {cladding.name}</span>
                        <span>Use Case: {purpose.label}</span>
                      </div>
                    </motion.div>
                  )}

                  {viewMode === 'photo' && (
                    <motion.img
                      key={`photo-${model.slug}`}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      src={model.heroImage}
                      alt={`${model.name} architectural preview`}
                      className="h-full w-full object-cover"
                    />
                  )}

                  {viewMode === 'floorplan' && (
                    <motion.img
                      key={`plan-${model.slug}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      src={model.floorplanImage}
                      alt={`${model.name} floorplan`}
                      className="h-full w-full object-contain bg-[#F5F5F5] p-6"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Live Metric Ledger */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#161F28]/12 border-t border-[#161F28]/12 bg-[#F5F5F5]">
                <div className="p-4 sm:p-5">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#161F28]/60">
                    Footprint
                  </span>
                  <span className="mt-1 block text-base font-medium">{model.sqft} sq ft</span>
                </div>
                <div className="p-4 sm:p-5">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#161F28]/60">
                    Zoning
                  </span>
                  <span className="mt-1 block text-base font-medium">
                    {model.bedrooms} Bed / {model.bathrooms} Bath
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#161F28]/60">
                    Delivery
                  </span>
                  <span className="mt-1 block text-base font-medium">
                    {model.deliveryWeeks} Weeks
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFinancing((f) => !f)}
                  className="p-4 sm:p-5 bg-[#161F28] text-[#F5F5F5] text-left hover:bg-[#DD4223] transition-colors cursor-pointer"
                  title="Toggle turnkey cash vs estimated monthly financing"
                >
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#D9D4C8]">
                    {showFinancing ? 'Est. Monthly (30yr)' : 'Estimated Turnkey'}
                  </span>
                  <span className="mt-1 block text-lg font-medium">
                    {showFinancing
                      ? `~$${monthlyEstimate.toLocaleString()}/mo`
                      : `$${totalPrice.toLocaleString()}`}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#161F28]/65 px-1">
              <span>Click the dark total box to toggle monthly financing estimate.</span>
              <Link
                to={`/models/${model.slug}`}
                className="inline-flex items-center gap-1.5 text-[#161F28] font-medium hover:text-[#DD4223]"
              >
                <span>Full {model.name} Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT: 5-Step Configuration Rail */}
          <div className="lg:col-span-5 space-y-8">
            {/* Step 1: Select Base Model */}
            <div className="bg-[#D9D4C8]/30 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <span className="hapi-eyebrow text-[#161F28]/65">01 · Base Architecture</span>
                <span className="text-xs font-medium text-[#161F28]">{model.name}</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {HAPI_MODELS.map((m) => {
                  const active = m.slug === model.slug;
                  return (
                    <button
                      key={m.slug}
                      type="button"
                      onClick={() => handleSelectModel(m.slug)}
                      className={`p-2.5 flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161F28] text-[#F5F5F5]'
                          : 'bg-[#F5F5F5] text-[#161F28] hover:bg-[#D9D4C8]'
                      }`}
                    >
                      <HomeModelIcon slug={m.slug} size={26} />
                      <span className="text-[9.5px] uppercase tracking-[0.1em] truncate w-full text-center">
                        {m.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Material Envelope */}
            <div className="bg-[#D9D4C8]/30 p-6 sm:p-8">
              <span className="hapi-eyebrow text-[#161F28]/65 block mb-5">
                02 · Exterior Material Palette
              </span>
              <div className="space-y-2.5">
                {CLADDING_OPTIONS.map((opt) => {
                  const active = opt.id === cladding.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectCladding(opt.id)}
                      className={`w-full text-left p-4 flex items-start gap-4 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161F28] text-[#F5F5F5]'
                          : 'bg-[#F5F5F5] text-[#161F28] hover:bg-[#D9D4C8]/75'
                      }`}
                    >
                      <span
                        className="mt-0.5 h-6 w-6 shrink-0 border border-[#F5F5F5]/40"
                        style={{ backgroundColor: opt.swatchHex }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{opt.name}</span>
                          <span className={`text-xs ${active ? 'text-[#D9D4C8]' : 'text-[#161F28]/70'}`}>
                            {opt.priceDelta === 0
                              ? 'Included'
                              : `+$${opt.priceDelta.toLocaleString()}`}
                          </span>
                        </div>
                        <p className={`mt-1 text-xs ${active ? 'text-[#D9D4C8]/80' : 'text-[#161F28]/70'}`}>
                          {opt.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Living Purpose */}
            <div className="bg-[#D9D4C8]/30 p-6 sm:p-8">
              <span className="hapi-eyebrow text-[#161F28]/65 block mb-5">
                03 · Living Purpose &amp; Acoustic Spec
              </span>
              <div className="space-y-2">
                {PURPOSE_OPTIONS.map((opt) => {
                  const active = opt.id === purpose.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectPurpose(opt.id)}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer border-l-2 ${
                        active
                          ? 'border-[#DD4223] bg-[#F5F5F5] text-[#161F28]'
                          : 'border-transparent bg-[#F5F5F5]/75 text-[#161F28]/85 hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium">{opt.label}</span>
                        <span className="block text-xs text-[#161F28]/65 mt-0.5">{opt.note}</span>
                      </div>
                      <span className="text-xs font-medium shrink-0">
                        {opt.delta === 0 ? 'Standard' : `+$${opt.delta.toLocaleString()}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Partner Systems */}
            <div className="bg-[#D9D4C8]/30 p-6 sm:p-8">
              <span className="hapi-eyebrow text-[#161F28]/65 block mb-5">
                04 · Curated Partner Systems
              </span>
              <div className="space-y-2.5">
                {UPGRADE_SYSTEMS.map((sys) => {
                  const checked = upgrades.includes(sys.id);
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => toggleUpgrade(sys.id)}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#161F28] text-[#F5F5F5]'
                          : 'bg-[#F5F5F5] text-[#161F28] hover:bg-[#D9D4C8]/75'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-4 w-4 border flex items-center justify-center ${
                            checked ? 'border-[#DD4223] bg-[#DD4223]' : 'border-current/40'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 text-[#F5F5F5]" />}
                        </span>
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.18em] opacity-70 block">
                            {sys.partner}
                          </span>
                          <span className="text-sm font-medium">{sys.name}</span>
                        </div>
                      </div>
                      <span className="text-xs font-medium">+${sys.price.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Lock Build Spec */}
            <div className="bg-[#161F28] text-[#F5F5F5] p-6 sm:p-8">
              {submittedRef ? (
                <div className="space-y-4">
                  <span className="hapi-eyebrow text-[#DD4223]">Specification Logged</span>
                  <h3 className="hapi-headline text-2xl sm:text-3xl text-[#F5F5F5]">
                    Your {model.name} dossier <span className="hapi-italic text-[#D9D4C8]">is ready</span>
                  </h3>
                  <p className="text-sm text-[#D9D4C8] leading-relaxed">
                    Reference <strong className="text-[#F5F5F5]">{submittedRef}</strong> has been
                    assigned to our pre-engineering concierge desk for{' '}
                    <strong className="text-[#F5F5F5]">{clientEmail}</strong>.
                  </p>
                  <div className="p-4 border border-[#F5F5F5]/15 text-xs space-y-1.5 text-[#D9D4C8]">
                    <p>Model: {model.name} ({model.sqft} sq ft)</p>
                    <p>Envelope: {cladding.name}</p>
                    <p>Purpose: {purpose.label}</p>
                    <p className="text-[#F5F5F5] font-medium pt-1">
                      Estimated Turnkey Total: ${totalPrice.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setDossierOpen(true)}
                      className="bg-[#F5F5F5] text-[#161F28] px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
                    >
                      Open Printable Spec Sheet
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="text-xs uppercase tracking-[0.16em] text-[#D9D4C8] hover:text-[#F5F5F5] cursor-pointer"
                    >
                      Modify Spec
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-[#F5F5F5]/15 pb-4">
                    <div>
                      <span className="hapi-eyebrow text-[#AAA295] block">05 · Lock Build Spec</span>
                      <p className="text-xs text-[#D9D4C8] mt-1">
                        Receive site zoning checklist &amp; CAD engineering dossier
                      </p>
                    </div>
                    <span className="hapi-headline text-2xl text-[#F5F5F5]">
                      ${totalPrice.toLocaleString()}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#F5F5F5]/8 border border-[#F5F5F5]/20 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#AAA295] focus:outline-none focus:border-[#DD4223]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-[#F5F5F5]/8 border border-[#F5F5F5]/20 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#AAA295] focus:outline-none focus:border-[#DD4223]"
                    />
                    <input
                      type="text"
                      placeholder="City / Parcel Location (Optional)"
                      value={lotLocation}
                      onChange={(e) => setLotLocation(e.target.value)}
                      className="w-full bg-[#F5F5F5]/8 border border-[#F5F5F5]/20 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#AAA295] focus:outline-none focus:border-[#DD4223]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#DD4223] text-[#F5F5F5] py-3.5 text-sm font-medium uppercase tracking-[0.14em] hover:bg-[#F5F5F5] hover:text-[#161F28] transition-colors cursor-pointer"
                  >
                    Reserve Spec &amp; Request Engineering Dossier
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Printable Architectural Spec Sheet Modal */}
      <AnimatePresence>
        {dossierOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#161F28]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            onClick={() => setDossierOpen(false)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5F5F5] text-[#161F28] w-full max-w-2xl max-h-[88vh] overflow-auto p-7 sm:p-10"
            >
              <div className="flex items-start justify-between pb-6 border-b border-[#161F28]/15">
                <div>
                  <span className="hapi-eyebrow text-[#161F28]/60">Architectural Specification</span>
                  <div className="mt-3">
                    <ModelIconLockup slug={model.slug} name={model.name} iconHeight={40} animated />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDossierOpen(false)}
                  className="p-2 text-[#161F28] hover:text-[#DD4223] cursor-pointer"
                  aria-label="Close spec sheet"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-[#161F28]/10">
                  <span className="text-[#161F28]/70">Base Residence ({model.sqft} sq ft)</span>
                  <span className="font-medium">${model.basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#161F28]/10">
                  <span className="text-[#161F28]/70">Exterior Envelope: {cladding.name}</span>
                  <span className="font-medium">
                    {cladding.priceDelta === 0 ? 'Included' : `+$${cladding.priceDelta.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#161F28]/10">
                  <span className="text-[#161F28]/70">Living Configuration: {purpose.label}</span>
                  <span className="font-medium">
                    {purpose.delta === 0 ? 'Included' : `+$${purpose.delta.toLocaleString()}`}
                  </span>
                </div>
                {selectedUpgradeItems.map((item) => (
                  <div key={item.id} className="flex justify-between py-2 border-b border-[#161F28]/10">
                    <span className="text-[#161F28]/70">
                      {item.partner} · {item.name}
                    </span>
                    <span className="font-medium">+${item.price.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-4 text-lg font-medium">
                  <span>Estimated Turnkey Total ({model.deliveryWeeks} Weeks)</span>
                  <span className="text-[#DD4223]">${totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-xs text-[#161F28]/65 pt-2">
                  Includes cold-formed light steel gauge structural frame, CNC fabrication, interior
                  millwork, and standard crane assembly. Site foundation &amp; municipal utility tie-ins
                  confirmed during Site Feasibility review.
                </p>
              </div>

              <div className="mt-8 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 bg-[#161F28] text-[#F5F5F5] px-5 py-2.5 text-xs uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Dossier</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
