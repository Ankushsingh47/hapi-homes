import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, X, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HAPI_MODELS, HomeCategory, HomeModel, RoofProfile } from '../data/models';
import { HomeModelIcon, ModelIconLockup, ModelSlug } from '../components/icons/HapiModelIcons';

const CATEGORIES: Array<'All' | HomeCategory> = [
  'All',
  'ADU & Studio',
  '1–2 Bedroom',
  '3–4 Bedroom',
  'Signature Pavilion',
];

const ROOFS: Array<'All' | RoofProfile> = [
  'All',
  'Gable',
  'Flat / Modular',
  'Mono-Pitch',
  'A-Frame',
];

type SortOption = 'featured' | 'sqft-asc' | 'sqft-desc' | 'price-asc';

export const ModelsCatalogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | HomeCategory>('All');
  const [selectedRoof, setSelectedRoof] = useState<'All' | RoofProfile>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showAnchorH, setShowAnchorH] = useState(false);
  const [compareSlugs, setCompareSlugs] = useState<ModelSlug[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = HAPI_MODELS.filter((m) => {
      const catOk = selectedCategory === 'All' || m.category === selectedCategory;
      const roofOk = selectedRoof === 'All' || m.roofProfile === selectedRoof;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.idealFor.some((item) => item.toLowerCase().includes(q));
      return catOk && roofOk && qOk;
    });

    if (sortBy === 'sqft-asc') return [...list].sort((a, b) => a.sqft - b.sqft);
    if (sortBy === 'sqft-desc') return [...list].sort((a, b) => b.sqft - a.sqft);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.basePrice - b.basePrice);
    return list;
  }, [selectedCategory, selectedRoof, searchQuery, sortBy]);

  const compareModels = useMemo(
    () => compareSlugs.map((slug) => HAPI_MODELS.find((m) => m.slug === slug)).filter(Boolean) as HomeModel[],
    [compareSlugs]
  );

  const toggleCompare = (slug: ModelSlug) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-24">
      {/* Header Band */}
      <section className="border-b border-[#161F28]/10 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="hapi-eyebrow text-[#161F28]/65 mb-4">
                Architecture Portfolio · 15 Models
              </p>
              <h1 className="hapi-headline text-4xl sm:text-6xl text-[#161F28]">
                Pre-engineered homes <span className="hapi-italic">built around you</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-[#161F28]/75">
                Every model icon builds outward from the central H structural grid—allowing modular
                customization across ADUs, multi-bedroom residences, and sculptural pavilions.
              </p>
            </div>
          </div>

          {/* Search, Category, Roof & Sort Toolbar */}
          <div className="mt-10 pt-8 border-t border-[#161F28]/12 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                        active ? 'text-[#F5F5F5]' : 'text-[#161F28] bg-[#D9D4C8]/40 hover:bg-[#D9D4C8]/75'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="catalog-cat-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-[#161F28]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#161F28]/55 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search model or use..."
                    className="bg-[#D9D4C8]/35 border border-[#161F28]/15 pl-9 pr-3 py-2 text-xs text-[#161F28] placeholder:text-[#161F28]/55 focus:outline-none focus:border-[#DD4223] w-48"
                  />
                </div>
                <select
                  aria-label="Sort models"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-[#D9D4C8]/35 border border-[#161F28]/15 px-3 py-2 text-xs text-[#161F28] focus:outline-none focus:border-[#DD4223]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="sqft-asc">Footprint: Small to Large</option>
                  <option value="sqft-desc">Footprint: Large to Small</option>
                  <option value="price-asc">Price: Low to High</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#161F28]/65 mr-1">
                  Roof:
                </span>
                {ROOFS.map((roof) => (
                  <button
                    key={roof}
                    type="button"
                    onClick={() => setSelectedRoof(roof)}
                    className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      selectedRoof === roof
                        ? 'bg-[#DD4223] text-[#F5F5F5]'
                        : 'bg-[#D9D4C8]/35 text-[#161F28]/80 hover:bg-[#D9D4C8]/75'
                    }`}
                  >
                    {roof}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAnchorH((s) => !s)}
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#161F28] bg-[#D9D4C8]/45 px-3.5 py-1.5 hover:bg-[#D9D4C8] cursor-pointer"
              >
                <span className={`h-2 w-2 ${showAnchorH ? 'bg-[#DD4223]' : 'bg-[#AAA295]'}`} />
                H Anchor Grid
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#161F28]/65">
          <span>
            Showing {filtered.length} of {HAPI_MODELS.length} Architectures
          </span>
          <span>Select up to 3 to compare</span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center bg-[#D9D4C8]/35">
            <p className="hapi-headline text-2xl text-[#161F28]">No models match these filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedRoof('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center gap-2 bg-[#161F28] text-[#F5F5F5] px-5 py-2.5 text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((model, index) => {
              const isCompared = compareSlugs.includes(model.slug);
              return (
                <motion.article
                  key={model.slug}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25), ease: [0.22, 1, 0.36, 1] }}
                  className="group bg-[#D9D4C8]/30 hover:bg-[#D9D4C8]/55 flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    <Link
                      to={`/models/${model.slug}`}
                      className="block relative aspect-[4/3] overflow-hidden bg-[#D9D4C8]"
                    >
                      <img
                        src={model.heroImage}
                        alt={`${model.name} — ${model.tagline}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute top-4 left-4 bg-[#161F28]/90 text-[#F5F5F5] px-3 py-1 text-[10px] uppercase tracking-[0.18em]">
                        {model.roofProfile}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-[#F5F5F5]/95 p-2.5 text-[#161F28]">
                        <HomeModelIcon
                          slug={model.slug}
                          size={32}
                          highlightAnchorH={showAnchorH}
                        />
                      </div>
                    </Link>

                    <div className="p-7">
                      <div className="pb-4 border-b border-[#161F28]/12 flex items-center justify-between gap-2">
                        <ModelIconLockup
                          slug={model.slug}
                          name={model.name}
                          iconHeight={36}
                          highlightAnchorH={showAnchorH}
                        />
                        <span className="text-xs font-medium text-[#161F28]">
                          ${model.basePrice.toLocaleString()}
                        </span>
                      </div>

                      <p className="mt-4 text-sm font-medium text-[#161F28]">{model.tagline}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[#161F28]/75">
                        {model.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#161F28]/12 grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#161F28]/60">
                            Footprint
                          </span>
                          <span className="font-medium">{model.sqft} sq ft</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#161F28]/60">
                            Rooms
                          </span>
                          <span className="font-medium">
                            {model.bedrooms} Bd · {model.bathrooms} Ba
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#161F28]/60">
                            Lead Time
                          </span>
                          <span className="font-medium">{model.deliveryWeeks} Weeks</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-7 pb-7 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <Link
                        to={`/models/${model.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F5F5F5] py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#161F28] hover:bg-[#161F28] hover:text-[#F5F5F5] transition-colors"
                      >
                        <span>Dossier</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/configurator?model=${model.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-[#161F28] text-[#F5F5F5] py-2.5 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors"
                      >
                        <span>Configure</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(model.slug)}
                      className={`w-full py-2 text-[11px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-[#DD4223] text-[#F5F5F5]'
                          : 'text-[#161F28]/70 hover:text-[#161F28]'
                      }`}
                    >
                      <Scale className="w-3.5 h-3.5" />
                      <span>{isCompared ? 'Added to Compare' : 'Compare Model'}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {/* Sticky Compare Bar */}
      <AnimatePresence>
        {compareModels.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-[#161F28] text-[#F5F5F5] px-6 py-4 shadow-xl flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#AAA295]">
                Compare ({compareModels.length}/3):
              </span>
              {compareModels.map((cm) => (
                <button
                  key={cm.slug}
                  type="button"
                  onClick={() => toggleCompare(cm.slug)}
                  className="inline-flex items-center gap-1.5 bg-[#F5F5F5]/10 px-3 py-1 text-xs hover:bg-[#DD4223] transition-colors cursor-pointer"
                >
                  <span>{cm.name}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCompareSlugs([])}
                className="text-xs text-[#AAA295] hover:text-[#F5F5F5] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="bg-[#DD4223] text-[#F5F5F5] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#F5F5F5] hover:text-[#161F28] transition-colors cursor-pointer"
              >
                Compare Specs
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-Side Comparison Modal */}
      <AnimatePresence>
        {compareOpen && compareModels.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#161F28]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            onClick={() => setCompareOpen(false)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F5F5F5] text-[#161F28] w-full max-w-4xl max-h-[88vh] overflow-auto p-6 sm:p-10"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#161F28]/15">
                <div>
                  <span className="hapi-eyebrow text-[#161F28]/60">Side-by-Side Comparison</span>
                  <h2 className="hapi-headline text-2xl sm:text-3xl mt-1">
                    Architectural <span className="hapi-italic">specification matrix</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="p-2 text-[#161F28] hover:text-[#DD4223] cursor-pointer"
                  aria-label="Close comparison"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#161F28]/15">
                      <th className="py-4 pr-4 text-[10px] uppercase tracking-[0.18em] text-[#161F28]/60">
                        Metric
                      </th>
                      {compareModels.map((cm) => (
                        <th key={cm.slug} className="py-4 px-3">
                          <ModelIconLockup slug={cm.slug} name={cm.name} iconHeight={32} animated />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#161F28]/10">
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Typology</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3">
                          {cm.category} · {cm.roofProfile}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Floor Area</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3 font-medium">
                          {cm.sqft} sq ft ({cm.sqm})
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Dimensions</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3">
                          {cm.dimensions}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Rooms</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3">
                          {cm.bedrooms} Bed · {cm.bathrooms} Bath
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Turnkey Lead</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3">
                          {cm.deliveryWeeks} Weeks
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Base Price</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-3.5 px-3 font-semibold text-[#DD4223]">
                          ${cm.basePrice.toLocaleString()}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-[#161F28]/70">Action</td>
                      {compareModels.map((cm) => (
                        <td key={cm.slug} className="py-4 px-3">
                          <Link
                            to={`/configurator?model=${cm.slug}`}
                            onClick={() => setCompareOpen(false)}
                            className="inline-flex items-center gap-1.5 bg-[#161F28] text-[#F5F5F5] px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] hover:bg-[#DD4223] transition-colors"
                          >
                            <span>Configure</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
