import type { CSSProperties, JSX } from 'react';
import { MUCHA_CHAMBERS } from '../../data/profile';
import { getLocalizedContent } from '../../data/i18n';
import { useSpatialStore } from '../../store/spatialStore';
import { MuchaArchFrame } from '../mucha/MuchaArchFrame';
import { ByzantineHaloSVG } from '../mucha/ByzantineHaloSVG';
import { BotanicalForegroundSVG } from '../mucha/BotanicalForegroundSVG';
import { MuchaLithographPicture, type ChamberViewProps } from './OriginChamber';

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

export function AboutChamber({
  isActive,
  distanceFactor,
  exploded,
}: ChamberViewProps): JSX.Element {
  const chamber = MUCHA_CHAMBERS[1];
  const { palette } = chamber;
  const locale = useSpatialStore((s) => s.locale);
  const ambientPaused = useSpatialStore((s) => s.ambientPaused);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const t = getLocalizedContent(locale);
  const ch = t.chambers[1];
  const isCjk = locale !== 'en';
  const displayWordSpacing = isCjk ? '0.06em' : '0.18em';
  const depthAttenuation = Math.max(0.35, 1 - distanceFactor * 0.25);
  const showBackdropArt = isActive || distanceFactor <= 1.2 || exploded;

  const pillarPalette = [palette.primary, palette.secondary, palette.tertiary];

  return (
    <section
      className={`mucha-chamber-stage${exploded ? ' is-exploded' : ''}`}
      aria-labelledby="chamber-heading-1"
      data-chamber-index="1"
      data-distance={distanceFactor.toFixed(2)}
      style={{
        ...getChamberVars(1),
        position: 'relative',
        width: '100%',
        height: '100%',
        opacity: exploded ? 1 : depthAttenuation,
      }}
    >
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
            borderRadius: '180px 180px 26px 26px',
            background: `radial-gradient(ellipse 72% 62% at 50% 45%, rgba(252, 245, 229, 0.96) 0%, ${palette.parchment} 48%, ${palette.parchmentDeep} 100%)`,
            border: `1.5px solid ${palette.gold}66`,
            boxShadow: `inset 0 0 90px rgba(92, 64, 51, 0.14), 0 18px 60px rgba(44, 30, 24, 0.10)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-20%',
              background: `repeating-conic-gradient(
                from 0deg at 50% 42%,
                ${palette.primary}15 0deg 5deg,
                transparent 5deg 12deg
              )`,
              maskImage:
                'radial-gradient(circle at 50% 42%, rgba(0,0,0,0.85) 8%, rgba(0,0,0,0.22) 60%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 42%, rgba(0,0,0,0.85) 8%, rgba(0,0,0,0.22) 60%, transparent 82%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '14px',
              borderRadius: '168px 168px 18px 18px',
              border: `0.9px solid ${palette.inkSoft}36`,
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
            opacity: 0.6,
            transform: 'translateY(-4%)',
          }}
        >
          <ByzantineHaloSVG
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            size="clamp(360px, 48vw, 590px)"
            paused={ambientPaused || (!isActive && distanceFactor > 1.1)}
            pulseCount={pulseCount}
            glyphs={['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']}
          />
        </div>
      </div>

      {/* Plane 3: Allegorical Lithograph Centerpiece */}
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
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 'clamp(280px, 34vw, 430px)',
            aspectRatio: '3 / 4',
            maxHeight: '62vh',
            borderRadius: '999px 999px 28px 28px',
            overflow: 'hidden',
            opacity: exploded ? 0.88 : 0.42,
            border: `1.6px solid ${palette.gold}`,
            boxShadow: `0 14px 40px rgba(44, 30, 24, 0.18), 0 0 54px ${palette.glow}`,
            transition: 'opacity 0.45s ease',
          }}
        >
          {showBackdropArt && (
            <MuchaLithographPicture
              chamber={chamber}
              alt=""
              sizes="(max-width: 820px) 240px, 430px"
              priority="low"
              style={{ objectPosition: '50% 24%' }}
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
          padding: '2px clamp(16px, 3vw, 48px) 26px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="mucha-chamber-p4-inner"
          style={{
            width: 'min(1010px, 100%)',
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
            variant="triptych"
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(6px, 0.85vh, 9px)',
                padding: '0 clamp(4px, 1.2vw, 12px)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* Header row */}
              <div style={{ textAlign: 'center' }}>
                <p
                  style={{
                    margin: '0 0 1px',
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: isCjk ? '0.1em' : '0.2em',
                    color: palette.primary,
                    textTransform: 'uppercase',
                  }}
                >
                  {t.profile.about.eyebrow}
                </p>
                <h2
                  id="chamber-heading-1"
                  tabIndex={-1}
                  style={{
                    margin: 0,
                    fontFamily: 'var(--mucha-font-display)',
                    fontSize: 'clamp(1.16rem, 1.95vw, 1.62rem)',
                    color: palette.ink,
                    letterSpacing: '0.06em',
                    wordSpacing: isCjk ? '0.06em' : '0.24em',
                    lineHeight: 1.12,
                    outline: 'none',
                  }}
                >
                  {t.profile.about.heading}
                </h2>
              </div>

              {/* Vivid Chronicle Muse Cameo + Bio + Graduated Metric Pillars */}
              <div
                className="mucha-about-top"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(100px, 126px) minmax(220px, 1.26fr) minmax(216px, 0.94fr)',
                  gap: 'clamp(8px, 1.3vw, 14px)',
                  alignItems: 'stretch',
                }}
              >
                <div
                  className="mucha-about-cameo"
                  style={{
                    position: 'relative',
                    borderRadius: '999px 999px 14px 14px',
                    padding: '4px',
                    background: `linear-gradient(155deg, ${palette.goldBright}, ${palette.gold} 55%, ${palette.primary} 100%)`,
                    boxShadow: `0 10px 24px rgba(44, 30, 24, 0.18)`,
                    display: 'flex',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      borderRadius: '999px 999px 10px 10px',
                      overflow: 'hidden',
                      border: `1.2px solid ${palette.ink}`,
                      background: palette.parchment,
                    }}
                  >
                    <MuchaLithographPicture
                      chamber={chamber}
                      alt={ch.artAlt}
                      sizes="(max-width: 820px) 76px, 130px"
                      priority="low"
                      style={{ objectPosition: '50% 20%' }}
                    />
                  </div>
                </div>

                <div
                  className="mucha-card mucha-about-bio"
                  style={{
                    background: 'rgba(250, 243, 227, 0.92)',
                    border: `1.2px solid ${palette.gold}`,
                    borderRadius: '14px',
                    padding: 'clamp(8px, 1.2vh, 12px) clamp(12px, 1.6vw, 18px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '6px',
                    boxShadow: '0 8px 24px rgba(44, 30, 24, 0.08)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: 'clamp(0.84rem, 1.05vw, 0.96rem)',
                      lineHeight: 1.34,
                      fontWeight: 600,
                      color: palette.ink,
                    }}
                  >
                    {t.profile.about.summaryLines.map((line, i) => (
                      <p key={i} style={{ margin: i === 0 ? 0 : '2px 0 0' }}>
                        {line}
                      </p>
                    ))}
                  </div>
                  <blockquote
                    style={{
                      margin: 0,
                      paddingTop: '5px',
                      borderTop: `1px solid ${palette.gold}66`,
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: '0.79rem',
                      fontWeight: 700,
                      fontStyle: isCjk ? 'normal' : 'italic',
                      letterSpacing: isCjk ? '0.05em' : '0.08em',
                      color: palette.inkSoft,
                    }}
                  >
                    “{t.profile.about.philosophy}”
                  </blockquote>
                </div>

                {/* 3 Graduated Art Nouveau Architectural Metric Pillars */}
                <div
                  className="mucha-card mucha-about-pillars"
                  style={{
                    background: 'rgba(245, 234, 210, 0.90)',
                    border: `1.2px solid ${palette.gold}`,
                    borderRadius: '14px',
                    padding: '8px 10px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    alignItems: 'end',
                    gap: '7px',
                    boxShadow: '0 8px 24px rgba(44, 30, 24, 0.08)',
                  }}
                >
                  {t.profile.about.pillars.map((pillar, idx) => {
                    const accent = pillarPalette[idx] ?? palette.gold;
                    const pillarPct = Math.round(pillar.heightScale * 100);
                    return (
                      <div
                        key={pillar.label}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          height: '100%',
                          minHeight: '88px',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: `${Math.max(70, pillarPct)}%`,
                            borderRadius: '999px 999px 6px 6px',
                            border: `1.2px solid ${accent}`,
                            background: `linear-gradient(180deg, rgba(250, 243, 227, 0.95) 0%, ${accent}2e 100%)`,
                            boxShadow: `inset 0 0 0 1px ${palette.ink}14`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '6px 3px 5px',
                            textAlign: 'center',
                            boxSizing: 'border-box',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                              fontSize: 'clamp(0.64rem, 0.86vw, 0.78rem)',
                              fontWeight: 700,
                              color: palette.ink,
                              lineHeight: 1.12,
                              whiteSpace: 'nowrap',
                              wordSpacing: '0.06em',
                            }}
                          >
                            {pillar.value}
                          </span>
                          <span
                            style={{
                              marginTop: '2px',
                              fontFamily: 'var(--mucha-font-serif)',
                              fontSize: '0.6rem',
                              fontWeight: 700,
                              letterSpacing: '0.06em',
                              color: palette.inkSoft,
                              textTransform: 'uppercase',
                            }}
                          >
                            {pillar.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3-Era Illuminated Chronicle Timeline */}
              <div
                className="mucha-about-timeline"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 'clamp(8px, 1.4vw, 14px)',
                }}
              >
                {t.profile.experience.map((exp, idx) => {
                  const accent = pillarPalette[idx] ?? palette.primary;
                  return (
                    <article
                      key={exp.id}
                      className="mucha-card mucha-interactive"
                      style={{
                        background: 'rgba(250, 243, 227, 0.92)',
                        border: `1.2px solid ${accent}aa`,
                        borderTop: `3px solid ${accent}`,
                        borderRadius: '10px 10px 12px 12px',
                        padding: '7px 11px 8px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px',
                        boxShadow: '0 6px 18px rgba(44, 30, 24, 0.08)',
                        translate: '0px',
                        rotate: '0deg',
                        scale: '1',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--mucha-font-display)',
                            fontSize: '0.64rem',
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            color: accent,
                          }}
                        >
                          {exp.period}
                        </span>
                        <span
                          aria-hidden="true"
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: palette.gold,
                            border: `1px solid ${palette.ink}`,
                            flexShrink: 0,
                          }}
                        />
                      </div>
                      <h3
                        style={{
                          margin: 0,
                          fontFamily: 'var(--mucha-font-serif)',
                          fontSize: 'clamp(0.86rem, 1.02vw, 0.96rem)',
                          fontWeight: 700,
                          lineHeight: 1.18,
                          color: palette.ink,
                        }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: 'var(--mucha-font-serif)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          fontStyle: isCjk ? 'normal' : 'italic',
                          color: palette.inkSoft,
                          lineHeight: 1.2,
                        }}
                      >
                        {exp.organization}
                      </p>
                      <p
                        style={{
                          margin: '1px 0 0',
                          fontFamily: 'var(--mucha-font-serif)',
                          fontSize: '0.78rem',
                          lineHeight: 1.28,
                          color: palette.ink,
                        }}
                      >
                        {exp.summary}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '3px',
                          marginTop: 'auto',
                          paddingTop: '3px',
                        }}
                      >
                        {exp.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="mucha-ribbon-pill"
                            style={{
                              fontSize: '0.63rem',
                              fontWeight: 700,
                              fontFamily: 'var(--mucha-font-serif)',
                              color: palette.ink,
                              background: `${accent}1a`,
                              border: `0.9px solid ${accent}80`,
                              borderRadius: '999px',
                              padding: '1px 6px',
                              lineHeight: 1.24,
                            }}
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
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
            background: 'rgba(245, 234, 210, 0.94)',
            boxShadow: '0 4px 14px rgba(44, 30, 24, 0.14)',
            fontFamily: 'var(--mucha-font-display)',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: isCjk ? '0.08em' : '0.14em',
            wordSpacing: displayWordSpacing,
            color: palette.inkSoft,
            marginBottom: '-12px',
          }}
        >
          <span>❦</span>
          <span>{ch.sillText}</span>
          <span>❦</span>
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
          motif="laurel"
          accentColor={palette.primary}
          secondaryColor={palette.secondary}
          goldColor={palette.gold}
        />
      </div>
    </section>
  );
}
