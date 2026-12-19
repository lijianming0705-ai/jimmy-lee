import type { CSSProperties, JSX } from 'react';
import { MUCHA_CHAMBERS, PROFILE } from '../../data/profile';
import { useSpatialStore } from '../../store/spatialStore';
import { MuchaArchFrame } from '../mucha/MuchaArchFrame';
import { ByzantineHaloSVG } from '../mucha/ByzantineHaloSVG';
import { BotanicalForegroundSVG } from '../mucha/BotanicalForegroundSVG';
import type { ChamberViewProps } from './OriginChamber';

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

const ART_MOTIFS = [
  { roman: 'I', glyph: '☉', french: 'Intelligence' },
  { roman: 'II', glyph: '◈', french: 'Espace' },
  { roman: 'III', glyph: '⚜', french: 'Systèmes' },
  { roman: 'IV', glyph: '✦', french: 'Éther' },
];

export function SkillsChamber({
  isActive,
  distanceFactor,
  exploded,
}: ChamberViewProps): JSX.Element {
  const chamber = MUCHA_CHAMBERS[2];
  const { palette } = chamber;
  const activeSkillDomainIndex = useSpatialStore((s) => s.activeSkillDomainIndex);
  const setActiveSkillDomain = useSpatialStore((s) => s.setActiveSkillDomain);
  const ambientPaused = useSpatialStore((s) => s.ambientPaused);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const depthAttenuation = Math.max(0.35, 1 - distanceFactor * 0.25);

  const domainAccents = [palette.primary, palette.secondary, palette.tertiary, palette.gold];
  const activeDomain = PROFILE.skillDomains[activeSkillDomainIndex] ?? PROFILE.skillDomains[0];
  const activeAccent = domainAccents[activeSkillDomainIndex] ?? palette.primary;

  return (
    <section
      className={`mucha-chamber-stage${exploded ? ' is-exploded' : ''}`}
      aria-labelledby="chamber-heading-2"
      data-chamber-index="2"
      data-distance={distanceFactor.toFixed(2)}
      style={{
        ...getChamberVars(2),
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
        data-plane-label="Z -320mm · VELLUM SUNBURST"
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
            background: `radial-gradient(ellipse 72% 62% at 50% 42%, rgba(250, 246, 236, 0.96) 0%, ${palette.parchment} 48%, ${palette.parchmentDeep} 100%)`,
            border: `1.5px solid ${palette.gold}66`,
            boxShadow: `inset 0 0 90px rgba(35, 32, 27, 0.14), 0 18px 60px rgba(35, 32, 27, 0.10)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-20%',
              background: `repeating-conic-gradient(
                from 4deg at 50% 40%,
                ${palette.primary}18 0deg 6deg,
                ${palette.secondary}12 6deg 12deg,
                transparent 12deg 18deg
              )`,
              maskImage:
                'radial-gradient(circle at 50% 40%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.22) 60%, transparent 84%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 40%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.22) 60%, transparent 84%)',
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
        data-plane-label="Z -180mm · BYZANTINE HALO"
        style={{
          ['--plane-z' as string]: '-180px',
          ['--plane-parallax' as string]: '-0.32',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ opacity: 0.65 }}>
          <ByzantineHaloSVG
            accentColor={activeAccent}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            size="clamp(360px, 48vw, 600px)"
            paused={ambientPaused}
            pulseCount={pulseCount}
            glyphs={['☉', '◈', '⚜', '✦', '❋', '◇', '☉', '◈', '⚜', '✦', '❋', '◇']}
          />
        </div>
      </div>

      {/* Plane 3: Allegorical Lithograph Centerpiece */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label="Z -60mm · LITHOGRAPH PLATE"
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
            boxShadow: `0 14px 40px rgba(35, 32, 27, 0.18), 0 0 54px ${palette.glow}`,
            transition: 'opacity 0.45s ease',
          }}
        >
          <img
            src={chamber.artPath}
            alt=""
            loading="eager"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 24%',
              display: 'block',
            }}
          />
        </div>
      </div>

      {/* Plane 4: Interactive Arch & Content Plane */}
      <div
        className="mucha-plane"
        data-plane-label="Z 0mm · PROSCENIUM & CONTENT"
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
            subtitle={chamber.allegorySubtitle}
            bannerText={`${chamber.roman} · ${chamber.frenchTitle} · ${chamber.chineseTitle}`}
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            inkColor={palette.ink}
            variant="polyptych"
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(8px, 1.3vh, 14px)',
                padding: 'clamp(2px, 0.8vh, 8px) clamp(4px, 1.2vw, 12px)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <p
                  style={{
                    margin: '0 0 1px',
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    color: palette.primary,
                    textTransform: 'uppercase',
                  }}
                >
                  LES ARTS · FOUR SACRED DISCIPLINES
                </p>
                <h2
                  id="chamber-heading-2"
                  tabIndex={-1}
                  style={{
                    margin: 0,
                    fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(1.24rem, 2.2vw, 1.84rem)',
                    color: palette.ink,
                    letterSpacing: '0.06em',
                    wordSpacing: '0.2em',
                    outline: 'none',
                  }}
                >
                  {chamber.frenchTitle}
                </h2>
              </div>

              {/* Four Interactive Arched Polyptych Panels */}
              <div
                role="tablist"
                aria-label="Skill domains"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 'clamp(8px, 1.3vw, 14px)',
                }}
              >
                {PROFILE.skillDomains.map((domain, idx) => {
                  const selected = idx === activeSkillDomainIndex;
                  const accent = domainAccents[idx] ?? palette.primary;
                  const motif = ART_MOTIFS[idx] ?? ART_MOTIFS[0];
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="skills-active-panel"
                      onClick={() => setActiveSkillDomain(idx)}
                      className={`mucha-card mucha-interactive${selected ? ' mucha-gold-foil' : ''}`}
                      style={{
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        borderRadius: '999px 999px 12px 12px',
                        padding: 'clamp(14px, 2vh, 20px) clamp(8px, 1.2vw, 14px) clamp(10px, 1.5vh, 14px)',
                        background: selected
                          ? `linear-gradient(175deg, rgba(250, 243, 227, 0.98), ${accent}2c)`
                          : 'rgba(243, 236, 218, 0.88)',
                        border: selected
                          ? `2px solid ${accent}`
                          : `1.1px solid ${palette.gold}99`,
                        boxShadow: selected
                          ? `0 12px 26px rgba(35, 32, 27, 0.16), 0 0 0 2px ${palette.goldBright}66`
                          : '0 4px 12px rgba(35, 32, 27, 0.08)',
                        translate: '0px',
                        rotate: '0deg',
                        scale: '1',
                        transition: 'border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
                      }}
                    >
                      {/* Byzantine crest */}
                      <span
                        aria-hidden="true"
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          border: `1.5px solid ${selected ? palette.ink : accent}`,
                          background: selected ? accent : `${accent}20`,
                          color: selected ? palette.parchment : palette.ink,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.05rem',
                          boxShadow: selected ? `0 0 14px ${accent}55` : 'none',
                        }}
                      >
                        {motif.glyph}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.14em',
                          color: selected ? accent : palette.inkSoft,
                        }}
                      >
                        {motif.roman} · {domain.code}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(0.72rem, 0.96vw, 0.86rem)',
                          fontWeight: 700,
                          lineHeight: 1.22,
                          letterSpacing: '0.04em',
                          wordSpacing: '0.18em',
                          color: palette.ink,
                        }}
                      >
                        {domain.title}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.78rem',
                          fontStyle: 'italic',
                          fontWeight: 600,
                          color: palette.inkSoft,
                        }}
                      >
                        {motif.french}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Domain Panel with Vivid Les Arts Muse Cameo */}
              <div
                id="skills-active-panel"
                role="tabpanel"
                className="mucha-card"
                style={{
                  background: 'linear-gradient(165deg, rgba(250, 243, 227, 0.95), rgba(223, 215, 190, 0.90))',
                  border: `1.5px solid ${activeAccent}`,
                  borderRadius: '16px',
                  padding: 'clamp(10px, 1.5vh, 16px) clamp(12px, 1.8vw, 20px)',
                  boxShadow: `0 10px 26px rgba(35, 32, 27, 0.10)`,
                  display: 'grid',
                  gridTemplateColumns: 'clamp(108px, 11vw, 138px) minmax(0, 1fr)',
                  gap: 'clamp(12px, 1.8vw, 20px)',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    borderRadius: '999px 999px 12px 12px',
                    padding: '4px',
                    background: `linear-gradient(155deg, ${palette.goldBright}, ${activeAccent})`,
                    boxShadow: `0 8px 18px rgba(35, 32, 27, 0.16)`,
                    aspectRatio: '3 / 4',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '999px 999px 9px 9px',
                      overflow: 'hidden',
                      border: `1.2px solid ${palette.ink}`,
                      background: palette.parchment,
                    }}
                  >
                    <img
                      src={chamber.artPath}
                      alt="Alphonse Mucha style allegory of The Four Sacred Arts holding a gilded dodecahedron prism"
                      loading="eager"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: '50% 20%',
                        display: 'block',
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '8px',
                    borderBottom: `1px solid ${palette.gold}70`,
                    paddingBottom: '6px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(0.98rem, 1.4vw, 1.24rem)',
                      color: palette.ink,
                      letterSpacing: '0.06em',
                      wordSpacing: '0.18em',
                    }}
                  >
                    {activeDomain.title}
                  </h3>
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      color: activeAccent,
                      textTransform: 'uppercase',
                    }}
                  >
                    {activeDomain.code} · {activeDomain.polyhedron}
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 'clamp(8px, 1.5vw, 18px)',
                  }}
                >
                  {activeDomain.skills.map((skill) => {
                    const pct = Math.round(skill.level * 100);
                    return (
                      <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            gap: '8px',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontSize: 'clamp(0.95rem, 1.2vw, 1.08rem)',
                              fontWeight: 700,
                              color: palette.ink,
                            }}
                          >
                            {skill.name}
                          </span>
                          <span
                            style={{
                              fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              color: activeAccent,
                            }}
                          >
                            {pct}%
                          </span>
                        </div>
                        <div
                          className="mucha-gauge-track"
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={skill.name}
                          style={{
                            position: 'relative',
                            height: '12px',
                            borderRadius: '999px',
                            border: `1.2px solid ${palette.ink}88`,
                            background: 'rgba(35, 32, 27, 0.08)',
                            overflow: 'hidden',
                            boxShadow: 'inset 0 1px 3px rgba(35, 32, 27, 0.18)',
                          }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              borderRadius: '999px',
                              background: `repeating-linear-gradient(
                                115deg,
                                ${activeAccent} 0px,
                                ${activeAccent} 10px,
                                ${palette.goldBright} 10px,
                                ${palette.gold} 13px
                              )`,
                              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.45)`,
                              transition: 'width 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                </div>
              </div>
            </div>
          </MuchaArchFrame>
        </div>
      </div>

      {/* Plane 5: Ribbon Cartouche & Gold Filigree */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label="Z +90mm · GILDED CARTOUCHE"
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
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '9px',
            padding: '3px 15px',
            borderRadius: '999px',
            border: `1px solid ${palette.gold}`,
            background: 'rgba(243, 236, 218, 0.94)',
            boxShadow: '0 4px 14px rgba(35, 32, 27, 0.14)',
            fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            wordSpacing: '0.18em',
            color: palette.inkSoft,
          }}
        >
          <span>⚜</span>
          <span>
            POLYPTYCH {chamber.roman} · {chamber.englishTitle}
          </span>
          <span>⚜</span>
        </div>
      </div>

      {/* Plane 6: Botanical Proscenium Foreground */}
      <div
        className="mucha-plane mucha-plane--decorative"
        aria-hidden="true"
        data-plane-label="Z +170mm · BOTANICAL FRAME"
        style={{
          ['--plane-z' as string]: '170px',
          ['--plane-parallax' as string]: '0.42',
          pointerEvents: 'none',
        }}
      >
        <BotanicalForegroundSVG
          motif="iris"
          accentColor={palette.primary}
          secondaryColor={palette.secondary}
          goldColor={palette.gold}
        />
      </div>
    </section>
  );
}
