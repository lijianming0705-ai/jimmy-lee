import type { CSSProperties, JSX } from 'react';
import { flushSync } from 'react-dom';
import { MUCHA_CHAMBERS, type MuchaChamberMeta } from '../../data/profile';
import { getLocalizedContent } from '../../data/i18n';
import { useSpatialStore } from '../../store/spatialStore';
import { MuchaArchFrame } from '../mucha/MuchaArchFrame';
import { ByzantineHaloSVG } from '../mucha/ByzantineHaloSVG';
import { BotanicalForegroundSVG } from '../mucha/BotanicalForegroundSVG';

export interface ChamberViewProps {
  isActive: boolean;
  distanceFactor: number;
  exploded: boolean;
}

export interface MuchaLithographPictureProps {
  chamber: MuchaChamberMeta;
  alt: string;
  sizes: string;
  priority: 'high' | 'low';
  style?: CSSProperties;
}

export function MuchaLithographPicture({
  chamber,
  alt,
  sizes,
  priority,
  style,
}: MuchaLithographPictureProps): JSX.Element {
  return (
    <picture style={{ display: 'block', width: '100%', height: '100%' }}>
      <source
        type="image/webp"
        srcSet={`${chamber.artWebpSmallPath} 432w, ${chamber.artWebpPath} 864w`}
        sizes={sizes}
      />
      <img
        src={chamber.artPath}
        alt={alt}
        width={864}
        height={1152}
        loading={priority === 'high' ? 'eager' : 'lazy'}
        fetchPriority={priority}
        decoding={priority === 'high' ? 'sync' : 'async'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          ...style,
        }}
      />
    </picture>
  );
}

const CHAMBER_RESPONSIVE_CSS = `
@media (max-width: 860px) {
  .mucha-projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}

@media (max-width: 820px) {
  .mucha-chamber-p4 {
    padding: 2px 4px 14px !important;
    align-items: stretch !important;
  }
  .mucha-chamber-p4-inner {
    width: 100% !important;
    height: 100% !important;
    max-height: 100% !important;
    align-items: stretch !important;
  }
  .mucha-chamber-p5 {
    padding-bottom: 0 !important;
  }
  .mucha-chamber-sill-pill {
    font-size: 0.52rem !important;
    padding: 2px 10px !important;
    margin-bottom: 0 !important;
    position: relative;
    bottom: -4px;
    letter-spacing: 0.08em !important;
  }
  .mucha-origin-grid {
    grid-template-columns: 1fr !important;
    gap: 12px !important;
    text-align: center !important;
  }
  .mucha-origin-portrait {
    width: clamp(128px, 34vw, 172px) !important;
    max-height: 25dvh !important;
  }
  .mucha-origin-card {
    max-width: 100% !important;
    width: 100% !important;
    box-sizing: border-box !important;
    text-align: center !important;
    padding: 14px 14px !important;
  }
  .mucha-origin-status {
    justify-content: center !important;
  }
  .mucha-origin-ctas {
    justify-content: center !important;
  }
  .mucha-origin-ctas .mucha-seal-btn {
    min-height: 44px;
  }
  .mucha-about-top {
    grid-template-columns: 76px minmax(0, 1fr) !important;
    grid-template-areas:
      "cameo bio"
      "pillars pillars" !important;
    gap: 8px !important;
  }
  .mucha-about-cameo {
    grid-area: cameo;
    width: 72px !important;
    justify-self: center;
    align-self: start;
    aspect-ratio: 3 / 4;
  }
  .mucha-about-bio {
    grid-area: bio;
  }
  .mucha-about-pillars {
    grid-area: pillars;
  }
  .mucha-about-timeline {
    grid-template-columns: 1fr !important;
    gap: 10px !important;
  }
  .mucha-skills-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }
  .mucha-skills-tab {
    min-height: 48px !important;
    padding: 10px 8px !important;
    border-radius: 18px !important;
    flex-direction: row !important;
    justify-content: flex-start !important;
    text-align: left !important;
    gap: 8px !important;
  }
  .mucha-skills-tab-meta {
    align-items: flex-start !important;
  }
  .mucha-skills-tab-french {
    display: none !important;
  }
  .mucha-skills-panel {
    grid-template-columns: 1fr !important;
    gap: 10px !important;
  }
  .mucha-skills-panel-body {
    display: contents !important;
  }
  .mucha-skills-panel-top {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
  }
  .mucha-skills-cameo {
    width: 56px !important;
    height: 74px !important;
    flex-shrink: 0 !important;
  }
  .mucha-skills-bars {
    grid-template-columns: 1fr !important;
    gap: 8px !important;
  }
  .mucha-project-diagram {
    max-height: 118px !important;
  }
  .mucha-project-cta {
    min-height: 44px;
  }
  .mucha-contact-grid {
    grid-template-columns: 1fr !important;
    gap: 12px !important;
  }
  .mucha-contact-portrait {
    width: clamp(118px, 32vw, 160px) !important;
    max-height: 22dvh !important;
  }
  .mucha-contact-email-btn {
    min-height: 44px;
    max-width: 100% !important;
    overflow-wrap: anywhere;
    white-space: normal !important;
  }
  .mucha-contact-actions .mucha-seal-btn {
    min-height: 44px;
  }
}

@media (max-width: 540px) {
  .mucha-projects-grid {
    grid-template-columns: 1fr !important;
  }
}

@media (max-height: 720px) and (max-width: 520px) {
  .mucha-origin-grid {
    gap: 8px !important;
    padding: 2px 2px 4px !important;
  }
  .mucha-origin-portrait {
    width: 112px !important;
    max-height: 19dvh !important;
    padding: 4px !important;
    margin-bottom: 4px !important;
  }
  .mucha-origin-card {
    padding: 10px 14px !important;
    gap: 5px !important;
  }
  .mucha-origin-ctas {
    gap: 8px !important;
    margin-top: 2px !important;
  }
  .mucha-origin-ctas .mucha-seal-btn {
    padding: 8px 14px !important;
    font-size: 0.68rem !important;
    min-height: 40px !important;
  }
}
`;

function getChamberVars(index: number): CSSProperties {
  const { palette } = MUCHA_CHAMBERS[index];
  return {
    ['--mucha-parchment' as string]: palette.parchment,
    ['--mucha-parchment-deep' as string]: palette.parchmentDeep,
    ['--mucha-ink' as string]: palette.ink,
    ['--mucha-ink-soft' as string]: palette.inkSoft,
    ['--mucha-gold' as string]: palette.gold,
    ['--mucha-gold-bright' as string]: palette.goldBright,
    ['--mucha-primary' as string]: palette.primary,
    ['--mucha-secondary' as string]: palette.secondary,
    ['--mucha-tertiary' as string]: palette.tertiary,
    ['--mucha-glow' as string]: palette.glow,
  };
}

function navigateToStation(index: number): void {
  const { goToStation, activeStation } = useSpatialStore.getState();
  const direction = index >= activeStation ? 'forward' : 'backward';
  const focusHeading = () => {
    requestAnimationFrame(() => {
      document.getElementById(`chamber-heading-${index}`)?.focus({ preventScroll: true });
    });
  };

  if (typeof document !== 'undefined' && 'startViewTransition' in document) {
    try {
      const transition = (
        document as Document & {
          startViewTransition: (
            opts:
              | (() => void)
              | {
                  update: () => void;
                  types?: string[];
                }
          ) => { finished: Promise<void> };
        }
      ).startViewTransition({
        update: () => {
          flushSync(() => {
            goToStation(index);
          });
        },
        types: [direction],
      });
      transition.finished.then(focusHeading).catch(() => {});
      return;
    } catch {
      // Fallback for engines supporting only callback signature
    }
  }

  goToStation(index);
  focusHeading();
}

export function OriginChamber({
  isActive,
  distanceFactor,
  exploded,
}: ChamberViewProps): JSX.Element {
  const chamber = MUCHA_CHAMBERS[0];
  const { palette } = chamber;
  const locale = useSpatialStore((s) => s.locale);
  const ambientPaused = useSpatialStore((s) => s.ambientPaused);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const t = getLocalizedContent(locale);
  const ch = t.chambers[0];
  const isCjk = locale !== 'en';
  const displayWordSpacing = isCjk ? '0.06em' : '0.18em';
  const depthAttenuation = Math.max(0.35, 1 - distanceFactor * 0.25);
  const showBackdropArt = isActive || distanceFactor <= 1.2 || exploded;

  return (
    <section
      className={`mucha-chamber-stage${exploded ? ' is-exploded' : ''}`}
      aria-labelledby="chamber-heading-0"
      data-chamber-index="0"
      data-distance={distanceFactor.toFixed(2)}
      style={{
        ...getChamberVars(0),
        position: 'relative',
        width: '100%',
        height: '100%',
        opacity: exploded ? 1 : depthAttenuation,
      }}
    >
      <style>{CHAMBER_RESPONSIVE_CSS}</style>

      {/* Plane 1: Background Sunburst Vellum */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label={t.planes.sunburst}
        style={{
          ['--plane-z' as string]: '-320px',
          ['--plane-parallax' as string]: '-0.55',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 'min(1260px, 96vw)',
            height: 'min(760px, 90vh)',
            borderRadius: '240px 240px 24px 24px',
            background: `radial-gradient(ellipse 68% 60% at 50% 42%, rgba(255, 250, 238, 0.94) 0%, ${palette.parchment} 44%, ${palette.parchmentDeep} 100%)`,
            boxShadow: `inset 0 0 90px rgba(92, 64, 51, 0.14), 0 18px 60px rgba(44, 30, 24, 0.10)`,
            border: `1.5px solid ${palette.gold}66`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-25%',
              background: `repeating-conic-gradient(
                from -8deg at 50% 45%,
                ${palette.gold}1c 0deg 6deg,
                transparent 6deg 15deg
              )`,
              maskImage:
                'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.28) 58%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.28) 58%, transparent 82%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '14px',
              borderRadius: '226px 226px 16px 16px',
              border: `0.9px solid ${palette.inkSoft}3d`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '22px',
              borderRadius: '220px 220px 12px 12px',
              border: `0.7px dashed ${palette.gold}5c`,
            }}
          />
        </div>
      </div>

      {/* Plane 2: Byzantine Mosaic Halo */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label={t.planes.halo}
        style={{
          ['--plane-z' as string]: '-180px',
          ['--plane-parallax' as string]: '-0.32',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            transform: 'translateX(-17%) translateY(-4%)',
            opacity: 0.78,
            filter: 'drop-shadow(0 8px 28px rgba(200, 157, 84, 0.18))',
          }}
        >
          <ByzantineHaloSVG
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            size="clamp(340px, 44vw, 560px)"
            paused={ambientPaused || (!isActive && distanceFactor > 1.1)}
            pulseCount={pulseCount}
            glyphs={['☉', '☽', '✧', '❋', '✦', '◇', '☉', '✧', '❋', '✦', '◇', '☽']}
          />
        </div>
      </div>

      {/* Plane 3: Allegorical Lithograph Centerpiece (vivid in 3D Layer Atelier view) */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label={t.planes.lithograph}
        style={{
          ['--plane-z' as string]: '-60px',
          ['--plane-parallax' as string]: '-0.14',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px 14px 24px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 'clamp(260px, 32vw, 390px)',
            aspectRatio: '3 / 4',
            maxHeight: '92%',
            borderRadius: '999px 999px 26px 26px',
            overflow: 'hidden',
            opacity: exploded ? 0.88 : 0.35,
            border: `1.8px solid ${palette.gold}`,
            boxShadow: `0 18px 46px rgba(44, 30, 24, 0.22), 0 0 48px ${palette.glow}`,
            transition: 'opacity 0.45s ease',
          }}
        >
          {showBackdropArt && (
            <MuchaLithographPicture
              chamber={chamber}
              alt=""
              sizes="(max-width: 820px) 240px, 390px"
              priority="low"
              style={{ objectPosition: '50% 22%' }}
            />
          )}
        </div>
      </div>

      {/* Plane 4: Interactive Arch & Content Plane */}
      <div
        className="mucha-plane mucha-chamber-p4"
        data-plane-label={t.planes.proscenium}
        style={{
          ['--plane-z' as string]: '0px',
          ['--plane-parallax' as string]: '0',
          pointerEvents: isActive ? 'auto' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4px clamp(16px, 3vw, 48px) 22px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="mucha-chamber-p4-inner"
          style={{
            width: 'min(980px, 100%)',
            maxHeight: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MuchaArchFrame
            roman={chamber.roman}
            title={chamber.frenchTitle}
            subtitle={ch.allegorySubtitle}
            bannerText={`${chamber.roman} · ${chamber.frenchTitle} · ${ch.localizedTitle}`}
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            inkColor={palette.ink}
            variant="horseshoe"
          >
            <div
              className="mucha-origin-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(190px, 0.78fr) minmax(260px, 1.22fr)',
                alignItems: 'center',
                gap: 'clamp(16px, 2.8vw, 34px)',
                padding: 'clamp(2px, 0.8vh, 10px) clamp(4px, 1vw, 12px)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* Vivid Arched Dawn Muse Lithograph Portrait — LCP Element */}
              <div
                className="mucha-origin-portrait"
                style={{
                  position: 'relative',
                  justifySelf: 'center',
                  width: 'clamp(185px, 20vw, 272px)',
                  aspectRatio: '3 / 4',
                  maxHeight: '48vh',
                  borderRadius: '999px 999px 20px 20px',
                  padding: '6px',
                  background: `linear-gradient(155deg, ${palette.goldBright}, ${palette.gold} 46%, ${palette.secondary} 100%)`,
                  boxShadow: `0 16px 38px rgba(44, 30, 24, 0.24), 0 0 36px ${palette.glow}`,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '999px 999px 15px 15px',
                    overflow: 'hidden',
                    border: `1.5px solid ${palette.ink}`,
                    background: palette.parchment,
                  }}
                >
                  <MuchaLithographPicture
                    chamber={chamber}
                    alt={ch.artAlt}
                    sizes="(max-width: 820px) 180px, 280px"
                    priority="high"
                    style={{ objectPosition: '50% 18%', opacity: 1 }}
                  />
                </div>
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-11px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: palette.parchment,
                    border: `1.2px solid ${palette.gold}`,
                    color: palette.ink,
                    padding: '2px 13px',
                    borderRadius: '999px',
                    fontFamily: 'var(--mucha-font-display)',
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    letterSpacing: isCjk ? '0.06em' : '0.12em',
                    wordSpacing: isCjk ? '0.06em' : '0.16em',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 12px rgba(44, 30, 24, 0.16)',
                  }}
                >
                  {ch.cameoCaption}
                </span>
              </div>

              {/* Right editorial masthead plaque */}
              <div
                className="mucha-card mucha-origin-card"
                style={{
                  background: 'linear-gradient(165deg, rgba(250, 243, 227, 0.96), rgba(236, 222, 194, 0.91))',
                  border: `1.5px solid ${palette.gold}`,
                  borderRadius: '18px',
                  padding: 'clamp(14px, 2.2vh, 24px) clamp(16px, 2.2vw, 28px)',
                  boxShadow: `0 14px 36px rgba(44, 30, 24, 0.13)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'clamp(7px, 1.1vh, 12px)',
                  textAlign: 'left',
                  maxWidth: '470px',
                  justifySelf: 'center',
                }}
              >
                <div
                  className="mucha-origin-status"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    className="mucha-ribbon-pill"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '4px 11px',
                      borderRadius: '999px',
                      border: `1px solid ${palette.tertiary}`,
                      background: `${palette.tertiary}22`,
                      color: palette.ink,
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: isCjk ? '0.06em' : '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: palette.tertiary,
                        boxShadow: `0 0 0 2px ${palette.parchment}`,
                        flexShrink: 0,
                      }}
                    />
                    {t.profile.identity.status}
                  </span>
                </div>

                <div>
                  <p
                    style={{
                      margin: '0 0 3px',
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      letterSpacing: isCjk ? '0.1em' : '0.22em',
                      color: palette.inkSoft,
                      textTransform: 'uppercase',
                    }}
                  >
                    {t.profile.identity.fullName} · {t.profile.identity.location}
                  </p>
                  <h1
                    id="chamber-heading-0"
                    tabIndex={-1}
                    style={{
                      margin: 0,
                      fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(1.72rem, 3.2vw, 2.72rem)',
                      lineHeight: 1.08,
                      fontWeight: 700,
                      color: palette.ink,
                      letterSpacing: '0.05em',
                      wordSpacing: '0.18em',
                      textShadow: `0 1px 0 ${palette.goldBright}66`,
                      outline: 'none',
                    }}
                  >
                    {t.profile.identity.name}
                  </h1>
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: 'clamp(1.04rem, 1.5vw, 1.24rem)',
                      fontWeight: 700,
                      fontStyle: isCjk ? 'normal' : 'italic',
                      color: palette.inkSoft,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {t.profile.identity.role}
                  </p>
                </div>

                <div
                  style={{
                    height: '1px',
                    width: '100%',
                    background: `linear-gradient(90deg, ${palette.gold}, ${palette.secondary}88, transparent)`,
                  }}
                />

                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: 'clamp(0.96rem, 1.22vw, 1.1rem)',
                    lineHeight: 1.48,
                    fontWeight: 600,
                    color: palette.ink,
                  }}
                >
                  {t.profile.identity.tagline}
                </p>

                <div
                  className="mucha-origin-ctas"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginTop: '6px',
                  }}
                >
                  <button
                    type="button"
                    className="mucha-seal-btn mucha-gold-foil mucha-interactive"
                    onClick={() => navigateToStation(1)}
                    style={{
                      cursor: 'pointer',
                      padding: '10px 22px',
                      borderRadius: '999px',
                      border: `1.5px solid ${palette.ink}`,
                      background: `linear-gradient(135deg, ${palette.goldBright}, ${palette.gold})`,
                      color: palette.ink,
                      fontFamily: 'var(--mucha-font-display)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: isCjk ? '0.08em' : '0.12em',
                      wordSpacing: displayWordSpacing,
                      boxShadow: `0 6px 18px rgba(44, 30, 24, 0.16), inset 0 1px 0 rgba(255,255,255,0.6)`,
                      translate: '0px',
                      rotate: '0deg',
                      scale: '1',
                    }}
                  >
                    {t.origin.enterCta}
                  </button>
                  <button
                    type="button"
                    className="mucha-seal-btn mucha-interactive"
                    onClick={() => navigateToStation(3)}
                    style={{
                      cursor: 'pointer',
                      padding: '10px 22px',
                      borderRadius: '999px',
                      border: `1.5px solid ${palette.gold}`,
                      background: 'rgba(250, 243, 227, 0.92)',
                      color: palette.ink,
                      fontFamily: 'var(--mucha-font-display)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: isCjk ? '0.08em' : '0.12em',
                      wordSpacing: displayWordSpacing,
                      boxShadow: `0 4px 12px rgba(44, 30, 24, 0.08)`,
                      translate: '0px',
                      rotate: '0deg',
                      scale: '1',
                    }}
                  >
                    {t.origin.exhibitionCta}
                  </button>
                </div>
              </div>
            </div>
          </MuchaArchFrame>
        </div>
      </div>

      {/* Plane 5: Ribbon Cartouche & Gold Filigree */}
      <div
        className="mucha-plane mucha-plane--decorative mucha-chamber-p5"
        aria-hidden="true"
        data-plane-label={t.planes.cartouche}
        style={{
          ['--plane-z' as string]: '90px',
          ['--plane-parallax' as string]: '0.22',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: '0px',
        }}
      >
        <div
          className="mucha-chamber-sill-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '9px',
            padding: '3px 15px',
            borderRadius: '999px',
            border: `1px solid ${palette.gold}`,
            background: 'rgba(250, 243, 227, 0.94)',
            boxShadow: '0 4px 14px rgba(44, 30, 24, 0.14)',
            fontFamily: 'var(--mucha-font-display)',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: isCjk ? '0.08em' : '0.14em',
            wordSpacing: displayWordSpacing,
            color: palette.inkSoft,
          }}
        >
          <span>✦</span>
          <span>{ch.sillText}</span>
          <span>✦</span>
        </div>
      </div>

      {/* Plane 6: Botanical Proscenium Foreground */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label={t.planes.botanical}
        style={{
          ['--plane-z' as string]: '170px',
          ['--plane-parallax' as string]: '0.42',
          pointerEvents: 'none',
        }}
      >
        <BotanicalForegroundSVG
          motif="lily"
          accentColor={palette.primary}
          secondaryColor={palette.tertiary}
          goldColor={palette.gold}
        />
      </div>
    </section>
  );
}
