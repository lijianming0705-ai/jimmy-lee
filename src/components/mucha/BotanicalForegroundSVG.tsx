import { useId } from 'react';

export interface BotanicalForegroundSVGProps {
  motif: 'lily' | 'laurel' | 'iris' | 'poppy' | 'zodiac';
  accentColor: string;
  secondaryColor?: string;
  goldColor?: string;
  className?: string;
}

const INK = '#2C1E18';
const VELLUM = '#FAF3E3';

/*
 * All motif coordinates are intentionally constrained to x <= 148 on the left
 * (and mirrored x >= 1292 on the right, i.e. outer ~10.3% margin edges of the
 * 1440x900 viewBox) so blossoms frame the brass arch pilasters without ever
 * crossing over the center proscenium content, diagrams, or CTAs.
 */

function LilyCluster({
  uid,
  accent,
  secondary,
  gold,
}: {
  uid: string;
  accent: string;
  secondary: string;
  gold: string;
}) {
  return (
    <g>
      {/* Vertical sinuous coup-de-fouet stems hugging the outer edge */}
      <path
        d="M -14 918 C 34 786, 18 656, 66 534 C 86 482, 92 426, 86 356"
        fill="none"
        stroke={INK}
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M -14 918 C 34 786, 18 656, 66 534 C 86 482, 92 426, 86 356"
        fill="none"
        stroke={secondary}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 10 920 C 58 846, 98 812, 134 744"
        fill="none"
        stroke={INK}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M 10 920 C 58 846, 98 812, 134 744"
        fill="none"
        stroke={secondary}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Arching Madonna lily leaves strictly within x <= 144 */}
      <path
        d="M 20 860 C -12 752, 4 636, 48 552 C 32 652, 26 756, 38 854 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.9"
      />
      <path
        d="M 26 878 C 68 796, 108 756, 142 742 C 110 796, 72 842, 42 886 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d="M 42 710 C 78 648, 108 586, 120 518 C 102 608, 76 672, 50 726 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.7"
      />
      <path
        d="M 52 598 C 16 534, 10 462, 28 400 C 30 472, 42 532, 62 586 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.6"
      />

      {/* Madonna Lily bloom scaled tightly to edge margin */}
      <g transform="translate(76 626) rotate(-14) scale(0.68)">
        <path
          d="M 0 0 C -26 -38, -68 -52, -96 -28 C -62 -10, -34 10, 0 22 Z"
          fill={`url(#${uid}-petal)`}
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M 0 0 C -14 -52, 10 -96, 44 -94 C 34 -56, 24 -22, 12 18 Z"
          fill={`url(#${uid}-petal)`}
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M 0 0 C 38 -36, 86 -34, 98 0 C 66 12, 34 18, 4 24 Z"
          fill={`url(#${uid}-petal)`}
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M 0 12 C 32 22, 62 52, 54 88 C 28 66, 8 42, -4 18 Z"
          fill={VELLUM}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 0 12 C -32 22, -56 54, -44 86 C -22 62, -6 40, 4 18 Z"
          fill={VELLUM}
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 0 0 C -24 -16, -42 -26, -68 -24 M 0 0 C 12 -26, 24 -52, 34 -74 M 0 0 C 26 -10, 50 -10, 74 -2"
          fill="none"
          stroke={accent}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M 0 10 C -8 -24, -18 -40, -34 -52" fill="none" stroke={gold} strokeWidth="2" />
        <path d="M 2 10 C 6 -28, 12 -48, 8 -68" fill="none" stroke={gold} strokeWidth="2" />
        <path d="M 4 10 C 20 -20, 34 -34, 52 -42" fill="none" stroke={gold} strokeWidth="2" />
        <ellipse cx="-35" cy="-53" rx="6.5" ry="2.8" transform="rotate(-32 -35 -53)" fill={gold} stroke={INK} strokeWidth="1" />
        <ellipse cx="8" cy="-69" rx="6.5" ry="2.8" transform="rotate(8 8 -69)" fill={gold} stroke={INK} strokeWidth="1" />
        <ellipse cx="53" cy="-43" rx="6.5" ry="2.8" transform="rotate(24 53 -43)" fill={gold} stroke={INK} strokeWidth="1" />
      </g>

      {/* Rising lily bud */}
      <g transform="translate(86 356) rotate(12) scale(0.84)">
        <path
          d="M 0 16 C -14 -12, -14 -44, 0 -62 C 14 -44, 14 -12, 0 16 Z"
          fill={`url(#${uid}-petal)`}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path d="M 0 16 L 0 -58" fill="none" stroke={accent} strokeWidth="1" />
      </g>

      {/* Delicate upper corner lily wisp */}
      <path
        d="M -10 116 C 48 92, 92 52, 128 -10"
        fill="none"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M -10 116 C 48 92, 92 52, 128 -10"
        fill="none"
        stroke={gold}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <g transform="translate(54 84) rotate(44) scale(0.44)">
        <path d="M 0 0 C -20 -36, 0 -76, 26 -82 C 30 -44, 18 -14, 0 14 Z" fill={VELLUM} stroke={INK} strokeWidth="2.4" />
        <path d="M 0 0 C 28 -26, 68 -24, 78 4 C 50 16, 24 18, 0 14 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.4" />
        <circle cx="14" cy="-12" r="4.5" fill={gold} stroke={INK} strokeWidth="1.1" />
      </g>
    </g>
  );
}

function LaurelCluster({
  uid,
  accent,
  secondary,
  gold,
}: {
  uid: string;
  accent: string;
  secondary: string;
  gold: string;
}) {
  const leafPairs = [
    { x: 22, y: 846, a: -42, s: 0.72 },
    { x: 34, y: 760, a: -26, s: 0.7 },
    { x: 48, y: 672, a: -16, s: 0.68 },
    { x: 64, y: 584, a: -6, s: 0.64 },
    { x: 78, y: 498, a: 4, s: 0.58 },
    { x: 84, y: 416, a: 10, s: 0.52 },
  ];
  const lowerBranch = [
    { x: 58, y: 868, a: -10, s: 0.64 },
    { x: 104, y: 826, a: 4, s: 0.56 },
  ];

  return (
    <g>
      <path
        d="M -12 918 C 22 764, 48 594, 88 380"
        fill="none"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M -12 918 C 22 764, 48 594, 88 380"
        fill="none"
        stroke={gold}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M 8 912 C 62 872, 102 828, 134 776"
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 8 912 C 62 872, 102 828, 134 776"
        fill="none"
        stroke={secondary}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {leafPairs.map((lp, idx) => (
        <g key={idx} transform={`translate(${lp.x} ${lp.y}) rotate(${lp.a}) scale(${lp.s})`}>
          <path
            d="M 0 0 C -36 -18, -56 -56, -42 -96 C -14 -72, -4 -36, 0 0 Z"
            fill={`url(#${uid}-leaf)`}
            stroke={INK}
            strokeWidth="2.1"
          />
          <path d="M 0 0 C -20 -36, -30 -64, -38 -90" fill="none" stroke={INK} strokeWidth="0.85" />
          <path
            d="M 0 0 C 36 -14, 58 -50, 48 -90 C 18 -68, 6 -34, 0 0 Z"
            fill={`url(#${uid}-leaf)`}
            stroke={INK}
            strokeWidth="2.1"
          />
          <path d="M 0 0 C 20 -32, 32 -60, 42 -84" fill="none" stroke={INK} strokeWidth="0.85" />
          {idx % 2 === 1 && (
            <g transform="translate(0 -18)">
              <circle cx="0" cy="-6" r="8" fill={idx === 3 ? accent : gold} stroke={INK} strokeWidth="1.4" />
              <path d="M -7 -10 Q 0 -18 7 -10" fill={INK} />
            </g>
          )}
        </g>
      ))}

      {lowerBranch.map((lp, idx) => (
        <g key={`lb-${idx}`} transform={`translate(${lp.x} ${lp.y}) rotate(${lp.a}) scale(${lp.s})`}>
          <path
            d="M 0 0 C -18 -26, -12 -64, 14 -86 C 28 -54, 22 -20, 0 0 Z"
            fill={`url(#${uid}-leaf)`}
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M 0 0 C 30 4, 56 -10, 74 -32 C 48 -34, 20 -22, 0 0 Z"
            fill={secondary}
            fillOpacity="0.84"
            stroke={INK}
            strokeWidth="2"
          />
          <circle cx="12" cy="-12" r="5.5" fill={gold} stroke={INK} strokeWidth="1.1" />
        </g>
      ))}

      {/* Upper corner laurel flourish */}
      <path
        d="M -10 118 C 52 94, 96 52, 132 -12"
        fill="none"
        stroke={INK}
        strokeWidth="2.8"
      />
      <g transform="translate(46 92) rotate(52) scale(0.5)">
        <path d="M 0 0 C -28 -20, -40 -54, -22 -84 C 0 -58, 4 -28, 0 0 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 0 0 C 28 -16, 48 -46, 36 -80 C 12 -58, 2 -28, 0 0 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="2.2" />
        <circle cx="2" cy="-18" r="7.5" fill={gold} stroke={INK} strokeWidth="1.3" />
      </g>
      <g transform="translate(96 48) rotate(34) scale(0.42)">
        <path d="M 0 0 C -26 -20, -36 -52, -18 -80 C 0 -56, 4 -26, 0 0 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 0 0 C 26 -16, 44 -46, 32 -76 C 10 -54, 2 -26, 0 0 Z" fill={accent} fillOpacity="0.62" stroke={INK} strokeWidth="2.2" />
      </g>
    </g>
  );
}

function IrisCluster({
  uid,
  accent,
  secondary,
  gold,
}: {
  uid: string;
  accent: string;
  secondary: string;
  gold: string;
}) {
  return (
    <g>
      {/* Sword-like iris blades confined strictly to outer margin */}
      <path d="M 4 920 C 2 764, 18 596, 52 440 C 42 598, 36 764, 40 920 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="1.9" />
      <path d="M 34 920 C 60 790, 86 676, 128 564 C 102 694, 78 806, 58 920 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="1.8" />
      <path d="M 56 920 C 92 844, 120 794, 146 742 C 122 812, 98 864, 78 920 Z" fill={accent} fillOpacity="0.72" stroke={INK} strokeWidth="1.7" />

      {/* Ornate Parisian Iris stem */}
      <path d="M 22 920 C 34 798, 52 698, 78 584 C 86 544, 90 486, 86 432" fill="none" stroke={INK} strokeWidth="4.2" />
      <path d="M 22 920 C 34 798, 52 698, 78 584 C 86 544, 90 486, 86 432" fill="none" stroke={accent} strokeWidth="2.1" />

      {/* Iris bloom scaled neatly inside margin */}
      <g transform="translate(76 588) rotate(-8) scale(0.64)">
        <path d="M 0 -6 C -24 -44, -22 -96, 6 -108 C 28 -86, 26 -40, 8 -8 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 4 -8 C -44 -34, -62 -76, -36 -96 C -10 -80, -4 -42, 4 -8 Z" fill={secondary} fillOpacity="0.9" stroke={INK} strokeWidth="2.1" />
        <path d="M 0 0 C -44 6, -86 38, -76 82 C -46 86, -16 56, 4 14 Z" fill={secondary} stroke={INK} strokeWidth="2.2" />
        <path d="M 4 0 C 46 8, 86 42, 72 86 C 42 84, 16 52, 4 12 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 0 8 C -20 42, -16 86, 6 106 C 26 84, 24 42, 8 10 Z" fill={accent} fillOpacity="0.86" stroke={INK} strokeWidth="2.2" />
        <path d="M -8 10 C -26 22, -44 38, -46 56" fill="none" stroke={gold} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 10 10 C 28 24, 42 40, 44 58" fill="none" stroke={gold} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M 2 14 C 0 34, 2 52, 4 68" fill="none" stroke={gold} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 4 -12 C 4 -44, 6 -72, 6 -96 M -6 14 C -30 34, -52 54, -62 72" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.65" />
      </g>

      {/* Upper curled iris bud */}
      <g transform="translate(86 424) rotate(14) scale(0.8)">
        <path d="M 0 18 C -16 -10, -14 -44, 2 -64 C 18 -40, 16 -8, 0 18 Z" fill={secondary} fillOpacity="0.9" stroke={INK} strokeWidth="2" />
        <path d="M -4 14 C 6 -12, 8 -34, 2 -54" fill="none" stroke={gold} strokeWidth="1.3" />
      </g>

      {/* Upper corner whiplash vine */}
      <path d="M -12 114 C 48 90, 92 50, 128 -10" fill="none" stroke={INK} strokeWidth="2.8" />
      <path d="M -12 114 C 48 90, 92 50, 128 -10" fill="none" stroke={gold} strokeWidth="1.3" />
      <circle cx="58" cy="72" r="5.5" fill={secondary} stroke={INK} strokeWidth="1.3" />
    </g>
  );
}

function PoppyCluster({
  uid,
  accent,
  secondary,
  gold,
}: {
  uid: string;
  accent: string;
  secondary: string;
  gold: string;
}) {
  return (
    <g>
      {/* Bronze whiplash stems hugging outer margin */}
      <path d="M -12 918 C 18 784, 18 656, 68 548 C 86 508, 92 456, 86 392" fill="none" stroke={INK} strokeWidth="4.2" />
      <path d="M -12 918 C 18 784, 18 656, 68 548 C 86 508, 92 456, 86 392" fill="none" stroke={gold} strokeWidth="1.7" />
      <path d="M 20 918 C 68 846, 102 806, 134 748" fill="none" stroke={INK} strokeWidth="3.4" />
      <path d="M 20 918 C 68 846, 102 806, 134 748" fill="none" stroke={secondary} strokeWidth="1.6" />

      {/* Lobed poppy foliage */}
      <path
        d="M 16 824 C -18 772, 2 706, 38 676 C 24 714, 36 740, 56 732 C 38 768, 46 798, 34 826 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d="M 56 870 C 78 812, 108 780, 140 772 C 120 802, 118 820, 130 830 C 102 846, 82 862, 66 882 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="1.7"
      />

      {/* Ruffled Art Nouveau poppy flower */}
      <g transform="translate(74 612) rotate(-12) scale(0.68)">
        <path d="M 0 0 C -58 -12, -88 -58, -46 -84 C -16 -96, 12 -74, 18 -34 Z" fill={accent} stroke={INK} strokeWidth="2.2" />
        <path d="M 0 0 C -18 -56, 22 -96, 62 -76 C 86 -52, 72 -12, 22 8 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 0 0 C 48 -8, 92 26, 68 68 C 38 92, -2 72, -10 24 Z" fill={accent} fillOpacity="0.92" stroke={INK} strokeWidth="2.2" />
        <path d="M 0 0 C -44 10, -82 48, -46 80 C -16 94, 14 70, 12 22 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" />
        <path d="M -6 -6 L -38 -48 M 4 -6 L 34 -46 M 6 6 L 44 36 M -4 8 L -34 46" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.58" />
        <circle cx="0" cy="0" r="18" fill={INK} fillOpacity="0.9" stroke={gold} strokeWidth="1.6" />
        <circle cx="0" cy="0" r="11" fill={secondary} stroke={INK} strokeWidth="1.3" />
        {Array.from({ length: 12 }, (_, idx) => {
          const rad = (idx * 30 * Math.PI) / 180;
          return (
            <line
              key={idx}
              x1={Math.cos(rad) * 12}
              y1={Math.sin(rad) * 12}
              x2={Math.cos(rad) * 23}
              y2={Math.sin(rad) * 23}
              stroke={gold}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Nodding bronze poppy bud */}
      <g transform="translate(86 392) rotate(18) scale(0.76)">
        <ellipse cx="0" cy="-16" rx="18" ry="24" fill={accent} stroke={INK} strokeWidth="2" />
        <path d="M -16 -10 C -10 10, 10 10, 16 -10" fill={secondary} stroke={INK} strokeWidth="1.7" />
        <path d="M 0 -40 L 0 8" fill="none" stroke={gold} strokeWidth="1.2" />
      </g>

      {/* Upper delicate bronze filigree arc */}
      <path d="M -10 108 C 44 96, 88 56, 126 -10" fill="none" stroke={INK} strokeWidth="2.6" />
      <path d="M -10 108 C 44 96, 88 56, 126 -10" fill="none" stroke={gold} strokeWidth="1.2" />
      <circle cx="48" cy="80" r="11" fill={accent} fillOpacity="0.82" stroke={INK} strokeWidth="1.6" />
      <circle cx="48" cy="80" r="4" fill={gold} stroke={INK} strokeWidth="1" />
    </g>
  );
}

function ZodiacCluster({
  uid,
  accent,
  secondary,
  gold,
}: {
  uid: string;
  accent: string;
  secondary: string;
  gold: string;
}) {
  return (
    <g>
      {/* Celestial astrolabe corner arc staying tightly within x <= 144 */}
      <path
        d="M -18 612 A 164 290 0 0 1 134 918"
        fill="none"
        stroke={gold}
        strokeWidth="2.2"
        strokeDasharray="10 6"
      />
      <path
        d="M -18 656 A 136 248 0 0 1 108 918"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
        opacity="0.72"
      />

      {/* Night lily stem */}
      <path d="M 8 920 C 26 766, 48 644, 84 512 C 94 468, 96 420, 88 370" fill="none" stroke={INK} strokeWidth="3.8" />
      <path d="M 8 920 C 26 766, 48 644, 84 512 C 94 468, 96 420, 88 370" fill="none" stroke={secondary} strokeWidth="1.9" />

      {/* Silver-sage sweeping night leaves */}
      <path d="M 28 824 C -8 730, 14 624, 52 554 C 36 646, 34 734, 46 820 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="1.8" />
      <path d="M 42 872 C 78 806, 112 770, 140 756 C 110 802, 82 838, 56 882 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="1.7" />

      {/* Golden crescent moon medallion */}
      <g transform="translate(68 642) scale(0.76)">
        <circle cx="0" cy="0" r="46" fill={accent} fillOpacity="0.16" stroke={INK} strokeWidth="1.8" />
        <circle cx="0" cy="0" r="39" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 4" />
        <path
          d="M 8 -26 A 27 27 0 1 0 8 26 A 20 22 0 1 1 8 -26 Z"
          fill={gold}
          stroke={INK}
          strokeWidth="1.9"
        />
        <path
          d="M 18 -14 L 21 -4 L 31 -1 L 21 2 L 18 12 L 15 2 L 5 -1 L 15 -4 Z"
          fill={VELLUM}
          stroke={INK}
          strokeWidth="1.2"
        />
      </g>

      {/* Pearl & star drop ornament */}
      <line x1="88" y1="370" x2="88" y2="438" stroke={gold} strokeWidth="1.3" />
      <circle cx="88" cy="370" r="7.5" fill={gold} stroke={INK} strokeWidth="1.4" />
      <circle cx="88" cy="442" r="4.5" fill={VELLUM} stroke={INK} strokeWidth="1.2" />

      {/* Hanging upper-corner astrolabe crescent */}
      <path d="M -10 120 A 136 130 0 0 0 124 -10" fill="none" stroke={gold} strokeWidth="2" />
      <path d="M -10 98 A 114 108 0 0 0 102 -10" fill="none" stroke={INK} strokeWidth="1.2" />
      <g transform="translate(52 72) scale(0.8)">
        <line x1="0" y1="-22" x2="0" y2="30" stroke={gold} strokeWidth="1.3" />
        <path
          d="M 0 30 L 4 42 L 16 46 L 4 50 L 0 62 L -4 50 L -16 46 L -4 42 Z"
          fill={gold}
          stroke={INK}
          strokeWidth="1.3"
        />
      </g>
    </g>
  );
}

export function BotanicalForegroundSVG({
  motif,
  accentColor,
  secondaryColor = '#768C63',
  goldColor = '#C89D54',
  className,
}: BotanicalForegroundSVGProps): React.JSX.Element {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const petalTop = motif === 'lily' ? '#FFFBF0' : motif === 'zodiac' ? '#E4ECEA' : accentColor;
  const petalBottom = motif === 'lily' ? '#EFE3CC' : motif === 'iris' ? accentColor : VELLUM;

  const renderCluster = () => {
    switch (motif) {
      case 'lily':
        return <LilyCluster uid={uid} accent={accentColor} secondary={secondaryColor} gold={goldColor} />;
      case 'laurel':
        return <LaurelCluster uid={uid} accent={accentColor} secondary={secondaryColor} gold={goldColor} />;
      case 'iris':
        return <IrisCluster uid={uid} accent={accentColor} secondary={secondaryColor} gold={goldColor} />;
      case 'poppy':
        return <PoppyCluster uid={uid} accent={accentColor} secondary={secondaryColor} gold={goldColor} />;
      case 'zodiac':
        return <ZodiacCluster uid={uid} accent={accentColor} secondary={secondaryColor} gold={goldColor} />;
    }
  };

  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`mucha-botanical-fg${className ? ` ${className}` : ''}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      <defs>
        <style>{`
          @media (max-width: 820px) {
            .mucha-botanical-fg {
              opacity: 0.36;
              transform: scale(0.84);
              transform-origin: center bottom;
            }
          }
        `}</style>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={secondaryColor} stopOpacity="0.96" />
          <stop offset="65%" stopColor={secondaryColor} stopOpacity="0.76" />
          <stop offset="100%" stopColor="#3B4A38" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${uid}-petal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={petalTop} stopOpacity="0.97" />
          <stop offset="55%" stopColor={petalBottom} stopOpacity="0.94" />
          <stop offset="100%" stopColor={goldColor} stopOpacity="0.62" />
        </linearGradient>
      </defs>

      {/* Outer left margin framing botanical cluster */}
      <g opacity="0.9">{renderCluster()}</g>

      {/* Mirrored outer right margin framing botanical cluster */}
      <g transform="translate(1440 0) scale(-1 1)" opacity="0.9">
        {renderCluster()}
      </g>
    </svg>
  );
}
