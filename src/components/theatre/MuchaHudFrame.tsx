import { type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { MUCHA_CHAMBERS } from '../../data/profile';
import { STATION_COUNT, type TransitionDirection, useSpatialStore } from '../../store/spatialStore';

interface ViewTransitionLike {
  finished?: Promise<void>;
}

type StartViewTransitionFn = (
  callbackOrOptions: (() => void) | { update: () => void; types?: string[] }
) => ViewTransitionLike;

function focusChamberHeading(stationIndex: number) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const heading = document.getElementById(`chamber-heading-${stationIndex}`);
      if (heading instanceof HTMLElement) {
        heading.focus({ preventScroll: true });
      }
    });
  });
}

/**
 * Navigates to a target spatial chamber using the View Transitions API with
 * directional transition types (`forward` / `backward`), falling back gracefully
 * on unsupported browsers or reduced-motion preferences, and routing keyboard
 * focus to the destination chamber heading.
 */
export function navigateWithTransition(targetIndex: number): void {
  const store = useSpatialStore.getState();
  const clamped = Math.max(0, Math.min(STATION_COUNT - 1, targetIndex));
  const current = store.activeStation;
  const direction: TransitionDirection = clamped >= current ? 'forward' : 'backward';

  if (clamped === current && Math.abs(store.targetProgress - clamped / (STATION_COUNT - 1)) < 0.001) {
    focusChamberHeading(clamped);
    return;
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startVT =
    typeof document !== 'undefined'
      ? (document as Document & { startViewTransition?: StartViewTransitionFn }).startViewTransition
      : undefined;

  if (!startVT || prefersReducedMotion) {
    store.goToStation(clamped);
    focusChamberHeading(clamped);
    return;
  }

  try {
    const transition = startVT.call(document, {
      update: () => {
        flushSync(() => {
          useSpatialStore.getState().goToStation(clamped);
        });
      },
      types: [direction],
    });

    if (transition?.finished && typeof transition.finished.then === 'function') {
      transition.finished
        .then(() => {
          focusChamberHeading(clamped);
        })
        .catch(() => {
          focusChamberHeading(clamped);
        });
    } else {
      focusChamberHeading(clamped);
    }
  } catch {
    store.goToStation(clamped);
    focusChamberHeading(clamped);
  }
}

function CornerFiligree({
  position,
  gold,
  ink,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  gold: string;
  ink: string;
}) {
  const transforms: Record<typeof position, string> = {
    tl: 'none',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  const posStyle: CSSProperties = {
    position: 'absolute',
    width: '54px',
    height: '54px',
    pointerEvents: 'none',
    transform: transforms[position],
    ...(position.includes('t') ? { top: '6px' } : { bottom: '6px' }),
    ...(position.includes('l') ? { left: '6px' } : { right: '6px' }),
    opacity: 0.9,
  };

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" style={posStyle}>
      <path d="M 4 56 L 4 14 C 4 8, 8 4, 14 4 L 56 4" fill="none" stroke={gold} strokeWidth="2.1" />
      <path d="M 9 48 L 9 18 C 9 12, 12 9, 18 9 L 48 9" fill="none" stroke={ink} strokeWidth="0.85" strokeOpacity="0.55" />
      <path
        d="M 14 14 C 24 14, 28 24, 20 29 C 15 32, 10 26, 14 20"
        fill="none"
        stroke={gold}
        strokeWidth="1.4"
      />
      <circle cx="15" cy="15" r="3.4" fill={gold} stroke={ink} strokeWidth="0.9" />
      <circle cx="32" cy="9" r="2" fill={gold} />
      <circle cx="9" cy="32" r="2" fill={gold} />
    </svg>
  );
}

export function MuchaHudFrame() {
  const activeStation = useSpatialStore((state) => state.activeStation);
  const targetProgress = useSpatialStore((state) => state.targetProgress);
  const atelierExplodedView = useSpatialStore((state) => state.atelierExplodedView);
  const ambientPaused = useSpatialStore((state) => state.ambientPaused);
  const autoCruise = useSpatialStore((state) => state.autoCruise);
  const toggleAtelierView = useSpatialStore((state) => state.toggleAtelierView);
  const toggleAmbientPaused = useSpatialStore((state) => state.toggleAmbientPaused);
  const toggleAutoCruise = useSpatialStore((state) => state.toggleAutoCruise);

  const activeChamber = MUCHA_CHAMBERS[activeStation] ?? MUCHA_CHAMBERS[0];
  const { gold, goldBright, ink, inkSoft, primary, parchment } = activeChamber.palette;

  const progressPct = Math.max(0, Math.min(100, targetProgress * 100));
  const arcTotalLength = 264;
  const arcDashOffset = arcTotalLength * (1 - progressPct / 100);

  const hudVars: CSSProperties = {
    ['--hud-gold' as string]: gold,
    ['--hud-gold-bright' as string]: goldBright,
    ['--hud-ink' as string]: ink,
    ['--hud-ink-soft' as string]: inkSoft,
    ['--hud-accent' as string]: primary,
    ['--hud-parchment' as string]: parchment,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
        ...hudVars,
      }}
    >
      {/* Perimeter Gilded Hairline Frame */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '10px',
          border: `1.5px solid ${gold}`,
          borderRadius: '4px',
          boxShadow: `inset 0 0 0 3px rgba(250, 243, 227, 0.35), inset 0 0 0 4px rgba(44, 30, 24, 0.2)`,
          pointerEvents: 'none',
          opacity: 0.82,
        }}
      />

      <CornerFiligree position="tl" gold={gold} ink={ink} />
      <CornerFiligree position="tr" gold={gold} ink={ink} />
      <CornerFiligree position="bl" gold={gold} ink={ink} />
      <CornerFiligree position="br" gold={gold} ink={ink} />

      {/* Top Cartouche Medallion — sleek compact height for generous keystone clearance */}
      <header
        className="mucha-hud-cartouche"
        style={{
          position: 'absolute',
          top: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '4px 18px 5px',
          background: 'linear-gradient(180deg, rgba(250, 243, 227, 0.94) 0%, rgba(236, 222, 194, 0.92) 100%)',
          border: `1.5px solid ${gold}`,
          borderRadius: '999px',
          boxShadow: `0 5px 18px rgba(44, 30, 24, 0.14), inset 0 1px 0 rgba(255,255,255,0.65)`,
          backdropFilter: 'blur(6px)',
          maxWidth: 'min(480px, calc(100vw - 420px))',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            border: `1.5px solid ${gold}`,
            background: `radial-gradient(circle, ${goldBright} 0%, ${primary} 100%)`,
            color: '#FAF3E3',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Cinzel Decorative', Georgia, serif",
            fontSize: '0.64rem',
            fontWeight: 700,
            flexShrink: 0,
            textShadow: '0 1px 2px rgba(44,30,24,0.6)',
          }}
        >
          {activeChamber.roman}
        </span>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            lineHeight: 1.08,
            minWidth: 0,
          }}
        >
          <span
            style={{
              fontFamily: "'Cinzel Decorative', Georgia, serif",
              fontSize: '0.58rem',
              letterSpacing: '0.16em',
              wordSpacing: '0.16em',
              color: inkSoft,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            L&apos;ATELIER DE JIMMY LEE
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: ink,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '100%',
            }}
          >
            {activeChamber.roman} · {activeChamber.frenchTitle} · {activeChamber.chineseTitle}
          </span>
        </div>
      </header>

        {/* Top-Right Control Plinth */}
        <div
          role="toolbar"
          aria-label="Theatre viewing controls"
          style={{
            position: 'absolute',
            top: '12px',
            right: '24px',
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
          }}
        >
        {/* Prominent 3D Exploded Layer Toggle */}
        <button
          type="button"
          aria-pressed={atelierExplodedView}
          onClick={toggleAtelierView}
          title="Toggle 3D exploded layer view (Key: L)"
          className="mucha-interactive"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.5px solid ${atelierExplodedView ? ink : gold}`,
            background: atelierExplodedView
              ? `linear-gradient(135deg, ${goldBright} 0%, ${gold} 58%, #A97C36 100%)`
              : 'rgba(250, 243, 227, 0.94)',
            color: atelierExplodedView ? '#1E1510' : ink,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '0.84rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            boxShadow: atelierExplodedView
              ? `0 0 18px rgba(200, 157, 84, 0.55), inset 0 1px 0 rgba(255,255,255,0.6)`
              : `0 4px 12px rgba(44, 30, 24, 0.12)`,
            transition: 'background 0.28s ease, color 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
            backdropFilter: 'blur(6px)',
            whiteSpace: 'nowrap',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2L14 5.2L8 8.4L2 5.2L8 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M2 8.2L8 11.4L14 8.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 11.2L8 14.2L14 11.2" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />
          </svg>
          <span>{atelierExplodedView ? '剧场正视' : '三维层析'}</span>
        </button>

        {/* Auto-Tour Toggle (label switches -> no aria-pressed per WCAG) */}
        <button
          type="button"
          onClick={toggleAutoCruise}
          title="Toggle guided gallery cruise"
          className="mucha-interactive"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '7px 11px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.25px solid ${autoCruise ? primary : gold}`,
            background: autoCruise ? primary : 'rgba(250, 243, 227, 0.9)',
            color: autoCruise ? '#FAF3E3' : ink,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            boxShadow: '0 4px 12px rgba(44, 30, 24, 0.1)',
            transition: 'background 0.25s ease, color 0.25s ease, border-color 0.25s ease',
            backdropFilter: 'blur(6px)',
            whiteSpace: 'nowrap',
          }}
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="4.6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4.8 3.9L8.3 6L4.8 8.1V3.9Z" fill="currentColor" />
          </svg>
          <span>{autoCruise ? 'Stop Tour' : 'Auto-Tour'}</span>
        </button>

        {/* WCAG 2.2.2 Pause / Resume Motion (label switches -> NO aria-pressed) */}
        <button
          type="button"
          onClick={toggleAmbientPaused}
          aria-label={ambientPaused ? 'Resume Motion' : 'Pause Motion'}
          title={ambientPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
          className="mucha-interactive"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 10px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.25px solid ${gold}`,
            background: ambientPaused ? 'rgba(44, 30, 24, 0.92)' : 'rgba(250, 243, 227, 0.94)',
            color: ambientPaused ? goldBright : ink,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            boxShadow: '0 4px 12px rgba(44, 30, 24, 0.1)',
            transition: 'background 0.25s ease, color 0.25s ease',
            backdropFilter: 'blur(6px)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {ambientPaused ? (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M3 2.2L9.6 6L3 9.8V2.2Z" />
            </svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <rect x="2.6" y="2.2" width="2.4" height="7.6" rx="0.6" />
              <rect x="7" y="2.2" width="2.4" height="7.6" rx="0.6" />
            </svg>
          )}
          <span className="mucha-hud-motion-label">
            {ambientPaused ? 'Resume Motion' : 'Pause Motion'}
          </span>
        </button>
      </div>

      {/* Bottom 5-Point Astrolabe Compass Navigation */}
      <nav
        aria-label="Chamber navigation"
        style={{
          position: 'absolute',
          bottom: '22px',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '7px 16px 8px',
            background: 'linear-gradient(180deg, rgba(250, 243, 227, 0.94) 0%, rgba(235, 220, 191, 0.94) 100%)',
            border: `1.5px solid ${gold}`,
            borderRadius: '999px',
            boxShadow: '0 8px 24px rgba(44, 30, 24, 0.16), inset 0 1px 0 rgba(255,255,255,0.65)',
            backdropFilter: 'blur(7px)',
          }}
        >
          {/* Curved brass progress arc linking stations I - V */}
          <svg
            aria-hidden="true"
            viewBox="0 0 280 28"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -46%)',
              width: '250px',
              height: '26px',
              pointerEvents: 'none',
            }}
          >
            <path
              d="M 10 20 Q 140 2, 270 20"
              fill="none"
              stroke={ink}
              strokeOpacity="0.18"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 10 20 Q 140 2, 270 20"
              fill="none"
              stroke={gold}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray={arcTotalLength}
              strokeDashoffset={arcDashOffset}
              style={{ transition: 'stroke-dashoffset 0.16s linear' }}
            />
          </svg>

          {/* Previous Chamber Chevron Medallion */}
          <button
            type="button"
            disabled={activeStation === 0}
            aria-label="Previous chamber"
            onClick={() => navigateWithTransition(activeStation - 1)}
            style={{
              position: 'relative',
              zIndex: 2,
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: `1.25px solid ${gold}`,
              background: 'rgba(250, 243, 227, 0.96)',
              color: activeStation === 0 ? 'rgba(92, 64, 51, 0.35)' : ink,
              cursor: activeStation === 0 ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7.5 2.5L4 6L7.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Five Roman Numeral Astrolabe Medallions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 2 }}>
            {MUCHA_CHAMBERS.map((chamber) => {
              const isCurrent = chamber.index === activeStation;
              return (
                <button
                  key={chamber.code}
                  type="button"
                  aria-label={`${chamber.roman} ${chamber.englishTitle} (${chamber.frenchTitle})`}
                  aria-current={isCurrent ? 'step' : undefined}
                  title={`${chamber.roman} · ${chamber.englishTitle} — ${chamber.frenchTitle}`}
                  onClick={() => navigateWithTransition(chamber.index)}
                  className="mucha-interactive"
                  style={{
                    position: 'relative',
                    width: isCurrent ? '36px' : '30px',
                    height: isCurrent ? '36px' : '30px',
                    borderRadius: '50%',
                    border: `1.5px solid ${isCurrent ? ink : gold}`,
                    background: isCurrent
                      ? `radial-gradient(circle at 35% 30%, ${chamber.palette.goldBright} 0%, ${chamber.palette.gold} 62%, ${chamber.palette.primary} 100%)`
                      : 'rgba(250, 243, 227, 0.96)',
                    color: isCurrent ? '#1E1510' : ink,
                    fontFamily: "'Cinzel Decorative', Georgia, serif",
                    fontSize: isCurrent ? '0.78rem' : '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                    boxShadow: isCurrent
                      ? `0 0 14px ${chamber.palette.glow}, inset 0 1px 0 rgba(255,255,255,0.75)`
                      : '0 2px 6px rgba(44, 30, 24, 0.1)',
                    transition: 'width 0.25s ease, height 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
                  }}
                >
                  {chamber.roman}
                </button>
              );
            })}
          </div>

          {/* Next Chamber Chevron Medallion */}
          <button
            type="button"
            disabled={activeStation === STATION_COUNT - 1}
            aria-label="Next chamber"
            onClick={() => navigateWithTransition(activeStation + 1)}
            style={{
              position: 'relative',
              zIndex: 2,
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: `1.25px solid ${gold}`,
              background: 'rgba(250, 243, 227, 0.96)',
              color: activeStation === STATION_COUNT - 1 ? 'rgba(92, 64, 51, 0.35)' : ink,
              cursor: activeStation === STATION_COUNT - 1 ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Active Station Caption + Percentage Readout */}
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '0.76rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: inkSoft,
            textTransform: 'uppercase',
            textShadow: '0 1px 0 rgba(250,243,227,0.85)',
          }}
        >
          <span>{activeChamber.englishTitle}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>{Math.round(progressPct)}%</span>
        </div>
      </nav>

      {/* Subtle Footer Keyboard Hint — inset clear of bottom-left corner filigree */}
      <div
        aria-hidden="true"
        className="mucha-hud-hint"
        style={{
          position: 'absolute',
          bottom: '22px',
          left: '64px',
          pointerEvents: 'none',
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '0.76rem',
          fontWeight: 600,
          letterSpacing: '0.07em',
          color: inkSoft,
          opacity: 0.84,
          whiteSpace: 'nowrap',
        }}
      >
        Scroll · Keys 1–5 · L: 3D Layers · Esc: Close Folio
      </div>

      {/* Inline responsive adjustments so narrow viewports stay uncluttered */}
      <style>{`
        @media (max-width: 1120px) {
          .mucha-hud-hint {
            display: none !important;
          }
          .mucha-hud-motion-label {
            display: none;
          }
        }
        @media (max-width: 720px) {
          .mucha-hud-cartouche {
            top: 8px !important;
            left: 14px !important;
            transform: none !important;
            max-width: calc(100vw - 200px) !important;
            padding: 5px 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
