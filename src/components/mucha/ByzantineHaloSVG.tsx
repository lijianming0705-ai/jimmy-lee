import { useId } from 'react';

export interface ByzantineHaloSVGProps {
  accentColor: string;
  secondaryColor?: string;
  goldColor?: string;
  glyphs?: string[];
  size?: number | string;
  paused?: boolean;
  pulseCount?: number;
  className?: string;
}

const CX = 300;
const CY = 300;
const DEG = Math.PI / 180;

function polar(r: number, deg: number): [number, number] {
  const rad = (deg - 90) * DEG;
  return [CX + Math.cos(rad) * r, CY + Math.sin(rad) * r];
}

function fmt(n: number): string {
  return n.toFixed(2);
}

function wedgePath(rIn: number, rOut: number, startDeg: number, endDeg: number): string {
  const [x1, y1] = polar(rOut, startDeg);
  const [x2, y2] = polar(rOut, endDeg);
  const [x3, y3] = polar(rIn, endDeg);
  const [x4, y4] = polar(rIn, startDeg);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${fmt(x1)} ${fmt(y1)} A ${rOut} ${rOut} 0 ${large} 1 ${fmt(x2)} ${fmt(y2)} L ${fmt(x3)} ${fmt(y3)} A ${rIn} ${rIn} 0 ${large} 0 ${fmt(x4)} ${fmt(y4)} Z`;
}

function scallopOuterPath(rBase: number, rPeak: number, count: number): string {
  const step = 360 / count;
  let d = '';
  for (let i = 0; i < count; i++) {
    const a0 = i * step;
    const am = a0 + step * 0.5;
    const a1 = (i + 1) * step;
    const [sx, sy] = polar(rBase, a0);
    const [cx, cy] = polar(rPeak, am);
    const [ex, ey] = polar(rBase, a1);
    if (i === 0) d += `M ${fmt(sx)} ${fmt(sy)}`;
    d += ` Q ${fmt(cx)} ${fmt(cy)} ${fmt(ex)} ${fmt(ey)}`;
  }
  return `${d} Z`;
}

function starPath(cx: number, cy: number, rOuter: number, rInner: number, points = 8): string {
  let d = '';
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const rad = ((i * 360) / total - 90) * DEG;
    const x = cx + Math.cos(rad) * r;
    const y = cy + Math.sin(rad) * r;
    d += `${i === 0 ? 'M' : 'L'} ${fmt(x)} ${fmt(y)}`;
  }
  return `${d} Z`;
}

const DEFAULT_CELESTIAL_MARKS = [
  'star',
  'diamond',
  'crescent',
  'star',
  'diamond',
  'sun',
  'star',
  'diamond',
  'crescent',
  'star',
  'diamond',
  'sun',
] as const;

export function ByzantineHaloSVG({
  accentColor,
  secondaryColor = '#8FB3A1',
  goldColor = '#C89D54',
  glyphs,
  size = 560,
  paused = false,
  pulseCount = 0,
  className,
}: ByzantineHaloSVGProps): React.JSX.Element {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const ink = '#2C1E18';
  const vellum = '#FAF3E3';
  const goldLight = '#EAD08B';

  const outerScallop = scallopOuterPath(276, 294, 36);
  const innerLotus = scallopOuterPath(112, 134, 24);

  const sunburstWedges = Array.from({ length: 36 }, (_, i) => {
    const a0 = i * 10;
    const a1 = a0 + 10;
    return {
      key: i,
      d: wedgePath(122, 178, a0 + 0.35, a1 - 0.35),
      fill:
        i % 3 === 0
          ? goldColor
          : i % 3 === 1
            ? accentColor
            : vellum,
      opacity: i % 3 === 0 ? 0.62 : i % 3 === 1 ? 0.42 : 0.78,
    };
  });

  const tesseraeOuter = Array.from({ length: 48 }, (_, i) => {
    const a0 = i * 7.5 + 0.45;
    const a1 = (i + 1) * 7.5 - 0.45;
    const fill =
      i % 4 === 0
        ? accentColor
        : i % 4 === 1
          ? goldColor
          : i % 4 === 2
            ? secondaryColor
            : vellum;
    return {
      key: `o-${i}`,
      d: wedgePath(246, 266, a0, a1),
      fill,
      opacity: i % 4 === 3 ? 0.84 : 0.78,
    };
  });

  const tesseraeInner = Array.from({ length: 36 }, (_, i) => {
    const a0 = i * 10 + 0.55;
    const a1 = (i + 1) * 10 - 0.55;
    const fill =
      i % 3 === 0 ? secondaryColor : i % 3 === 1 ? vellum : goldColor;
    return {
      key: `i-${i}`,
      d: wedgePath(179, 190, a0, a1),
      fill,
      opacity: i % 3 === 1 ? 0.8 : 0.74,
    };
  });

  const perimeterBeads = Array.from({ length: 36 }, (_, i) => {
    const [bx, by] = polar(275, i * 10 + 5);
    return { key: i, x: bx, y: by };
  });

  const medallions = Array.from({ length: 12 }, (_, i) => {
    const angle = i * 30;
    const [mx, my] = polar(218, angle);
    const glyph = glyphs?.[i];
    const mark = DEFAULT_CELESTIAL_MARKS[i % DEFAULT_CELESTIAL_MARKS.length];
    return { key: i, angle, mx, my, glyph, mark };
  });

  const compassRays = Array.from({ length: 16 }, (_, i) => {
    const angle = i * 22.5;
    const [x1, y1] = polar(i % 2 === 0 ? 46 : 62, angle);
    const [x2, y2] = polar(108, angle);
    return { key: i, x1, y1, x2, y2, major: i % 2 === 0 };
  });

  return (
    <svg
      viewBox="0 0 600 600"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{ display: 'block', overflow: 'visible', pointerEvents: 'none' }}
    >
      <defs>
        <radialGradient id={`${uid}-disc`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={vellum} stopOpacity="0.92" />
          <stop offset="44%" stopColor={goldLight} stopOpacity="0.52" />
          <stop offset="72%" stopColor={goldColor} stopOpacity="0.36" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.16" />
        </radialGradient>

        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={goldLight} />
          <stop offset="45%" stopColor={goldColor} />
          <stop offset="100%" stopColor="#8A5F24" />
        </linearGradient>

        <radialGradient id={`${uid}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={vellum} stopOpacity="0.98" />
          <stop offset="62%" stopColor={goldLight} stopOpacity="0.62" />
          <stop offset="100%" stopColor={goldColor} stopOpacity="0.76" />
        </radialGradient>

        <style>{`
          @keyframes ${uid}-rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes ${uid}-counter {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
          }
          @keyframes ${uid}-pulse-ring {
            0% { transform: scale(0.36); opacity: 0.92; stroke-width: 5px; }
            60% { opacity: 0.55; stroke-width: 2.6px; }
            100% { transform: scale(1.22); opacity: 0; stroke-width: 0.8px; }
          }
          .${uid}-spin {
            transform-origin: 300px 300px;
            animation: ${uid}-rotate 120s linear infinite;
          }
          .${uid}-counter {
            transform-origin: 300px 300px;
            animation: ${uid}-counter 160s linear infinite;
          }
          .${uid}-paused {
            animation-play-state: paused !important;
          }
          .${uid}-pulse {
            transform-origin: 300px 300px;
            animation: ${uid}-pulse-ring 1.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          @media (prefers-reduced-motion: reduce) {
            .${uid}-spin,
            .${uid}-counter {
              animation: none !important;
            }
            .${uid}-pulse {
              animation: none !important;
              opacity: 0;
            }
          }
        `}</style>
      </defs>

      {/* Soft ambient gouache aura disc */}
      <circle cx={CX} cy={CY} r={296} fill={`url(#${uid}-disc)`} />

      {/* Rotating outer Byzantine Zodiac mosaic wheel */}
      <g className={`${uid}-spin${paused ? ` ${uid}-paused` : ''}`}>
        {/* Outer scalloped gilt bezel */}
        <path
          d={outerScallop}
          fill={goldColor}
          fillOpacity="0.28"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle
          cx={CX}
          cy={CY}
          r={272}
          fill="none"
          stroke={`url(#${uid}-gold)`}
          strokeWidth="4.4"
        />
        <circle cx={CX} cy={CY} r={268} fill="none" stroke={ink} strokeWidth="1.2" />
        <circle cx={CX} cy={CY} r={244} fill="none" stroke={ink} strokeWidth="1.5" />

        {/* Outer mosaic tesserae arc */}
        <g>
          {tesseraeOuter.map((tile) => (
            <path
              key={tile.key}
              d={tile.d}
              fill={tile.fill}
              fillOpacity={tile.opacity}
              stroke={ink}
              strokeWidth="0.95"
            />
          ))}
        </g>

        {/* Perimeter gilt pearl beads */}
        <g>
          {perimeterBeads.map((b) => (
            <circle
              key={b.key}
              cx={b.x}
              cy={b.y}
              r={2.8}
              fill={goldLight}
              stroke={ink}
              strokeWidth="0.7"
            />
          ))}
        </g>

        {/* Zodiac band background ring */}
        <circle
          cx={CX}
          cy={CY}
          r={218}
          fill="none"
          stroke={vellum}
          strokeOpacity="0.58"
          strokeWidth="48"
        />
        <circle cx={CX} cy={CY} r={192} fill="none" stroke={ink} strokeWidth="1.4" />
        <circle
          cx={CX}
          cy={CY}
          r={241}
          fill="none"
          stroke={goldColor}
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* 12 Byzantine perimeter medallion cells */}
        {medallions.map((m) => (
          <g key={m.key}>
            <circle
              cx={m.mx}
              cy={m.my}
              r={21}
              fill={vellum}
              fillOpacity="0.9"
              stroke={ink}
              strokeWidth="1.6"
            />
            <circle
              cx={m.mx}
              cy={m.my}
              r={17.5}
              fill={m.key % 2 === 0 ? accentColor : secondaryColor}
              fillOpacity="0.34"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="1.8"
            />
            {m.glyph ? (
              <text
                x={m.mx}
                y={m.my + 5}
                textAnchor="middle"
                fill={ink}
                fontSize="13.5"
                fontWeight="700"
                fontFamily="'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif"
                transform={`rotate(${m.angle} ${fmt(m.mx)} ${fmt(m.my)})`}
              >
                {m.glyph}
              </text>
            ) : m.mark === 'star' ? (
              <path
                d={starPath(m.mx, m.my, 10.5, 4, 8)}
                fill={`url(#${uid}-gold)`}
                stroke={ink}
                strokeWidth="0.7"
              />
            ) : m.mark === 'diamond' ? (
              <g transform={`rotate(${m.angle} ${fmt(m.mx)} ${fmt(m.my)})`}>
                <path
                  d={`M ${fmt(m.mx)} ${fmt(m.my - 10)} L ${fmt(m.mx + 7)} ${fmt(m.my)} L ${fmt(m.mx)} ${fmt(m.my + 10)} L ${fmt(m.mx - 7)} ${fmt(m.my)} Z`}
                  fill={m.key % 4 === 1 ? accentColor : secondaryColor}
                  fillOpacity="0.58"
                  stroke={ink}
                  strokeWidth="0.8"
                />
                <circle cx={m.mx} cy={m.my} r={2.2} fill={goldLight} />
              </g>
            ) : m.mark === 'crescent' ? (
              <path
                d={`M ${fmt(m.mx + 2)} ${fmt(m.my - 9)} A 9 9 0 1 0 ${fmt(m.mx + 2)} ${fmt(m.my + 9)} A 6.5 7.5 0 1 1 ${fmt(m.mx + 2)} ${fmt(m.my - 9)} Z`}
                fill={`url(#${uid}-gold)`}
                stroke={ink}
                strokeWidth="0.75"
              />
            ) : (
              <g>
                <circle
                  cx={m.mx}
                  cy={m.my}
                  r={5.5}
                  fill={goldLight}
                  stroke={ink}
                  strokeWidth="0.8"
                />
                {Array.from({ length: 8 }, (_, rIdx) => {
                  const rad = rIdx * 45 * DEG;
                  return (
                    <line
                      key={rIdx}
                      x1={m.mx + Math.cos(rad) * 6.5}
                      y1={m.my + Math.sin(rad) * 6.5}
                      x2={m.mx + Math.cos(rad) * 10.5}
                      y2={m.my + Math.sin(rad) * 10.5}
                      stroke={goldColor}
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            )}
          </g>
        ))}

        {/* Decorative diamond dividers between the 12 medallions */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = i * 30 + 15;
          const [dx, dy] = polar(218, angle);
          return (
            <circle
              key={`sep-${i}`}
              cx={dx}
              cy={dy}
              r={3.2}
              fill={`url(#${uid}-gold)`}
              stroke={ink}
              strokeWidth="0.8"
            />
          );
        })}

        {/* Inner tesserae ring */}
        <g>
          {tesseraeInner.map((tile) => (
            <path
              key={tile.key}
              d={tile.d}
              fill={tile.fill}
              fillOpacity={tile.opacity}
              stroke={ink}
              strokeWidth="0.9"
            />
          ))}
        </g>

        {/* 36 Radiating Byzantine sunburst wedges */}
        <g>
          {sunburstWedges.map((w) => (
            <path
              key={w.key}
              d={w.d}
              fill={w.fill}
              fillOpacity={w.opacity}
              stroke={ink}
              strokeWidth="0.9"
            />
          ))}
        </g>
      </g>

      {/* Counter-rotating inner compass rose filigree */}
      <g className={`${uid}-counter${paused ? ` ${uid}-paused` : ''}`}>
        <circle cx={CX} cy={CY} r={122} fill="none" stroke={ink} strokeWidth="1.6" />
        <path
          d={innerLotus}
          fill={`url(#${uid}-core)`}
          fillOpacity="0.45"
          stroke={ink}
          strokeWidth="1.1"
        />
        <circle
          cx={CX}
          cy={CY}
          r={104}
          fill="none"
          stroke={goldColor}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <circle cx={CX} cy={CY} r={88} fill="none" stroke={ink} strokeWidth="0.9" />
        <circle cx={CX} cy={CY} r={58} fill="none" stroke={goldColor} strokeWidth="1.1" />

        {compassRays.map((ray) => (
          <line
            key={ray.key}
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            stroke={ray.major ? ink : goldColor}
            strokeWidth={ray.major ? 1.15 : 0.75}
            strokeOpacity={ray.major ? 0.65 : 0.72}
          />
        ))}

        {/* 8-pointed compass rose star */}
        <path
          d={starPath(CX, CY, 86, 22, 8)}
          fill={`url(#${uid}-gold)`}
          fillOpacity="0.54"
          stroke={ink}
          strokeWidth="1.2"
        />
        <path
          d={starPath(CX, CY, 54, 14, 4)}
          fill={vellum}
          fillOpacity="0.8"
          stroke={ink}
          strokeWidth="1"
        />
        <circle
          cx={CX}
          cy={CY}
          r={18}
          fill={`url(#${uid}-gold)`}
          fillOpacity="0.58"
          stroke={ink}
          strokeWidth="1.4"
        />
        <circle cx={CX} cy={CY} r={7} fill={vellum} stroke={ink} strokeWidth="1" />
      </g>

      {/* Golden radial wave ring triggered whenever pulseCount increments */}
      {pulseCount > 0 && (
        <g key={pulseCount}>
          <circle
            cx={CX}
            cy={CY}
            r={238}
            fill="none"
            stroke={goldLight}
            className={`${uid}-pulse`}
          />
          <circle
            cx={CX}
            cy={CY}
            r={205}
            fill="none"
            stroke={accentColor}
            className={`${uid}-pulse`}
            style={{ animationDelay: '0.18s' }}
          />
        </g>
      )}
    </svg>
  );
}
