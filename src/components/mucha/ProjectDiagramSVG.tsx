import { useId } from 'react';
import type { SculptureType } from '../../data/profile';

export interface ProjectDiagramSVGProps {
  type: SculptureType;
  accentColor: string;
  goldColor?: string;
  className?: string;
}

const INK = '#2C1E18';
const VELLUM = '#FAF3E3';

function iso(x: number, y: number, z: number, ox = 200, oy = 166, scale = 19): [number, number] {
  const px = ox + (x - y) * Math.cos(Math.PI / 6) * scale;
  const py = oy + (x + y) * Math.sin(Math.PI / 6) * scale - z * scale;
  return [px, py];
}

function IsoCube({
  x,
  y,
  z,
  accent,
  gold,
  shade = 0.28,
}: {
  x: number;
  y: number;
  z: number;
  accent: string;
  gold: string;
  shade?: number;
}) {
  const p = (dx: number, dy: number, dz: number) => iso(x + dx, y + dy, z + dz).map((v) => v.toFixed(1)).join(',');
  return (
    <g>
      <polygon
        points={`${p(0, 0, 1)} ${p(1, 0, 1)} ${p(1, 1, 1)} ${p(0, 1, 1)}`}
        fill={VELLUM}
        stroke={INK}
        strokeWidth="1.05"
      />
      <polygon
        points={`${p(0, 1, 1)} ${p(1, 1, 1)} ${p(1, 1, 0)} ${p(0, 1, 0)}`}
        fill={accent}
        fillOpacity={shade + 0.14}
        stroke={INK}
        strokeWidth="1.05"
      />
      <polygon
        points={`${p(1, 0, 1)} ${p(1, 1, 1)} ${p(1, 1, 0)} ${p(1, 0, 0)}`}
        fill={gold}
        fillOpacity={shade + 0.22}
        stroke={INK}
        strokeWidth="1.05"
      />
    </g>
  );
}

function VoxelMatrixPlate({ accent, gold }: { accent: string; gold: string }) {
  const cubes: Array<[number, number, number, number]> = [];
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) {
      cubes.push([x - 1.5, y - 1.5, 0, 0.12]);
      if (x === 0 || y === 0 || (x === 1 && y === 1)) {
        cubes.push([x - 1.5, y - 1.5, 1, 0.24]);
      }
      if ((x === 0 && y === 0) || (x === 1 && y === 1)) {
        cubes.push([x - 1.5, y - 1.5, 2, 0.36]);
      }
    }
  }
  cubes.push([-0.5, -0.5, 3.2, 0.44]);
  cubes.sort((a, b) => a[0] + a[1] + a[2] * 0.15 - (b[0] + b[1] + b[2] * 0.15));

  return (
    <g>
      {/* Architectural dimension arcs & projection lines */}
      <circle cx="200" cy="132" r="96" fill="none" stroke={gold} strokeWidth="0.9" strokeDasharray="4 4" />
      <circle cx="200" cy="132" r="106" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.45" />
      <line x1="200" y1="26" x2="200" y2="236" stroke={INK} strokeWidth="0.6" strokeDasharray="3 4" opacity="0.42" />
      <line x1="76" y1="166" x2="324" y2="166" stroke={INK} strokeWidth="0.6" strokeDasharray="3 4" opacity="0.42" />
      <path d="M 102 184 A 118 46 0 0 0 298 184" fill="none" stroke={gold} strokeWidth="1" />

      {/* Isometric voxel temple lattice */}
      {cubes.map(([cx, cy, cz, shade], i) => (
        <IsoCube key={i} x={cx} y={cy} z={cz} accent={accent} gold={gold} shade={shade} />
      ))}

      {/* Technical callout nodes */}
      <circle cx="200" cy="64" r="3" fill={gold} stroke={INK} strokeWidth="0.9" />
      <line x1="200" y1="64" x2="274" y2="52" stroke={INK} strokeWidth="0.8" />
      <circle cx="274" cy="52" r="2.2" fill={accent} stroke={INK} strokeWidth="0.8" />
    </g>
  );
}

function OrbitalAgentsPlate({ accent, gold }: { accent: string; gold: string }) {
  const nodes = [
    { cx: 112, cy: 118, r: 7, fill: accent },
    { cx: 292, cy: 146, r: 6.5, fill: gold },
    { cx: 164, cy: 192, r: 6, fill: accent },
    { cx: 248, cy: 76, r: 5.5, fill: gold },
    { cx: 138, cy: 78, r: 4.5, fill: VELLUM },
    { cx: 274, cy: 194, r: 5, fill: accent },
  ];

  return (
    <g>
      {/* Brass zodiac degree ring */}
      <circle cx="200" cy="132" r="98" fill="none" stroke={gold} strokeWidth="2" />
      <circle cx="200" cy="132" r="92" fill="none" stroke={INK} strokeWidth="0.9" />
      {Array.from({ length: 36 }, (_, i) => {
        const rad = (i * 10 * Math.PI) / 180;
        const rIn = i % 3 === 0 ? 84 : 88;
        return (
          <line
            key={i}
            x1={200 + Math.cos(rad) * rIn}
            y1={132 + Math.sin(rad) * rIn}
            x2={200 + Math.cos(rad) * 92}
            y2={132 + Math.sin(rad) * 92}
            stroke={INK}
            strokeWidth={i % 3 === 0 ? 1.1 : 0.6}
          />
        );
      })}

      {/* Tilted elliptical armillary orbits */}
      <ellipse cx="200" cy="132" rx="112" ry="42" transform="rotate(-18 200 132)" fill="none" stroke={INK} strokeWidth="1.2" />
      <ellipse cx="200" cy="132" rx="102" ry="38" transform="rotate(28 200 132)" fill="none" stroke={gold} strokeWidth="1.3" />
      <ellipse cx="200" cy="132" rx="84" ry="52" transform="rotate(-52 200 132)" fill="none" stroke={accent} strokeWidth="1.1" strokeDasharray="5 3" />

      {/* Interconnected swarm vectors */}
      {nodes.map((n, idx) => (
        <line
          key={`link-${idx}`}
          x1="200"
          y1="132"
          x2={n.cx}
          y2={n.cy}
          stroke={INK}
          strokeWidth="0.8"
          strokeDasharray="3 3"
          opacity="0.65"
        />
      ))}
      <polyline
        points="112,118 138,78 248,76 292,146 274,194 164,192 112,118"
        fill="none"
        stroke={gold}
        strokeWidth="0.95"
        opacity="0.72"
      />

      {/* Central sun-core node */}
      <circle cx="200" cy="132" r="22" fill={accent} fillOpacity="0.24" stroke={INK} strokeWidth="1.5" />
      <circle cx="200" cy="132" r="14" fill={gold} fillOpacity="0.72" stroke={INK} strokeWidth="1.2" />
      <circle cx="200" cy="132" r="5" fill={VELLUM} stroke={INK} strokeWidth="1" />

      {/* Orbital brass agent satellites */}
      {nodes.map((n, idx) => (
        <g key={`node-${idx}`}>
          <circle cx={n.cx} cy={n.cy} r={n.r + 3} fill="none" stroke={gold} strokeWidth="0.9" />
          <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} stroke={INK} strokeWidth="1.2" />
          <circle cx={n.cx - 1.5} cy={n.cy - 1.5} r={n.r * 0.28} fill={VELLUM} />
        </g>
      ))}
    </g>
  );
}

function CrystalWavePlate({ accent, gold }: { accent: string; gold: string }) {
  const heights = [48, 76, 108, 92, 128, 146, 118, 134, 96, 112, 74, 54];
  const barW = 14;
  const gap = 8;
  const startX = 200 - (heights.length * (barW + gap) - gap) / 2;
  const baseY = 206;

  const wavePoints = heights
    .map((h, i) => `${(startX + i * (barW + gap) + barW / 2).toFixed(1)},${(baseY - h - 10).toFixed(1)}`)
    .join(' ');

  return (
    <g>
      {/* Graduated brass barometer horizontal ticks */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = baseY - i * 28;
        return (
          <g key={i}>
            <line x1="50" y1={y} x2="350" y2={y} stroke={INK} strokeWidth={i === 0 ? 1.4 : 0.6} opacity={i === 0 ? 0.85 : 0.3} strokeDasharray={i === 0 ? undefined : '4 4'} />
            <line x1="46" y1={y} x2="54" y2={y} stroke={gold} strokeWidth="1.2" />
            <line x1="346" y1={y} x2="354" y2={y} stroke={gold} strokeWidth="1.2" />
          </g>
        );
      })}

      {/* Faceted stained-glass harmonic columns */}
      {heights.map((h, i) => {
        const x = startX + i * (barW + gap);
        const topY = baseY - h;
        const isPeak = h >= 128;
        return (
          <g key={i}>
            <rect
              x={x}
              y={topY}
              width={barW}
              height={h}
              fill={isPeak ? gold : accent}
              fillOpacity={isPeak ? 0.56 : 0.36 + (i % 3) * 0.12}
              stroke={INK}
              strokeWidth="1.15"
            />
            {/* Inner vertical facet line */}
            <line x1={x + barW * 0.45} y1={topY} x2={x + barW * 0.45} y2={baseY} stroke={VELLUM} strokeWidth="1" opacity="0.58" />
            {/* Diamond prism cap */}
            <polygon
              points={`${x},${topY} ${x + barW / 2},${topY - 9} ${x + barW},${topY} ${x + barW / 2},${topY + 4}`}
              fill={VELLUM}
              stroke={INK}
              strokeWidth="1"
            />
            {/* Subtle mirrored waterline reflection */}
            <rect
              x={x}
              y={baseY + 2}
              width={barW}
              height={h * 0.14}
              fill={accent}
              fillOpacity="0.16"
            />
          </g>
        );
      })}

      {/* Harmonic envelope curve */}
      <polyline
        points={wavePoints}
        fill="none"
        stroke={gold}
        strokeWidth="1.8"
      />
      {heights.map((h, i) => (
        <circle
          key={`pt-${i}`}
          cx={startX + i * (barW + gap) + barW / 2}
          cy={baseY - h - 10}
          r="2.4"
          fill={VELLUM}
          stroke={INK}
          strokeWidth="0.9"
        />
      ))}
    </g>
  );
}

function ShaderKnotPlate({ accent, gold }: { accent: string; gold: string }) {
  const steps = 120;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = 200 + (Math.sin(t) + 2 * Math.sin(2 * t)) * 27;
    const y = 132 - (Math.cos(t) - 2 * Math.cos(2 * t)) * 27;
    pts.push([x, y]);
  }
  const knotD = pts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ') + ' Z';

  return (
    <g>
      {/* Compass-rose astrolabe ring */}
      <circle cx="200" cy="132" r="102" fill="none" stroke={gold} strokeWidth="2.1" />
      <circle cx="200" cy="132" r="95" fill="none" stroke={INK} strokeWidth="0.9" />
      <circle cx="200" cy="132" r="64" fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="4 4" />
      <circle cx="200" cy="132" r="28" fill="none" stroke={gold} strokeWidth="0.9" />

      {/* Cardinal compass ticks */}
      {Array.from({ length: 24 }, (_, i) => {
        const rad = (i * 15 * Math.PI) / 180;
        const rIn = i % 6 === 0 ? 80 : i % 3 === 0 ? 87 : 91;
        return (
          <line
            key={i}
            x1={200 + Math.cos(rad) * rIn}
            y1={132 + Math.sin(rad) * rIn}
            x2={200 + Math.cos(rad) * 95}
            y2={132 + Math.sin(rad) * 95}
            stroke={INK}
            strokeWidth={i % 6 === 0 ? 1.4 : 0.7}
          />
        );
      })}

      {/* Golden-ratio construction triangles */}
      <polygon
        points="200,50 271,173 129,173"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        strokeDasharray="3 3"
        opacity="0.45"
      />
      <polygon
        points="200,214 271,91 129,91"
        fill="none"
        stroke={gold}
        strokeWidth="0.7"
        opacity="0.52"
      />

      {/* Sacred geometric trefoil torus knot ribbon */}
      <path
        d={knotD}
        fill="none"
        stroke={INK}
        strokeWidth="17"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={knotD}
        fill="none"
        stroke={accent}
        strokeWidth="13.5"
        strokeOpacity="0.88"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={knotD}
        fill="none"
        stroke={gold}
        strokeWidth="6.2"
        strokeOpacity="0.92"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={knotD}
        fill="none"
        stroke={VELLUM}
        strokeWidth="1.6"
        strokeOpacity="0.95"
        strokeLinejoin="round"
      />

      {/* Central rosette stud */}
      <circle cx="200" cy="132" r="10" fill={VELLUM} stroke={INK} strokeWidth="1.2" />
      <circle cx="200" cy="132" r="4.5" fill={gold} stroke={INK} strokeWidth="0.9" />
    </g>
  );
}

const PLATE_LABELS: Record<SculptureType, string> = {
  voxelMatrix: 'PL. I · VOXEL LATTICE',
  orbitalAgents: 'PL. II · ARMILLARY SWARM',
  crystalWave: 'PL. III · HARMONIC PRISM',
  shaderKnot: 'PL. IV · TREFOIL ASTROLABE',
};

export function ProjectDiagramSVG({
  type,
  accentColor,
  goldColor = '#C89D54',
  className,
}: ProjectDiagramSVGProps): React.JSX.Element {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <svg
      viewBox="0 0 400 260"
      width="100%"
      role="img"
      aria-label={`Architectural patent diagram: ${PLATE_LABELS[type]}`}
      className={className}
      style={{ display: 'block', borderRadius: '6px' }}
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor={VELLUM} />
          <stop offset="72%" stopColor="#EFE3CB" />
          <stop offset="100%" stopColor="#E1CFAF" />
        </radialGradient>
        <pattern id={`${uid}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={INK} strokeWidth="0.35" opacity="0.11" />
        </pattern>
      </defs>

      {/* Vintage copperplate parchment sheet */}
      <rect width="400" height="260" fill={`url(#${uid}-bg)`} />
      <rect x="8" y="8" width="384" height="244" fill={`url(#${uid}-grid)`} />

      {/* Dual-weight engraved plate border */}
      <rect x="6" y="6" width="388" height="248" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="12" y="12" width="376" height="236" fill="none" stroke={goldColor} strokeWidth="1.1" />

      {/* Corner registration crosshairs */}
      {[
        [18, 18],
        [382, 18],
        [18, 242],
        [382, 242],
      ].map(([cx, cy], idx) => (
        <g key={idx} opacity="0.72">
          <circle cx={cx} cy={cy} r="3.4" fill={goldColor} stroke={INK} strokeWidth="0.8" />
        </g>
      ))}

      {/* Core engraved patent diagram */}
      {type === 'voxelMatrix' && <VoxelMatrixPlate accent={accentColor} gold={goldColor} />}
      {type === 'orbitalAgents' && <OrbitalAgentsPlate accent={accentColor} gold={goldColor} />}
      {type === 'crystalWave' && <CrystalWavePlate accent={accentColor} gold={goldColor} />}
      {type === 'shaderKnot' && <ShaderKnotPlate accent={accentColor} gold={goldColor} />}

      {/* Subtle engraved plate legend */}
      <text
        x="200"
        y="238"
        textAnchor="middle"
        fill={INK}
        fillOpacity="0.72"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="2.4"
        fontFamily="'Cormorant Garamond', Georgia, serif"
      >
        {PLATE_LABELS[type]}
      </text>
    </svg>
  );
}
