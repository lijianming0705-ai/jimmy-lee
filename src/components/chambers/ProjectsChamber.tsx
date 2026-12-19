import { useRef, type CSSProperties, type JSX } from 'react';
import { flushSync } from 'react-dom';
import { MUCHA_CHAMBERS, PROFILE, type ProjectItem } from '../../data/profile';
import { useSpatialStore } from '../../store/spatialStore';
import { MuchaArchFrame } from '../mucha/MuchaArchFrame';
import { ByzantineHaloSVG } from '../mucha/ByzantineHaloSVG';
import { BotanicalForegroundSVG } from '../mucha/BotanicalForegroundSVG';
import { ProjectDiagramSVG } from '../mucha/ProjectDiagramSVG';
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

const ROMAN_INDICES = ['I', 'II', 'III', 'IV'];

export function ProjectsChamber({
  isActive,
  distanceFactor,
  exploded,
}: ChamberViewProps): JSX.Element {
  const chamber = MUCHA_CHAMBERS[3];
  const { palette } = chamber;
  const selectProject = useSpatialStore((s) => s.selectProject);
  const ambientPaused = useSpatialStore((s) => s.ambientPaused);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const depthAttenuation = Math.max(0.35, 1 - distanceFactor * 0.25);

  const posterAccents = [palette.secondary, palette.primary, palette.tertiary, '#5E7C6D'];

  const handleInspectFolio = (project: ProjectItem) => {
    const cardEl = cardRefs.current[project.id];

    const runOpen = () => {
      if (cardEl) {
        cardEl.style.viewTransitionName = '';
      }
      flushSync(() => {
        selectProject(project.id);
      });
    };

    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      try {
        if (cardEl) {
          cardEl.style.viewTransitionName = 'active-project-folio';
        }
        (
          document as Document & {
            startViewTransition: (cb: () => void) => { finished: Promise<void> };
          }
        )
          .startViewTransition(runOpen)
          .finished.finally(() => {
            if (cardEl) {
              cardEl.style.viewTransitionName = '';
            }
          });
        return;
      } catch {
        if (cardEl) {
          cardEl.style.viewTransitionName = '';
        }
      }
    }
    selectProject(project.id);
  };

  return (
    <section
      className={`mucha-chamber-stage${exploded ? ' is-exploded' : ''}`}
      aria-labelledby="chamber-heading-3"
      data-chamber-index="3"
      data-distance={distanceFactor.toFixed(2)}
      style={{
        ...getChamberVars(3),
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
            background: `radial-gradient(ellipse 72% 62% at 50% 42%, rgba(250, 240, 222, 0.96) 0%, ${palette.parchment} 48%, ${palette.parchmentDeep} 100%)`,
            border: `1.5px solid ${palette.gold}70`,
            boxShadow: `inset 0 0 90px rgba(42, 28, 26, 0.14), 0 18px 60px rgba(42, 28, 26, 0.10)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '-20%',
              background: `repeating-conic-gradient(
                from 0deg at 50% 46%,
                ${palette.primary}1a 0deg 5deg,
                transparent 5deg 14deg
              )`,
              maskImage:
                'radial-gradient(circle at 50% 46%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.25) 60%, transparent 84%)',
              WebkitMaskImage:
                'radial-gradient(circle at 50% 46%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.25) 60%, transparent 84%)',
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
        <div style={{ opacity: 0.6 }}>
          <ByzantineHaloSVG
            accentColor={palette.primary}
            secondaryColor={palette.secondary}
            goldColor={palette.gold}
            size="clamp(360px, 48vw, 600px)"
            paused={ambientPaused}
            pulseCount={pulseCount}
            glyphs={['I', 'II', 'III', 'IV', '✦', '❋', '◇', '✧', '✦', '❋', '◇', '✧']}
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
            boxShadow: `0 14px 40px rgba(42, 28, 26, 0.18), 0 0 54px ${palette.glow}`,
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
            width: 'min(1030px, 100%)',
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
            bannerText={`${chamber.roman} · EXPOSITION UNIVERSELLE · ${chamber.chineseTitle}`}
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
                gap: 'clamp(8px, 1.2vh, 12px)',
                padding: 'clamp(2px, 0.7vh, 8px) clamp(4px, 1vw, 12px)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* Header with vivid Exposition Muse Cameo */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '70px',
                    borderRadius: '999px 999px 10px 10px',
                    padding: '2.5px',
                    background: `linear-gradient(155deg, ${palette.goldBright}, ${palette.primary})`,
                    boxShadow: '0 4px 12px rgba(42, 28, 26, 0.18)',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '999px 999px 8px 8px',
                      overflow: 'hidden',
                      border: `1px solid ${palette.ink}`,
                    }}
                  >
                    <img
                      src={chamber.artPath}
                      alt="Alphonse Mucha style allegory of La Grande Exposition Universelle 1900 lifting a stained-glass lantern"
                      loading="eager"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: '50% 18%',
                        display: 'block',
                      }}
                    />
                  </div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <p
                    style={{
                      margin: '0 0 1px',
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      color: palette.primary,
                      textTransform: 'uppercase',
                    }}
                  >
                    1900 GRAND EXPOSITION · SELECTED WORKS
                  </p>
                  <h2
                    id="chamber-heading-3"
                    tabIndex={-1}
                    style={{
                      margin: 0,
                      fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(1.2rem, 2.15vw, 1.78rem)',
                      color: palette.ink,
                      letterSpacing: '0.06em',
                      wordSpacing: '0.2em',
                      outline: 'none',
                    }}
                  >
                    {chamber.frenchTitle}
                  </h2>
                </div>
              </div>

              {/* Four 1900 Exposition Exhibition Poster Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 'clamp(8px, 1.25vw, 14px)',
                }}
              >
                {PROFILE.projects.map((project, idx) => {
                  const accent = posterAccents[idx] ?? palette.primary;
                  return (
                    <article
                      key={project.id}
                      ref={(el) => {
                        cardRefs.current[project.id] = el;
                      }}
                      className="mucha-card mucha-interactive"
                      style={{
                        position: 'relative',
                        background: 'linear-gradient(175deg, rgba(250, 243, 227, 0.96), rgba(224, 204, 176, 0.90))',
                        border: `1.4px solid ${accent}`,
                        borderRadius: '88px 88px 12px 12px',
                        padding: 'clamp(8px, 1.2vh, 12px) clamp(8px, 1vw, 11px) clamp(8px, 1.2vh, 11px)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: '5px',
                        boxShadow: `0 10px 24px rgba(42, 28, 26, 0.12)`,
                        translate: '0px',
                        rotate: '0deg',
                        scale: '1',
                      }}
                    >
                      {/* Roman plate medallion */}
                      <span
                        style={{
                          fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.16em',
                          color: palette.parchment,
                          background: accent,
                          border: `1px solid ${palette.ink}`,
                          padding: '2px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {ROMAN_INDICES[idx] ?? project.index} · {project.index}
                      </span>

                      {/* Engraved Patent Diagram */}
                      <div
                        style={{
                          width: '100%',
                          aspectRatio: '400 / 260',
                          maxHeight: '132px',
                          borderRadius: '10px',
                          background: 'rgba(250, 243, 227, 0.88)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                        }}
                      >
                        <ProjectDiagramSVG
                          type={project.sculptureType}
                          accentColor={accent}
                          goldColor={palette.gold}
                        />
                      </div>

                      <span
                        className="mucha-ribbon-pill"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          color: accent,
                          textTransform: 'uppercase',
                        }}
                      >
                        {project.category}
                      </span>

                      <h3
                        style={{
                          margin: 0,
                          fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(0.78rem, 0.98vw, 0.9rem)',
                          lineHeight: 1.2,
                          letterSpacing: '0.04em',
                          wordSpacing: '0.18em',
                          color: palette.ink,
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.82rem',
                          lineHeight: 1.3,
                          fontWeight: 600,
                          color: palette.inkSoft,
                        }}
                      >
                        {project.summary}
                      </p>

                      {/* Tech stack capsules */}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'center',
                          gap: '3px',
                          marginTop: 'auto',
                          paddingTop: '2px',
                        }}
                      >
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontFamily: "'Cormorant Garamond', Georgia, serif",
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              color: palette.ink,
                              border: `0.9px solid ${accent}80`,
                              background: `${accent}18`,
                              borderRadius: '999px',
                              padding: '1px 7px',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="mucha-seal-btn mucha-gold-foil mucha-interactive"
                        onClick={() => handleInspectFolio(project)}
                        style={{
                          cursor: 'pointer',
                          width: '100%',
                          marginTop: '4px',
                          padding: '7px 12px',
                          borderRadius: '999px',
                          border: `1.2px solid ${palette.ink}`,
                          background: `linear-gradient(135deg, ${palette.goldBright}, ${palette.gold})`,
                          color: palette.ink,
                          fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                          fontSize: '0.64rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          wordSpacing: '0.16em',
                          translate: '0px',
                          rotate: '0deg',
                          scale: '1',
                        }}
                      >
                        INSPECT FOLIO
                      </button>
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
            background: 'rgba(242, 229, 202, 0.94)',
            boxShadow: '0 4px 14px rgba(42, 28, 26, 0.14)',
            fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            wordSpacing: '0.18em',
            color: palette.inkSoft,
          }}
        >
          <span>✿</span>
          <span>
            EXPOSITION {chamber.roman} · {chamber.englishTitle} · PARIS 1900
          </span>
          <span>✿</span>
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
          motif="poppy"
          accentColor={palette.primary}
          secondaryColor={palette.secondary}
          goldColor={palette.gold}
        />
      </div>
    </section>
  );
}
