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

export function ContactChamber({
  isActive,
  distanceFactor,
  exploded,
}: ChamberViewProps): JSX.Element {
  const chamber = MUCHA_CHAMBERS[4];
  const { palette } = chamber;
  const locale = useSpatialStore((s) => s.locale);
  const copiedEmail = useSpatialStore((s) => s.copiedEmail);
  const copyEmailToClipboard = useSpatialStore((s) => s.copyEmailToClipboard);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const triggerSignalPulse = useSpatialStore((s) => s.triggerSignalPulse);
  const ambientPaused = useSpatialStore((s) => s.ambientPaused);
  const t = getLocalizedContent(locale);
  const ch = t.chambers[4];
  const isCjk = locale !== 'en';
  const displayWordSpacing = isCjk ? '0.06em' : '0.18em';
  const depthAttenuation = Math.max(0.35, 1 - distanceFactor * 0.25);
  const showBackdropArt = isActive || distanceFactor <= 1.2 || exploded;

  return (
    <section
      className={`mucha-chamber-stage${exploded ? ' is-exploded' : ''}`}
      aria-labelledby="chamber-heading-4"
      data-chamber-index="4"
      data-distance={distanceFactor.toFixed(2)}
      style={{
        ...getChamberVars(4),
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
            borderRadius: '260px 260px 26px 26px',
            background: `radial-gradient(ellipse 68% 60% at 50% 44%, rgba(247, 240, 224, 0.96) 0%, ${palette.parchment} 46%, ${palette.parchmentDeep} 100%)`,
            border: `1.5px solid ${palette.gold}80`,
            boxShadow: `inset 0 0 110px rgba(31, 39, 48, 0.16), 0 18px 60px rgba(31, 39, 48, 0.12)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-20%',
              background: `repeating-conic-gradient(
                from 0deg at 50% 48%,
                ${palette.primary}14 0deg 6deg,
                ${palette.gold}1c 6deg 9deg,
                transparent 9deg 15deg
              )`,
              maskImage:
                'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.28) 60%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.28) 60%, transparent 82%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '14px',
              borderRadius: '248px 248px 18px 18px',
              border: `0.9px solid ${palette.inkSoft}44`,
            }}
          />
        </div>
      </div>

      {/* Plane 2: Byzantine Zodiac Halo (ripples on triggerSignalPulse!) */}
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
            opacity: 0.85,
            filter: `drop-shadow(0 0 36px ${palette.glow})`,
          }}
        >
          <ByzantineHaloSVG
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            size="clamp(390px, 52vw, 640px)"
            paused={ambientPaused || (!isActive && distanceFactor > 1.1)}
            pulseCount={pulseCount}
            glyphs={['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']}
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
            opacity: exploded ? 0.88 : 0.44,
            border: `1.6px solid ${palette.gold}`,
            boxShadow: `0 14px 40px rgba(31, 39, 48, 0.22), 0 0 60px ${palette.glow}`,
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
          padding: '4px clamp(16px, 3vw, 48px) 22px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="mucha-chamber-p4-inner"
          style={{
            width: 'min(970px, 100%)',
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
            variant="astrolabe"
          >
            <div
              className="mucha-contact-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(175px, 0.72fr) minmax(280px, 1.28fr)',
                alignItems: 'center',
                gap: 'clamp(16px, 2.6vw, 30px)',
                padding: 'clamp(4px, 1vh, 12px) clamp(4px, 1vw, 12px)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* Vivid Arched Astral Muse Lithograph Portrait */}
              <div
                className="mucha-contact-portrait"
                style={{
                  position: 'relative',
                  justifySelf: 'center',
                  width: 'clamp(170px, 19vw, 248px)',
                  aspectRatio: '3 / 4',
                  maxHeight: '44vh',
                  borderRadius: '999px 999px 18px 18px',
                  padding: '5px',
                  background: `linear-gradient(155deg, ${palette.goldBright}, ${palette.gold} 46%, ${palette.primary} 100%)`,
                  boxShadow: `0 16px 36px rgba(31, 39, 48, 0.28), 0 0 38px ${palette.glow}`,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '999px 999px 14px 14px',
                    overflow: 'hidden',
                    border: `1.5px solid ${palette.ink}`,
                    background: palette.parchment,
                  }}
                >
                  <MuchaLithographPicture
                    chamber={chamber}
                    alt={ch.artAlt}
                    sizes="(max-width: 820px) 160px, 248px"
                    priority="low"
                    style={{ objectPosition: '50% 18%', opacity: 1 }}
                  />
                </div>
              </div>

              <div
                className="mucha-card"
                style={{
                  background: 'linear-gradient(165deg, rgba(237, 227, 204, 0.96), rgba(216, 204, 178, 0.91))',
                  border: `1.5px solid ${palette.gold}`,
                  borderRadius: '20px',
                  padding: 'clamp(16px, 2.4vh, 24px) clamp(16px, 2.4vw, 28px)',
                  boxShadow: `0 16px 38px rgba(31, 39, 48, 0.16)`,
                  width: '100%',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'clamp(10px, 1.5vh, 15px)',
                }}
              >
                <span
                  className="mucha-ribbon-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    border: `1px solid ${palette.primary}`,
                    background: `${palette.primary}18`,
                    color: palette.ink,
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: isCjk ? '0.08em' : '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  <span aria-hidden="true">✦</span>
                  {t.profile.contact.availability}
                </span>

                <div>
                  <h2
                    id="chamber-heading-4"
                    tabIndex={-1}
                    style={{
                      margin: 0,
                      fontFamily: 'var(--mucha-font-display)',
                      fontSize: 'clamp(1.36rem, 2.4vw, 2.02rem)',
                      color: palette.ink,
                      letterSpacing: '0.06em',
                      wordSpacing: isCjk ? '0.06em' : '0.2em',
                      outline: 'none',
                    }}
                  >
                    {t.contact.heading}
                  </h2>
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: 'clamp(0.98rem, 1.3vw, 1.14rem)',
                      fontWeight: 600,
                      fontStyle: isCjk ? 'normal' : 'italic',
                      color: palette.inkSoft,
                    }}
                  >
                    {t.contact.subtitle}
                  </p>
                </div>

                {/* Wax-seal / Brass-medallion Copy Email Button */}
                <button
                  type="button"
                  className="mucha-seal-btn mucha-gold-foil mucha-interactive mucha-contact-email-btn"
                  onClick={() => {
                    void copyEmailToClipboard();
                  }}
                  aria-live="polite"
                  style={{
                    cursor: 'pointer',
                    padding: '12px 26px',
                    borderRadius: '999px',
                    border: `2px solid ${palette.ink}`,
                    background: copiedEmail
                      ? `linear-gradient(135deg, ${palette.secondary}, ${palette.goldBright})`
                      : `linear-gradient(135deg, ${palette.goldBright}, ${palette.gold})`,
                    color: palette.ink,
                    fontFamily: copiedEmail ? 'var(--mucha-font-display)' : 'var(--mucha-font-mono)',
                    fontSize: 'clamp(0.78rem, 1.05vw, 0.92rem)',
                    fontWeight: 700,
                    letterSpacing: copiedEmail ? (isCjk ? '0.08em' : '0.1em') : '0.03em',
                    wordSpacing: copiedEmail ? (isCjk ? '0.06em' : '0.16em') : 'normal',
                    textTransform: 'none',
                    boxShadow: `0 10px 26px rgba(31, 39, 48, 0.18), inset 0 1px 0 rgba(255,255,255,0.65)`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    translate: '0px',
                    rotate: '0deg',
                    scale: '1',
                  }}
                >
                  <span aria-hidden="true">{copiedEmail ? '✓' : '✉'}</span>
                  <span>{copiedEmail ? t.contact.copiedLabel : t.profile.contact.email}</span>
                </button>

                {/* Correspondence Portals + Astral Resonance Bell */}
                <div
                  className="mucha-contact-actions"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '10px',
                    width: '100%',
                  }}
                >
                  <a
                    href={t.profile.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mucha-seal-btn mucha-interactive"
                    style={{
                      textDecoration: 'none',
                      padding: '9px 18px',
                      borderRadius: '999px',
                      border: `1.4px solid ${palette.primary}`,
                      background: 'rgba(250, 243, 227, 0.92)',
                      color: palette.ink,
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      translate: '0px',
                      rotate: '0deg',
                      scale: '1',
                    }}
                  >
                    <span>{t.contact.githubLabel}</span>
                    <span style={{ color: palette.primary, whiteSpace: 'nowrap' }}>
                      {t.profile.contact.githubHandle}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={t.profile.contact.portfolioRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mucha-seal-btn mucha-interactive"
                    style={{
                      textDecoration: 'none',
                      padding: '9px 18px',
                      borderRadius: '999px',
                      border: `1.4px solid ${palette.gold}`,
                      background: 'rgba(250, 243, 227, 0.92)',
                      color: palette.ink,
                      fontFamily: 'var(--mucha-font-serif)',
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      translate: '0px',
                      rotate: '0deg',
                      scale: '1',
                    }}
                  >
                    <span>{t.contact.sourceLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <button
                    type="button"
                    className="mucha-seal-btn mucha-interactive"
                    onClick={triggerSignalPulse}
                    style={{
                      cursor: 'pointer',
                      padding: '9px 18px',
                      borderRadius: '999px',
                      border: `1.4px solid ${palette.gold}`,
                      background: `${palette.primary}`,
                      color: palette.parchment,
                      fontFamily: 'var(--mucha-font-display)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: isCjk ? '0.08em' : '0.1em',
                      wordSpacing: displayWordSpacing,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: `0 6px 18px rgba(31, 39, 48, 0.18)`,
                      translate: '0px',
                      rotate: '0deg',
                      scale: '1',
                    }}
                  >
                    <span aria-hidden="true">🔔</span>
                    <span>{t.contact.bellLabel}</span>
                    <span
                      style={{
                        padding: '1px 7px',
                        borderRadius: '999px',
                        background: `${palette.goldBright}`,
                        color: palette.ink,
                        fontSize: '0.7rem',
                      }}
                    >
                      {pulseCount}
                    </span>
                  </button>
                </div>

                <p
                  aria-live="polite"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: palette.inkSoft,
                    letterSpacing: isCjk ? '0.06em' : '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {pulseCount === 0
                    ? `${t.profile.identity.location} · ${t.contact.ringHint}`
                    : t.contact.resonanceSent(pulseCount)}
                </p>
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
            background: 'rgba(237, 227, 204, 0.94)',
            boxShadow: '0 4px 14px rgba(31, 39, 48, 0.14)',
            fontFamily: 'var(--mucha-font-display)',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: isCjk ? '0.08em' : '0.14em',
            wordSpacing: displayWordSpacing,
            color: palette.inkSoft,
          }}
        >
          <span>☽</span>
          <span>{ch.sillText}</span>
          <span>☾</span>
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
          motif="zodiac"
          accentColor={palette.primary}
          secondaryColor={palette.secondary}
          goldColor={palette.gold}
        />
      </div>
    </section>
  );
}
