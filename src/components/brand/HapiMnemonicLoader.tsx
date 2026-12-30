import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MODEL_ICON_SEGMENTS, ModelSlug } from '../icons/HapiModelIcons';

interface HapiMnemonicLoaderProps {
  onComplete: () => void;
}

const SEQUENCE: Array<{ key: ModelSlug | 'hapi-mark'; label: string }> = [
  { key: 'hapi-mark', label: 'Hapi Mark · Structural Core' },
  { key: 'kenmare', label: 'Kenmare · 1024 sq ft' },
  { key: 'martello', label: 'Martello · Modular Pavilion' },
  { key: 'rathdown', label: 'Rathdown · A-Frame' },
];

/**
 * PDF Page 32 ("The Hapi Mnemonic"):
 * Starts as a horizontal structural bar, draws the central H anchor,
 * physically unfolds its two architectural wings in perspective around the H,
 * then morphs through Hapi Homes models before sliding upward to reveal the site.
 */
export const HapiMnemonicLoader: React.FC<HapiMnemonicLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'bar' | 'h-core' | 'fold-out' | 'morph' | 'exit'>('bar');
  const [seqIndex, setSeqIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    const t1 = setTimeout(() => setPhase('h-core'), 240);
    const t2 = setTimeout(() => setPhase('fold-out'), 560);
    const t3 = setTimeout(() => {
      setPhase('morph');
      setSeqIndex(1);
    }, 980);
    const t4 = setTimeout(() => setSeqIndex(2), 1240);
    const t5 = setTimeout(() => setSeqIndex(3), 1500);
    const t6 = setTimeout(() => setPhase('exit'), 1780);
    const t7 = setTimeout(onComplete, 2180);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
    };
  }, [onComplete]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onComplete]);

  const active = SEQUENCE[seqIndex];
  const segs = MODEL_ICON_SEGMENTS[active.key];

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={phase === 'exit' ? { y: '-100%', opacity: 0.96 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F5F5] text-[#161F28] cursor-pointer select-none"
      onClick={onComplete}
      role="status"
      aria-label="Loading Hapi Homes"
    >
      <div className="relative flex flex-col items-center">
        <div className="h-44 w-56 flex items-center justify-center">
          {phase === 'bar' && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-[3.5px] w-20 bg-[#161F28] origin-center"
            />
          )}

          {(phase === 'h-core' || phase === 'fold-out') && (
            <svg viewBox="450 470 1150 1120" className="h-40 w-44 overflow-visible" fill="none">
              {/* Central H structural anchor draws first */}
              <g stroke="#161F28" strokeWidth="24" strokeLinecap="square">
                <motion.line
                  x1="864"
                  y1="507"
                  x2="864"
                  y2="1348"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="1188"
                  y1="700"
                  x2="1188"
                  y2="1544"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="864"
                  y1="1024"
                  x2="1188"
                  y2="1024"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.22, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="864"
                  y1="700"
                  x2="1188"
                  y2="700"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.22, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="864"
                  y1="1348"
                  x2="1188"
                  y2="1348"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.22, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </g>

              {/* Left wing folds out from central H hinge */}
              <motion.g
                stroke="#161F28"
                strokeWidth="22"
                strokeLinecap="square"
                style={{ originX: '864px', originY: '928px' }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={
                  phase === 'fold-out' ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
                }
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <line x1="490" y1="700" x2="490" y2="1544" />
                <line x1="490" y1="700" x2="864" y2="700" />
                <line x1="490" y1="700" x2="864" y2="507" />
                <line x1="490" y1="1544" x2="864" y2="1348" />
              </motion.g>

              {/* Right wing folds out from central H hinge */}
              <motion.g
                stroke="#161F28"
                strokeWidth="22"
                strokeLinecap="square"
                style={{ originX: '1188px', originY: '1120px' }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={
                  phase === 'fold-out' ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
                }
                transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <line x1="1560" y1="507" x2="1560" y2="1348" />
                <line x1="1188" y1="700" x2="1560" y2="507" />
                <line x1="1188" y1="1348" x2="1560" y2="1348" />
                <line x1="1188" y1="1544" x2="1560" y2="1348" />
              </motion.g>
            </svg>
          )}

          {(phase === 'morph' || phase === 'exit') && (
            <svg viewBox="240 315 1665 1320" className="h-40 w-48" fill="none">
              {/* Persistent Central H Anchor */}
              <g stroke="#DD4223" strokeWidth="24" strokeLinecap="square">
                <line x1="864" y1="700" x2="864" y2="1348" />
                <line x1="1188" y1="700" x2="1188" y2="1348" />
                <line x1="864" y1="1024" x2="1188" y2="1024" />
              </g>
              <g stroke="#161F28" strokeWidth="22" strokeLinecap="square" strokeLinejoin="miter">
                {segs.map(([x1, y1, x2, y2], idx) => (
                  <motion.line
                    key={`${active.key}-${idx}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.22, delay: idx * 0.01, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </g>
            </svg>
          )}
        </div>

        <div className="mt-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#161F28]/60">
          <span className="inline-block h-[1px] w-6 bg-[#DD4223]" />
          <AnimatePresence mode="wait">
            <motion.span
              key={phase === 'bar' ? 'init' : active.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="text-[#161F28] font-medium min-w-[210px] text-center"
            >
              {phase === 'bar'
                ? 'Hapi Homes · Mnemonic'
                : phase === 'h-core'
                  ? 'Central H Anchor'
                  : active.label}
            </motion.span>
          </AnimatePresence>
          <span className="inline-block h-[1px] w-6 bg-[#DD4223]" />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className="mt-10 text-[10px] uppercase tracking-[0.22em] text-[#161F28]/55 hover:text-[#DD4223] transition-colors cursor-pointer"
        >
          Skip Intro · Press Esc
        </button>
      </div>
    </motion.div>
  );
};
