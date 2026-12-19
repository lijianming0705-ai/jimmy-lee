import React, { useId } from 'react';

export interface MuchaArchFrameProps {
  roman: string;
  title: string;
  subtitle?: string;
  bannerText?: string;
  accentColor: string;
  secondaryColor?: string;
  goldColor?: string;
  inkColor?: string;
  variant?: 'horseshoe' | 'triptych' | 'polyptych' | 'astrolabe';
  className?: string;
  children?: React.ReactNode;
}

function fmt(n: number): string {
  return n.toFixed(1);
}

const CJK_RE = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;

export function MuchaArchFrame({
  roman,
  title,
  subtitle,
  bannerText,
  accentColor,
  secondaryColor = '#8FB3A1',
  goldColor = '#C89D54',
  inkColor = '#2C1E18',
  variant = 'horseshoe',
  className,
  children,
}: MuchaArchFrameProps): React.JSX.Element {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const ribbonLabel = (bannerText || title).toUpperCase();
  const hasCjk = CJK_RE.test(ribbonLabel);
  const vellum = '#FAF3E3';
  const goldBright = '#EAD08B';

  const beadCount = 29;
  const crownBeads = Array.from({ length: beadCount }, (_, i) => {
    const t = i / (beadCount - 1);
    const angle = Math.PI + t * Math.PI;
    const rx = variant === 'astrolabe' ? 350 : 410;
    const ry = variant === 'horseshoe' ? 114 : 98;
    const x = 600 + Math.cos(angle) * rx;
    const y = 148 + Math.sin(angle) * ry;
    return { key: i, x, y, isMajor: i % 4 === 0 };
  });

  return (
    <div
      className={`mucha-arch-frame mucha-arch-frame--${variant}${className ? ` ${className}` : ''}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: variant === 'polyptych' ? '1180px' : '1120px',
        marginInline: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: '10px 26px 24px',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @media (max-width: 820px) {
          .mucha-arch-frame {
            height: 100%;
            max-height: 100%;
            display: flex;
            flex-direction: column;
            min-height: 0;
            padding: 4px 6px 10px !important;
          }
          .mucha-arch-crown {
            flex-shrink: 0;
            margin-bottom: -10px !important;
          }
          .mucha-arch-body {
            flex: 1 1 auto;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior-y: contain;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-y;
            padding: 16px 12px 22px !important;
          }
          .mucha-arch-bottom-finial,
          .mucha-arch-corner-cabochon,
          .mucha-arch-pilaster {
            display: none !important;
          }
        }
        @media (max-width: 560px) {
          .mucha-arch-crown {
            margin-bottom: -8px !important;
          }
        }
      `}</style>
      {/* Top Crown Arch Header SVG (crisp geometry, never distorted) */}
      <div
        aria-hidden="true"
        className="mucha-arch-crown"
        style={{
          position: 'relative',
          width: '100%',
          lineHeight: 0,
          marginBottom: '-10px',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <svg
          viewBox="0 0 1200 188"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7336" />
              <stop offset="28%" stopColor={goldBright} />
              <stop offset="50%" stopColor={goldColor} />
              <stop offset="72%" stopColor={goldBright} />
              <stop offset="100%" stopColor="#9E7336" />
            </linearGradient>

            <linearGradient id={`${uid}-vellum`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={vellum} stopOpacity="0.96" />
              <stop offset="100%" stopColor="#E9D8B8" stopOpacity="0.9" />
            </linearGradient>

            <radialGradient id={`${uid}-cabochon`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor={goldBright} />
              <stop offset="52%" stopColor={accentColor} />
              <stop offset="100%" stopColor={inkColor} />
            </radialGradient>

            {/* Curved ribbon text path */}
            <path
              id={`${uid}-ribbon-path`}
              d="M 232 147 Q 600 82 968 147"
              fill="none"
            />
          </defs>

          {/* Ornamental side spandrel panels */}
          <path
            d="M 18 180 L 18 104 Q 18 76 46 76 L 190 76 C 248 76, 316 14, 600 14 C 884 14, 952 76, 1010 76 L 1154 76 Q 1182 76 1182 104 L 1182 180 Z"
            fill={`url(#${uid}-vellum)`}
            fillOpacity="0.86"
            stroke={inkColor}
            strokeWidth="2.6"
          />
          <path
            d="M 27 174 L 27 108 Q 27 85 50 85 L 196 85 C 254 85, 326 24, 600 24 C 874 24, 946 85, 1004 85 L 1150 85 Q 1173 85 1173 108 L 1173 174"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3.2"
          />
          <path
            d="M 33 174 L 33 111 Q 33 91 53 91 L 200 91 C 260 91, 332 31, 600 31 C 868 31, 940 91, 1000 91 L 1147 91 Q 1167 91 1167 111 L 1167 174"
            fill="none"
            stroke={inkColor}
            strokeWidth="0.95"
          />

          {/* Variant-specific secondary arch geometry */}
          {variant === 'triptych' && (
            <g>
              <path
                d="M 110 158 C 110 106, 200 106, 200 158"
                fill={secondaryColor}
                fillOpacity="0.16"
                stroke={inkColor}
                strokeWidth="1.6"
              />
              <path
                d="M 1000 158 C 1000 106, 1090 106, 1090 158"
                fill={secondaryColor}
                fillOpacity="0.16"
                stroke={inkColor}
                strokeWidth="1.6"
              />
              <path d="M 155 118 L 155 96 M 1045 118 L 1045 96" stroke={goldColor} strokeWidth="2" />
            </g>
          )}

          {variant === 'polyptych' && (
            <g opacity="0.88">
              {[220, 410, 790, 980].map((cx) => (
                <g key={cx}>
                  <path
                    d={`M ${cx - 64} 160 C ${cx - 64} 112, ${cx + 64} 112, ${cx + 64} 160`}
                    fill={accentColor}
                    fillOpacity="0.1"
                    stroke={goldColor}
                    strokeWidth="1.5"
                  />
                  <circle cx={cx} cy="122" r="5" fill={`url(#${uid}-gold)`} stroke={inkColor} strokeWidth="0.9" />
                </g>
              ))}
            </g>
          )}

          {variant === 'astrolabe' && (
            <g>
              <circle cx="600" cy="152" r="392" fill="none" stroke={goldColor} strokeWidth="1.4" strokeDasharray="6 6" opacity="0.7" />
              <path
                d="M 218 152 A 382 132 0 0 1 982 152"
                fill="none"
                stroke={accentColor}
                strokeWidth="1.8"
                opacity="0.6"
              />
              {[-3, -2, -1, 1, 2, 3].map((step) => {
                const rad = ((step * 18 - 90) * Math.PI) / 180;
                const x1 = 600 + Math.cos(rad) * 336;
                const y1 = 152 + Math.sin(rad) * 90;
                const x2 = 600 + Math.cos(rad) * 366;
                const y2 = 152 + Math.sin(rad) * 108;
                return (
                  <line
                    key={step}
                    x1={fmt(x1)}
                    y1={fmt(y1)}
                    x2={fmt(x2)}
                    y2={fmt(y2)}
                    stroke={inkColor}
                    strokeWidth="1.2"
                  />
                );
              })}
            </g>
          )}

          {/* Byzantine mosaic ring beads along the horseshoe arch crown */}
          <g>
            {crownBeads.map((b) => (
              <circle
                key={b.key}
                cx={fmt(b.x)}
                cy={fmt(b.y)}
                r={b.isMajor ? 6.2 : 4}
                fill={b.isMajor ? accentColor : b.key % 2 === 0 ? goldBright : secondaryColor}
                stroke={inkColor}
                strokeWidth={b.isMajor ? 1.4 : 0.9}
              />
            ))}
          </g>

          {/* Left & Right faceted cabochon corner medallions with whiplash scrolls */}
          {[
            { cx: 74, cy: 122, dir: 1 },
            { cx: 1126, cy: 122, dir: -1 },
          ].map(({ cx, cy, dir }) => (
            <g key={cx}>
              {/* Whiplash scroll */}
              <path
                d={`M ${cx + dir * 24} ${cy} C ${cx + dir * 56} ${cy - 24}, ${cx + dir * 94} ${cy - 18}, ${cx + dir * 116} ${cy + 12}`}
                fill="none"
                stroke={inkColor}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={`M ${cx + dir * 24} ${cy} C ${cx + dir * 56} ${cy - 24}, ${cx + dir * 94} ${cy - 18}, ${cx + dir * 116} ${cy + 12}`}
                fill="none"
                stroke={goldColor}
                strokeWidth="0.95"
                strokeLinecap="round"
              />
              <circle cx={cx} cy={cy} r="22" fill={`url(#${uid}-gold)`} stroke={inkColor} strokeWidth="2" />
              <circle cx={cx} cy={cy} r="15" fill={`url(#${uid}-cabochon)`} stroke={inkColor} strokeWidth="1.2" />
              <ellipse cx={cx - 4} cy={cy - 5} rx="4.5" ry="2.6" transform={`rotate(-25 ${cx - 4} ${cy - 5})`} fill={vellum} opacity="0.65" />
            </g>
          ))}

          {/* Flowing curved Art Nouveau ribbon banner */}
          <path
            d="M 218 122 Q 600 54 982 122 L 964 162 Q 600 98 236 162 Z"
            fill={vellum}
            stroke={inkColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 232 127 Q 600 62 968 127"
            fill="none"
            stroke={goldColor}
            strokeWidth="1.2"
          />
          <path
            d="M 244 156 Q 600 92 956 156"
            fill="none"
            stroke={goldColor}
            strokeWidth="1"
          />
          {/* Ribbon swallowtails */}
          <path
            d="M 218 122 L 194 132 L 210 144 L 198 160 L 236 162 Z"
            fill={accentColor}
            fillOpacity="0.28"
            stroke={inkColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 982 122 L 1006 132 L 990 144 L 1002 160 L 964 162 Z"
            fill={accentColor}
            fillOpacity="0.28"
            stroke={inkColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          <text
            fill={inkColor}
            fontSize={hasCjk ? '16' : '16.5'}
            fontWeight="700"
            letterSpacing={hasCjk ? '2.8' : '4.6'}
            fontFamily="'Cinzel Decorative', 'Cormorant Garamond', 'Noto Serif SC', 'Noto Serif JP', 'Noto Serif KR', Georgia, serif"
            style={{ wordSpacing: hasCjk ? '0.06em' : '0.16em' }}
          >
            <textPath
              href={`#${uid}-ribbon-path`}
              startOffset="50%"
              textAnchor="middle"
            >
              {ribbonLabel}
            </textPath>
          </text>

          {/* Gilded Roman Numeral Keystone Medallion */}
          <g transform="translate(600 44)">
            <circle cx="0" cy="0" r="28" fill={`url(#${uid}-gold)`} stroke={inkColor} strokeWidth="2.5" />
            <circle cx="0" cy="0" r="22.5" fill={vellum} stroke={inkColor} strokeWidth="1" />
            <circle cx="0" cy="0" r="18.5" fill={accentColor} fillOpacity="0.18" stroke={goldColor} strokeWidth="1.2" />
            <text
              x="0"
              y="6.5"
              textAnchor="middle"
              fill={inkColor}
              fontSize="17.5"
              fontWeight="700"
              fontFamily="'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif"
            >
              {roman}
            </text>
          </g>

          {subtitle && (
            <text
              x="600"
              y="154"
              textAnchor="middle"
              fill={inkColor}
              fillOpacity="0.78"
              fontSize="12"
              fontStyle="italic"
              letterSpacing="2.4"
              fontFamily="'Cormorant Garamond', Georgia, serif"
            >
              {subtitle}
            </text>
          )}
        </svg>
      </div>

      {/* Main Architectural Body with Dual-Weight Sepia Frame & Side Whiplash Pilasters */}
      <div
        className="mucha-arch-body"
        data-chamber-scroll="true"
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, rgba(250, 243, 227, 0.90) 0%, rgba(242, 230, 204, 0.86) 100%)',
          borderLeft: `2.5px solid ${inkColor}`,
          borderRight: `2.5px solid ${inkColor}`,
          borderBottom: `2.5px solid ${inkColor}`,
          borderRadius: '0 0 18px 18px',
          boxShadow: `0 22px 54px rgba(44, 30, 24, 0.16), inset 0 0 0 5px ${vellum}, inset 0 0 0 6.5px ${goldColor}, inset 0 0 0 10px ${vellum}, inset 0 0 0 11px rgba(44, 30, 24, 0.35)`,
          padding: '28px clamp(26px, 3.2vw, 48px) 38px',
          boxSizing: 'border-box',
          zIndex: 1,
        }}
      >
        {children}
      </div>

      {/* Frame-anchored outer ornaments (kept outside scrollable .mucha-arch-body) */}
      <svg
        aria-hidden="true"
        className="mucha-arch-pilaster"
        viewBox="0 0 28 420"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: '12px',
          top: '170px',
          width: '28px',
          height: 'calc(100% - 210px)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      >
        <path d="M 14 0 C 4 82, 24 148, 14 210 C 4 272, 24 342, 14 420" fill="none" stroke={inkColor} strokeWidth="2.4" />
        <path d="M 14 0 C 4 82, 24 148, 14 210 C 4 272, 24 342, 14 420" fill="none" stroke={goldColor} strokeWidth="1" />
        <circle cx="14" cy="48" r="6" fill={accentColor} stroke={inkColor} strokeWidth="1.2" />
        <circle cx="14" cy="210" r="7" fill={goldColor} stroke={inkColor} strokeWidth="1.3" />
        <circle cx="14" cy="372" r="6" fill={secondaryColor} stroke={inkColor} strokeWidth="1.2" />
      </svg>

      <svg
        aria-hidden="true"
        className="mucha-arch-pilaster"
        viewBox="0 0 28 420"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          right: '12px',
          top: '170px',
          width: '28px',
          height: 'calc(100% - 210px)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      >
        <path d="M 14 0 C 24 82, 4 148, 14 210 C 24 272, 4 342, 14 420" fill="none" stroke={inkColor} strokeWidth="2.4" />
        <path d="M 14 0 C 24 82, 4 148, 14 210 C 24 272, 4 342, 14 420" fill="none" stroke={goldColor} strokeWidth="1" />
        <circle cx="14" cy="48" r="6" fill={accentColor} stroke={inkColor} strokeWidth="1.2" />
        <circle cx="14" cy="210" r="7" fill={goldColor} stroke={inkColor} strokeWidth="1.3" />
        <circle cx="14" cy="372" r="6" fill={secondaryColor} stroke={inkColor} strokeWidth="1.2" />
      </svg>

      <svg
        aria-hidden="true"
        className="mucha-arch-corner-cabochon"
        viewBox="0 0 36 36"
        width="30"
        height="30"
        style={{ position: 'absolute', left: '14px', bottom: '12px', pointerEvents: 'none', zIndex: 4 }}
      >
        <circle cx="18" cy="18" r="15" fill={goldColor} stroke={inkColor} strokeWidth="2" />
        <circle cx="18" cy="18" r="9.5" fill={accentColor} stroke={inkColor} strokeWidth="1.2" />
        <circle cx="15" cy="15" r="2.8" fill={vellum} opacity="0.72" />
      </svg>
      <svg
        aria-hidden="true"
        className="mucha-arch-corner-cabochon"
        viewBox="0 0 36 36"
        width="30"
        height="30"
        style={{ position: 'absolute', right: '14px', bottom: '12px', pointerEvents: 'none', zIndex: 4 }}
      >
        <circle cx="18" cy="18" r="15" fill={goldColor} stroke={inkColor} strokeWidth="2" />
        <circle cx="18" cy="18" r="9.5" fill={accentColor} stroke={inkColor} strokeWidth="1.2" />
        <circle cx="15" cy="15" r="2.8" fill={vellum} opacity="0.72" />
      </svg>

      <svg
        aria-hidden="true"
        className="mucha-arch-bottom-finial"
        viewBox="0 0 180 28"
        width="160"
        height="26"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '11px',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <path
          d="M 8 14 Q 50 2 90 4 Q 130 2 172 14 Q 130 26 90 24 Q 50 26 8 14 Z"
          fill={vellum}
          stroke={inkColor}
          strokeWidth="2"
        />
        <circle cx="90" cy="14" r="6" fill={goldColor} stroke={inkColor} strokeWidth="1.2" />
        <circle cx="52" cy="14" r="2.8" fill={accentColor} stroke={inkColor} strokeWidth="0.9" />
        <circle cx="128" cy="14" r="2.8" fill={accentColor} stroke={inkColor} strokeWidth="0.9" />
      </svg>
    </div>
  );
}
