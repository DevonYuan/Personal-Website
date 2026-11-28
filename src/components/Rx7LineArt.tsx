import React from 'react';
import linePaths from '../data/rx7LineArt.json';

/** Matches the viewBox the paths were traced in (trace.py / build.py). */
const VIEWBOX_WIDTH = 1024;
const VIEWBOX_HEIGHT = 977;
const SPOTLIGHT_RADIUS = 130;
/** The aligned colour frame the paths were traced against (same viewBox). */
const COLOR_SRC = `${import.meta.env.BASE_URL}rx7-agent/More_RX7.jpg`;

// Animation timing (seconds). Paths start STAGGER apart; the hold is long
// enough that the whole drawing finishes before the retract wave begins.
const STAGGER_S = 0.006;
const DRAW_S = 1.4;
const BEAT_S = 0.6;
const ERASE_S = 1.4;

function useCycleTiming(pathCount: number) {
  return React.useMemo(() => {
    const maxDelay = Math.max(0, pathCount - 1) * STAGGER_S;
    const hold = maxDelay + BEAT_S;
    const total = maxDelay + DRAW_S + hold + ERASE_S;
    const pct = (seconds: number) => `${((seconds / total) * 100).toFixed(3)}%`;

    return {
      duration: `${total.toFixed(3)}s`,
      drawPct: pct(DRAW_S),
      holdPct: pct(DRAW_S + hold),
      erasePct: pct(DRAW_S + hold + ERASE_S),
    };
  }, [pathCount]);
}

interface Rx7LineArtProps {
  className?: string;
}

/**
 * Animated white line-art of the RX-7, traced from RX7_Black_Seats.png.
 * Paths draw themselves in (stroke-dashoffset) and a brighter copy is clipped
 * to a circle that follows the pointer. Purely decorative.
 */
export default function Rx7LineArt({ className = '' }: Rx7LineArtProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const spotlightRef = React.useRef<SVGCircleElement>(null);
  const timing = useCycleTiming(linePaths.length);
  const keyframes = `@keyframes rx7-line-cycle{0%{stroke-dashoffset:1}${timing.drawPct}{stroke-dashoffset:0}${timing.holdPct}{stroke-dashoffset:0}${timing.erasePct}{stroke-dashoffset:1}100%{stroke-dashoffset:1}}`;

  React.useEffect(() => {
    const svg = svgRef.current;
    const spotlight = spotlightRef.current;
    if (!svg || !spotlight) return;

    const handlePointerMove = (event: PointerEvent) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;

      // Map viewport coordinates into the SVG's viewBox space (accounts for
      // preserveAspectRatio letterboxing, unlike a plain bounding-rect scale)
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
      spotlight.setAttribute('cx', String(point.x));
      spotlight.setAttribute('cy', String(point.y));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <>
      <style>{keyframes}</style>
      <svg
        ref={svgRef}
        data-testid="rx7-line-art"
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        className={className}
        style={{ '--rx7-cycle': timing.duration } as React.CSSProperties}
        aria-hidden="true"
        focusable="false"
      >
      <defs>
        {/* Single source of paths; both layers reference it via <use> */}
        <g id="rx7-line-art-paths">
          {(linePaths as string[]).map((d, index) => (
            <path
              key={index}
              d={d}
              pathLength={1}
              className="rx7-line-path"
              style={{ animationDelay: `${(index * STAGGER_S).toFixed(3)}s` }}
            />
          ))}
        </g>
        <clipPath id="rx7-line-art-spotlight-clip">
          <circle ref={spotlightRef} cx="-999" cy="-999" r={SPOTLIGHT_RADIUS} />
        </clipPath>
        {/* Soft elliptical fade so the colour photo melts into the background */}
        <radialGradient id="rx7-line-art-color-fade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="58%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="82%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask
          id="rx7-line-art-color-mask"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={VIEWBOX_WIDTH}
          height={VIEWBOX_HEIGHT}
        >
          <rect
            width={VIEWBOX_WIDTH}
            height={VIEWBOX_HEIGHT}
            fill="url(#rx7-line-art-color-fade)"
          />
        </mask>
      </defs>

      {/* Original colour photo, faded out toward every edge */}
      <image
        href={COLOR_SRC}
        x="0"
        y="0"
        width={VIEWBOX_WIDTH}
        height={VIEWBOX_HEIGHT}
        preserveAspectRatio="xMidYMid slice"
        mask="url(#rx7-line-art-color-mask)"
        className="rx7-lines-color"
      />

      <use href="#rx7-line-art-paths" className="rx7-lines-base" />

      <use
        href="#rx7-line-art-paths"
        className="rx7-lines-spotlight"
        clipPath="url(#rx7-line-art-spotlight-clip)"
      />
      </svg>
    </>
  );
}
