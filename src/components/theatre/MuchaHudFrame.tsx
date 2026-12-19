import { type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { LOCALES, getLocalizedContent } from '../../data/i18n';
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
    pointerEvents: 'none',
    transform: transforms[position],
    ...(position.includes('t') ? { top: '6px' } : { bottom: '6px' }),
    ...(position.includes('l') ? { left: '6px' } : { right: '6px' }),
    opacity: 0.9,
  };

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`mucha-hud-corner mucha-hud-corner--${position}`}
      style={posStyle}
    >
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
  const locale = useSpatialStore((state) => state.locale);
  const setLocale = useSpatialStore((state) => state.setLocale);
  const activeStation = useSpatialStore((state) => state.activeStation);
  const targetProgress = useSpatialStore((state) => state.targetProgress);
  const atelierExplodedView = useSpatialStore((state) => state.atelierExplodedView);
  const ambientPaused = useSpatialStore((state) => state.ambientPaused);
  const autoCruise = useSpatialStore((state) => state.autoCruise);
  const toggleAtelierView = useSpatialStore((state) => state.toggleAtelierView);
  const toggleAmbientPaused = useSpatialStore((state) => state.toggleAmbientPaused);
  const toggleAutoCruise = useSpatialStore((state) => state.toggleAutoCruise);

  const t = getLocalizedContent(locale);
  const activeChamber = MUCHA_CHAMBERS[activeStation] ?? MUCHA_CHAMBERS[0];
  const chamberStrings = t.chambers[activeStation] ?? t.chambers[0];
  const { gold, goldBright, ink, inkSoft, primary, parchment } = activeChamber.palette;

  const progressPct = Math.max(0, Math.min(100, targetProgress * 100));
  const arcTotalLength = 264;
  const arcDashOffset = arcTotalLength * (1 - progressPct / 100);
  const isCjk = locale !== 'en';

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
      className="mucha-hud-root"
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
        className="mucha-hud-border"
        style={{
          position: 'absolute',
          inset: '10px',
          border: `1.5px solid ${gold}`,
          borderRadius: '4px',
          boxShadow: 'inset 0 0 0 3px rgba(250, 243, 227, 0.35), inset 0 0 0 4px rgba(44, 30, 24, 0.2)',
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
          boxShadow: '0 5px 18px rgba(44, 30, 24, 0.14), inset 0 1px 0 rgba(255,255,255,0.65)',
          backdropFilter: 'blur(6px)',
          maxWidth: 'min(450px, calc(100vw - 560px))',
        }}
      >
        <span
          aria-hidden="true"
          className="mucha-hud-cartouche-num"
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
            className="mucha-hud-brand"
            style={{
              fontFamily: "var(--mucha-font-display, 'Cinzel Decorative', Georgia, serif)",
              fontSize: '0.56rem',
              letterSpacing: isCjk ? '0.08em' : '0.16em',
              wordSpacing: isCjk ? '0.06em' : '0.16em',
              color: inkSoft,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            {t.hud.brand}
          </span>
          <span
            className="mucha-hud-title"
            style={{
              fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
              fontSize: '0.86rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: ink,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '100%',
            }}
          >
            <span className="mucha-hud-title-desktop">
              {activeChamber.roman} · {activeChamber.frenchTitle} · {chamberStrings.localizedTitle}
            </span>
            <span className="mucha-hud-title-mobile">{chamberStrings.localizedTitle}</span>
          </span>
        </div>
      </header>

      {/* Top-Right Control Plinth (4-Language Switcher + 3D Layers + Auto-Tour + Motion Toggle) */}
      <div
        role="toolbar"
        aria-label={t.hud.controlsAria}
        className="mucha-hud-toolbar"
        style={{
          position: 'absolute',
          top: '12px',
          right: '22px',
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {/* Art Nouveau 4-Language Switcher */}
        <div
          role="group"
          aria-label={t.hud.langSwitcherAria}
          className="mucha-lang-switcher"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '2px',
            padding: '2px',
            borderRadius: '999px',
            border: `1.25px solid ${gold}`,
            background: 'rgba(250, 243, 227, 0.94)',
            boxShadow: '0 4px 12px rgba(44, 30, 24, 0.1)',
            backdropFilter: 'blur(6px)',
          }}
        >
          {LOCALES.map((opt) => {
            const isSelected = locale === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-pressed={isSelected}
                aria-label={opt.label}
                title={opt.label}
                onClick={() => setLocale(opt.code)}
                className="mucha-lang-btn mucha-interactive"
                style={{
                  border: 'none',
                  borderRadius: '999px',
                  padding: '4px 7px',
                  cursor: 'pointer',
                  fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  background: isSelected
                    ? `linear-gradient(135deg, ${goldBright} 0%, ${gold} 72%, #A97C36 100%)`
                    : 'transparent',
                  color: isSelected ? '#1E1510' : inkSoft,
                  boxShadow: isSelected ? 'inset 0 1px 0 rgba(255,255,255,0.65), 0 1px 3px rgba(44,30,24,0.2)' : 'none',
                  transition: 'background 0.22s ease, color 0.22s ease',
                }}
              >
                <span className="mucha-lang-full">{opt.label}</span>
                <span className="mucha-lang-short">{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Prominent 3D Exploded Layer Toggle */}
        <button
          type="button"
          aria-pressed={atelierExplodedView}
          onClick={toggleAtelierView}
          title={t.hud.layerTitle}
          className="mucha-interactive mucha-hud-layer-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 11px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.5px solid ${atelierExplodedView ? ink : gold}`,
            background: atelierExplodedView
              ? `linear-gradient(135deg, ${goldBright} 0%, ${gold} 58%, #A97C36 100%)`
              : 'rgba(250, 243, 227, 0.94)',
            color: atelierExplodedView ? '#1E1510' : ink,
            fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            boxShadow: atelierExplodedView
              ? '0 0 18px rgba(200, 157, 84, 0.55), inset 0 1px 0 rgba(255,255,255,0.6)'
              : '0 4px 12px rgba(44, 30, 24, 0.12)',
            transition: 'background 0.28s ease, color 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
            backdropFilter: 'blur(6px)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2L14 5.2L8 8.4L2 5.2L8 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M2 8.2L8 11.4L14 8.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 11.2L8 14.2L14 11.2" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />
          </svg>
          <span className="mucha-hud-layer-full">{atelierExplodedView ? t.hud.layerFront : t.hud.layerExplode}</span>
          <span className="mucha-hud-layer-short">3D</span>
        </button>

        {/* Auto-Tour Toggle (label switches -> no aria-pressed per WCAG) */}
        <button
          type="button"
          onClick={toggleAutoCruise}
          title={t.hud.tourTitle}
          className="mucha-interactive mucha-hud-tour-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 10px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.25px solid ${autoCruise ? primary : gold}`,
            background: autoCruise ? primary : 'rgba(250, 243, 227, 0.94)',
            color: autoCruise ? '#FAF3E3' : ink,
            fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
            fontSize: '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.03em',
            boxShadow: '0 4px 12px rgba(44, 30, 24, 0.1)',
            transition: 'background 0.25s ease, color 0.25s ease, border-color 0.25s ease',
            backdropFilter: 'blur(6px)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="4.6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4.8 3.9L8.3 6L4.8 8.1V3.9Z" fill="currentColor" />
          </svg>
          <span className="mucha-hud-tour-label">{autoCruise ? t.hud.stopTour : t.hud.autoTour}</span>
        </button>

        {/* WCAG 2.2.2 Pause / Resume Motion (label switches -> NO aria-pressed) */}
        <button
          type="button"
          onClick={toggleAmbientPaused}
          aria-label={ambientPaused ? t.hud.resumeMotion : t.hud.pauseMotion}
          title={ambientPaused ? t.hud.resumeMotion : t.hud.pauseMotion}
          className="mucha-interactive mucha-hud-motion-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 9px',
            borderRadius: '999px',
            cursor: 'pointer',
            border: `1.25px solid ${gold}`,
            background: ambientPaused ? 'rgba(44, 30, 24, 0.92)' : 'rgba(250, 243, 227, 0.94)',
            color: ambientPaused ? goldBright : ink,
            fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
            fontSize: '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.03em',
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
            {ambientPaused ? t.hud.resumeMotion : t.hud.pauseMotion}
          </span>
        </button>
      </div>

      {/* Bottom 5-Point Astrolabe Compass Navigation */}
      <nav
        aria-label={t.hud.navAria}
        className="mucha-hud-nav"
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
          className="mucha-hud-astrolabe"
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
            className="mucha-hud-arc"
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
            aria-label={t.hud.prevChamber}
            onClick={() => navigateWithTransition(activeStation - 1)}
            className="mucha-hud-step-btn"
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
              flexShrink: 0,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7.5 2.5L4 6L7.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Five Roman Numeral Astrolabe Medallions */}
          <div className="mucha-hud-medallions" style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 2 }}>
            {MUCHA_CHAMBERS.map((chamber) => {
              const isCurrent = chamber.index === activeStation;
              const label = t.chambers[chamber.index]?.navLabel ?? chamber.englishTitle;
              const title = t.chambers[chamber.index]?.localizedTitle ?? chamber.frenchTitle;
              return (
                <button
                  key={chamber.code}
                  type="button"
                  aria-label={`${chamber.roman} ${label} (${title})`}
                  aria-current={isCurrent ? 'step' : undefined}
                  title={`${chamber.roman} · ${label} — ${title}`}
                  onClick={() => navigateWithTransition(chamber.index)}
                  className={`mucha-interactive mucha-hud-dot${isCurrent ? ' is-current' : ''}`}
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
                    flexShrink: 0,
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
            aria-label={t.hud.nextChamber}
            onClick={() => navigateWithTransition(activeStation + 1)}
            className="mucha-hud-step-btn"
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
              flexShrink: 0,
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
          className="mucha-hud-caption"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
            fontSize: '0.76rem',
            fontWeight: 600,
            letterSpacing: isCjk ? '0.06em' : '0.12em',
            color: inkSoft,
            textTransform: 'uppercase',
            textShadow: '0 1px 0 rgba(250,243,227,0.85)',
          }}
        >
          <span>{chamberStrings.navLabel}</span>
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
          fontFamily: "var(--mucha-font-serif, 'Cormorant Garamond', Georgia, serif)",
          fontSize: '0.76rem',
          fontWeight: 600,
          letterSpacing: isCjk ? '0.03em' : '0.07em',
          color: inkSoft,
          opacity: 0.84,
          whiteSpace: 'nowrap',
        }}
      >
        {t.hud.hintDesktop}
      </div>

      {/* Responsive & Safe-Area HUD Styling */}
      <style>{`
        .mucha-hud-corner {
          width: 54px;
          height: 54px;
        }
        .mucha-hud-title-mobile,
        .mucha-lang-short,
        .mucha-hud-layer-short {
          display: none;
        }

        @media (max-width: 1560px) {
          .mucha-lang-full {
            display: none;
          }
          .mucha-lang-short {
            display: inline;
          }
          .mucha-hud-toolbar {
            gap: 5px !important;
          }
          .mucha-hud-layer-btn,
          .mucha-hud-tour-btn,
          .mucha-hud-motion-btn {
            padding: 4px 8px !important;
            font-size: 0.78rem !important;
          }
          .mucha-lang-btn {
            padding: 4px 6px !important;
          }
        }

        @media (max-width: 1400px) {
          .mucha-hud-cartouche {
            top: 12px !important;
            left: 34px !important;
            transform: none !important;
            max-width: min(460px, calc(100vw - 520px)) !important;
          }
        }

        @media (max-width: 1180px) {
          .mucha-hud-hint {
            display: none !important;
          }
          .mucha-hud-motion-label,
          .mucha-hud-tour-label {
            display: none;
          }
          .mucha-hud-cartouche {
            max-width: min(440px, calc(100vw - 360px)) !important;
          }
        }

        @media (max-width: 960px) {
          .mucha-hud-cartouche {
            max-width: min(380px, calc(100vw - 320px)) !important;
          }
        }

        @media (max-width: 820px) {
          .mucha-hud-cartouche {
            top: calc(8px + env(safe-area-inset-top, 0px)) !important;
            left: 10px !important;
            transform: none !important;
            padding: 4px 10px !important;
            gap: 6px !important;
            max-width: calc(100dvw - 238px) !important;
          }
          .mucha-hud-toolbar {
            top: calc(8px + env(safe-area-inset-top, 0px)) !important;
            right: 10px !important;
            gap: 5px !important;
          }
          .mucha-hud-nav {
            bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
            max-width: calc(100dvw - 20px) !important;
          }
          .mucha-hud-title-desktop {
            display: none;
          }
          .mucha-hud-title-mobile {
            display: inline;
          }
          .mucha-hud-layer-full {
            display: none;
          }
          .mucha-hud-layer-short {
            display: inline;
          }
        }

        @media (max-width: 640px) {
          .mucha-hud-border {
            inset: 5px !important;
          }
          .mucha-hud-corner {
            width: 26px !important;
            height: 26px !important;
          }
          .mucha-hud-brand {
            display: none !important;
          }
          .mucha-hud-tour-btn {
            display: none !important;
          }
          .mucha-hud-cartouche {
            max-width: calc(100dvw - 220px) !important;
            height: 36px;
          }
          .mucha-lang-btn {
            padding: 5px 6px !important;
            min-width: 24px;
            min-height: 26px;
            font-size: 0.72rem !important;
          }
          .mucha-hud-layer-btn,
          .mucha-hud-motion-btn {
            height: 32px !important;
            padding: 4px 8px !important;
          }
          .mucha-hud-astrolabe {
            width: calc(100dvw - 18px) !important;
            max-width: 382px !important;
            justify-content: space-between !important;
            gap: 4px !important;
            padding: 5px 8px !important;
          }
          .mucha-hud-medallions {
            gap: 6px !important;
            flex: 1 1 auto;
            justify-content: space-evenly;
          }
          .mucha-hud-arc {
            width: calc(100% - 74px) !important;
          }
          .mucha-hud-step-btn {
            width: 34px !important;
            height: 34px !important;
          }
          .mucha-hud-dot {
            width: 34px !important;
            height: 34px !important;
            font-size: 0.7rem !important;
          }
          .mucha-hud-dot.is-current {
            width: 38px !important;
            height: 38px !important;
            font-size: 0.76rem !important;
          }
          .mucha-hud-caption {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
