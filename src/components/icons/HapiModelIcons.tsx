import React from 'react';
import { motion } from 'framer-motion';

export type ModelSlug =
  | 'kenmare'
  | 'martello'
  | 'florida'
  | 'muckross'
  | 'hampton'
  | 'garvan'
  | 'glenflesk'
  | 'dalkey'
  | 'sofia'
  | 'clifton'
  | 'heuston'
  | 'windsor'
  | 'spencer'
  | 'cleo'
  | 'rathdown';

export type LineSeg = [number, number, number, number];

/**
 * Exact architectural icon line coordinates traced & verified 1:1 against PDF Page 46.
 * All 15 models share the canonical central H anchor:
 * - Inner H columns: x = 864, x = 1188
 * - H crossbar: y = 1024 (spanning 864 -> 1188)
 */
export const MODEL_ICON_SEGMENTS: Record<ModelSlug | 'hapi-mark', LineSeg[]> = {
  'hapi-mark': [
    [490, 700, 490, 1544],
    [864, 507, 864, 1348],
    [1188, 700, 1188, 1544],
    [1560, 507, 1560, 1348],
    [490, 700, 1188, 700],
    [864, 1024, 1188, 1024],
    [864, 1348, 1560, 1348],
    [490, 700, 864, 507],
    [1188, 700, 1560, 507],
    [490, 1544, 864, 1348],
    [1188, 1544, 1560, 1348],
  ],
  kenmare: [
    [864, 340, 1188, 340],
    [864, 340, 864, 1348],
    [1188, 340, 1188, 1348],
    [864, 700, 1188, 700],
    [864, 1024, 1790, 1024],
    [490, 1348, 1560, 1348],
    [490, 692, 1025, 422],
    [1025, 422, 1560, 692],
    [490, 692, 490, 1544],
    [1560, 692, 1560, 1348],
    [1790, 1024, 1790, 1544],
    [490, 1544, 1790, 1544],
    [1560, 1348, 1790, 1544],
  ],
  martello: [
    [1188, 506, 1790, 506],
    [1188, 506, 1188, 1348],
    [1790, 506, 1790, 1544],
    [490, 700, 1668, 700],
    [1668, 700, 1668, 1024],
    [871, 1024, 1668, 1024],
    [490, 700, 490, 1348],
    [871, 700, 871, 1544],
    [1584, 1024, 1584, 1348],
    [490, 1348, 1790, 1348],
    [871, 1544, 1790, 1544],
    [871, 1544, 1188, 1348],
  ],
  florida: [
    [490, 696, 1025, 422],
    [1025, 422, 1560, 696],
    [490, 696, 1560, 696],
    [490, 1024, 1560, 1024],
    [490, 1348, 1560, 1348],
    [490, 1544, 1560, 1544],
    [490, 696, 490, 1544],
    [864, 696, 864, 1348],
    [1188, 696, 1188, 1348],
    [1560, 696, 1560, 1544],
    [640, 1544, 864, 1348],
    [1410, 1544, 1188, 1348],
  ],
  muckross: [
    [864, 570, 1646, 570],
    [265, 700, 1646, 700],
    [864, 1024, 1188, 1024],
    [265, 1348, 1646, 1348],
    [265, 1478, 1646, 1478],
    [265, 700, 265, 1478],
    [490, 700, 490, 1348],
    [864, 570, 864, 1478],
    [1188, 700, 1188, 1348],
    [1560, 700, 1560, 1348],
    [1646, 570, 1646, 1478],
  ],
  hampton: [
    [490, 696, 839, 460],
    [839, 460, 1188, 696],
    [490, 696, 1188, 696],
    [490, 880, 864, 880],
    [864, 1024, 1188, 1024],
    [490, 1348, 1188, 1348],
    [490, 1544, 1188, 1544],
    [490, 696, 490, 1544],
    [864, 696, 864, 1348],
    [1188, 696, 1188, 1544],
  ],
  garvan: [
    [490, 696, 839, 460],
    [839, 460, 1187, 696],
    [1187, 696, 1536, 460],
    [1536, 460, 1884, 696],
    [839, 460, 1536, 460],
    [490, 696, 1187, 696],
    [864, 1024, 1187, 1024],
    [490, 1348, 1187, 1348],
    [490, 1446, 1187, 1446],
    [490, 1544, 1884, 1544],
    [490, 696, 490, 1544],
    [864, 696, 864, 1348],
    [1187, 696, 1187, 1544],
    [1884, 696, 1884, 1544],
    [1416, 786, 1654, 786],
    [1416, 1024, 1654, 1024],
    [1416, 786, 1416, 1024],
    [1536, 786, 1536, 1024],
    [1654, 786, 1654, 1024],
  ],
  glenflesk: [
    [265, 570, 1646, 570],
    [265, 700, 1646, 700],
    [864, 1024, 1188, 1024],
    [265, 1348, 1646, 1348],
    [265, 1412, 864, 1412],
    [265, 1478, 1646, 1478],
    [265, 570, 265, 1478],
    [564, 700, 564, 1348],
    [864, 700, 864, 1478],
    [1188, 700, 1188, 1348],
    [1560, 700, 1560, 1348],
    [1646, 570, 1646, 1478],
  ],
  dalkey: [
    [864, 633, 1780, 633],
    [265, 700, 1774, 700],
    [332, 768, 864, 768],
    [864, 1024, 1188, 1024],
    [265, 1348, 1702, 1348],
    [265, 1415, 1694, 1415],
    [265, 700, 265, 1415],
    [332, 700, 332, 1348],
    [864, 633, 864, 1348],
    [1188, 700, 1188, 1415],
    [1780, 633, 1694, 1415],
  ],
  sofia: [
    [490, 688, 1025, 344],
    [1025, 344, 1560, 688],
    [592, 827, 1025, 561],
    [1025, 561, 1459, 827],
    [810, 696, 1240, 696],
    [592, 1024, 1459, 1024],
    [592, 1102, 864, 1102],
    [1188, 1102, 1459, 1102],
    [490, 1348, 1560, 1348],
    [490, 1544, 1560, 1544],
    [490, 688, 490, 1544],
    [592, 622, 592, 1544],
    [864, 660, 864, 1348],
    [1188, 660, 1188, 1348],
    [1459, 622, 1459, 1544],
    [1560, 688, 1560, 1544],
  ],
  clifton: [
    [490, 688, 1025, 344],
    [1025, 344, 1560, 688],
    [591, 722, 1025, 456],
    [1025, 456, 1458, 722],
    [1025, 344, 1025, 456],
    [591, 696, 1458, 696],
    [591, 1024, 1458, 1024],
    [490, 1348, 1560, 1348],
    [490, 1544, 1560, 1544],
    [490, 688, 490, 1544],
    [591, 622, 591, 1544],
    [864, 696, 864, 1348],
    [1188, 696, 1188, 1348],
    [1458, 622, 1458, 1544],
    [1560, 688, 1560, 1544],
  ],
  heuston: [
    [265, 570, 1646, 570],
    [265, 700, 1646, 700],
    [864, 1024, 1188, 1024],
    [265, 1348, 1188, 1348],
    [265, 1412, 864, 1412],
    [265, 1478, 1646, 1478],
    [265, 570, 265, 1478],
    [564, 700, 564, 1348],
    [864, 700, 864, 1478],
    [1188, 700, 1188, 1478],
    [1646, 570, 1646, 1478],
  ],
  windsor: [
    [490, 688, 1025, 344],
    [1025, 344, 1560, 688],
    [591, 754, 1025, 487],
    [1025, 487, 1458, 754],
    [864, 700, 1188, 700],
    [864, 1024, 1188, 1024],
    [591, 1348, 1458, 1348],
    [490, 1446, 1560, 1446],
    [490, 1544, 1560, 1544],
    [490, 688, 490, 1544],
    [591, 622, 591, 1544],
    [864, 700, 864, 1348],
    [1188, 700, 1188, 1348],
    [1458, 622, 1458, 1544],
    [1560, 688, 1560, 1544],
  ],
  spencer: [
    [445, 580, 1690, 580],
    [454, 700, 1682, 700],
    [864, 1024, 1188, 1024],
    [454, 1348, 1682, 1348],
    [445, 1468, 1690, 1468],
    [445, 580, 378, 635],
    [378, 635, 454, 700],
    [454, 1348, 378, 1412],
    [378, 1412, 445, 1468],
    [1690, 580, 1756, 635],
    [1756, 635, 1682, 700],
    [1682, 1348, 1756, 1412],
    [1756, 1412, 1690, 1468],
    [490, 700, 490, 1348],
    [576, 700, 576, 1348],
    [778, 700, 778, 1348],
    [864, 700, 864, 1348],
    [1188, 700, 1188, 1348],
    [1560, 700, 1560, 1348],
    [1646, 700, 1646, 1348],
  ],
  cleo: [
    [265, 700, 864, 459],
    [864, 459, 864, 1348],
    [864, 594, 1646, 688],
    [864, 700, 1188, 700],
    [864, 1024, 1188, 1024],
    [265, 1348, 1646, 1348],
    [265, 1478, 1716, 1478],
    [265, 1606, 394, 1606],
    [864, 1606, 1716, 1606],
    [265, 700, 265, 1606],
    [394, 1478, 394, 1606],
    [864, 1478, 864, 1606],
    [1188, 700, 1188, 1348],
    [1646, 688, 1646, 1478],
    [1716, 1478, 1716, 1606],
  ],
  rathdown: [
    [1025, 343, 554, 1348],
    [1025, 343, 1494, 1348],
    [864, 686, 864, 1348],
    [1188, 686, 1188, 1348],
    [856, 700, 1194, 700],
    [706, 1024, 1344, 1024],
    [366, 1348, 1682, 1348],
    [366, 1478, 1682, 1478],
    [366, 1348, 366, 1478],
    [1682, 1348, 1682, 1478],
    [814, 1478, 814, 1606],
    [1234, 1478, 1234, 1606],
    [814, 1542, 1234, 1542],
    [814, 1606, 1234, 1606],
  ],
};

interface HomeModelIconProps {
  slug: ModelSlug | 'hapi-mark';
  size?: number;
  className?: string;
  strokeWidth?: number;
  highlightAnchorH?: boolean;
  /**
   * PDF Page 49 ("Home Icon Animation"):
   * When animated is true, the central H draws/anchors first (0ms),
   * and the rest of the architectural structure builds cleanly around it.
   */
  animated?: boolean;
}

export const HomeModelIcon: React.FC<HomeModelIconProps> = ({
  slug,
  size = 64,
  className = '',
  strokeWidth = 22,
  highlightAnchorH = false,
  animated = false,
}) => {
  const segs = MODEL_ICON_SEGMENTS[slug];

  if (animated) {
    return (
      <svg
        viewBox="240 315 1665 1320"
        width={Math.round((size * 1665) / 1320)}
        height={size}
        fill="none"
        className={`block shrink-0 ${className}`}
        role="img"
        aria-label={`${slug} architectural icon`}
      >
        {/* Step 1: Central H anchor always draws first (PDF p.49) */}
        <g
          stroke={highlightAnchorH ? '#DD4223' : 'currentColor'}
          strokeWidth={highlightAnchorH ? strokeWidth + 4 : strokeWidth}
          strokeLinecap="square"
        >
          <motion.line
            x1="864"
            y1="700"
            x2="864"
            y2="1348"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.line
            x1="1188"
            y1="700"
            x2="1188"
            y2="1348"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.34, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.line
            x1="864"
            y1="1024"
            x2="1188"
            y2="1024"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>

        {/* Step 2: Model silhouette builds outward around the H anchor */}
        <g
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          {segs.map(([x1, y1, x2, y2], idx) => (
            <motion.line
              key={`${slug}-${idx}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.38,
                delay: 0.14 + Math.min(idx * 0.025, 0.36),
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="240 315 1665 1320"
      width={Math.round((size * 1665) / 1320)}
      height={size}
      fill="none"
      className={`block shrink-0 ${className}`}
      role="img"
      aria-label={`${slug} architectural icon`}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {segs.map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      {highlightAnchorH && (
        <g
          stroke="#DD4223"
          strokeWidth={strokeWidth + 4}
          strokeLinecap="square"
        >
          <line x1="864" y1="700" x2="864" y2="1348" />
          <line x1="1188" y1="700" x2="1188" y2="1348" />
          <line x1="864" y1="1024" x2="1188" y2="1024" />
        </g>
      )}
    </svg>
  );
};

interface ModelLockupProps {
  slug: ModelSlug;
  name: string;
  iconHeight?: number;
  className?: string;
  highlightAnchorH?: boolean;
  animated?: boolean;
}

/**
 * PDF Page 48 ("How to Use the Homes Icons") proportional lockup:
 * - Name height matches the height of the central H inside the icon (648 / 1320 = 49.1% of iconHeight).
 * - Separation between icon and name matches the width of the central H (324 / 1320 = 24.5% of iconHeight).
 */
export const ModelIconLockup: React.FC<ModelLockupProps> = ({
  slug,
  name,
  iconHeight = 48,
  className = '',
  highlightAnchorH = false,
  animated = false,
}) => {
  const hHeightPx = iconHeight * (648 / 1320);
  const gapPx = Math.max(8, Math.round(iconHeight * (324 / 1320)));
  const fontSizePx = Math.round(hHeightPx / 0.72);

  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={{ gap: `${gapPx}px` }}
    >
      <HomeModelIcon
        slug={slug}
        size={iconHeight}
        highlightAnchorH={highlightAnchorH}
        animated={animated}
      />
      <span
        className="font-medium tracking-[-0.02em] leading-none text-current"
        style={{ fontSize: `${fontSizePx}px`, fontFamily: 'var(--font-display)' }}
      >
        {name}
      </span>
    </div>
  );
};
