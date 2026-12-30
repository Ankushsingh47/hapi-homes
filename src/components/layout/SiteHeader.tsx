import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { HapiCombinationMark } from '../brand/HapiLogo';

const NAV_ITEMS = [
  { to: '/models', label: 'Models', count: '15' },
  { to: '/configurator', label: 'Configurator' },
  { to: '/process', label: 'Engineering' },
  { to: '/showroom', label: 'Showroom' },
];

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F5F5]/95 backdrop-blur-md border-b border-[#161F28]/12'
          : 'bg-[#F5F5F5] border-b border-[#161F28]/8'
      }`}
    >
      {/* Clear space >= Hapi Mark height enforced by generous container height & padding (PDF p.35) */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex h-20 sm:h-24 items-center justify-between gap-8">
          <Link
            to="/"
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DD4223] py-2"
            aria-label="Hapi Homes — Home"
            onClick={() => setMobileOpen(false)}
          >
            <HapiCombinationMark variant="horizontal" tone="graphite" width={144} />
          </Link>

          <nav className="hidden md:flex items-center gap-10" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.to || (item.to === '/models' && pathname.startsWith('/models/'));
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`group relative inline-flex items-baseline gap-1.5 text-[14px] font-medium tracking-[-0.01em] py-1 transition-colors ${
                    isActive ? 'text-[#DD4223]' : 'text-[#161F28] hover:text-[#DD4223]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <span className="text-[10px] font-normal tracking-wider text-[#161F28]/60 group-hover:text-[#DD4223]">
                      {item.count}
                    </span>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#DD4223]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/configurator"
              className="group inline-flex items-center gap-2.5 bg-[#161F28] text-[#F5F5F5] px-5 py-3 text-[13px] font-medium tracking-[0.01em] hover:bg-[#DD4223] transition-colors duration-200"
            >
              <span>Design Your Home</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 text-[#161F28] hover:text-[#DD4223] transition-colors cursor-pointer"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[#161F28]/10 bg-[#F5F5F5]"
          >
            <nav className="px-6 py-8 flex flex-col gap-5" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-2.5 border-b border-[#161F28]/10 text-xl font-medium ${
                      isActive ? 'text-[#DD4223]' : 'text-[#161F28]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <span className="text-xs text-[#161F28]/65">{item.count} Models</span>
                  )}
                </NavLink>
              ))}
              <Link
                to="/configurator"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-between bg-[#161F28] text-[#F5F5F5] px-5 py-4 text-sm font-medium hover:bg-[#DD4223] transition-colors"
              >
                <span>Launch Web Configurator</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
