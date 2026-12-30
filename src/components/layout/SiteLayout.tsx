import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

interface SiteLayoutProps {
  children: React.ReactNode;
  onReplayMnemonic: () => void;
}

export const SiteLayout: React.FC<SiteLayoutProps> = ({ children, onReplayMnemonic }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#161F28]">
      <SiteHeader />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <SiteFooter onReplayMnemonic={onReplayMnemonic} />
    </div>
  );
};
