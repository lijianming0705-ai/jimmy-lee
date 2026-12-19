import { useEffect, useRef, type JSX } from 'react';
import { MUCHA_CHAMBERS } from '../../data/profile';
import { getLocalizedContent } from '../../data/i18n';
import { useSpatialStore } from '../../store/spatialStore';
import { ProjectDiagramSVG } from '../mucha/ProjectDiagramSVG';

const FOLIO_MOBILE_CSS = `
@media (max-width: 600px) {
  .mucha-folio-inner {
    padding: 16px 14px !important;
    gap: 12px !important;
  }
  .mucha-folio-close {
    width: 44px !important;
    height: 44px !important;
  }
  .mucha-folio-hero {
    grid-template-columns: 1fr !important;
    gap: 12px !important;
  }
}
@media (max-width: 520px) {
  .mucha-folio-gh {
    width: 100% !important;
    justify-content: center !important;
    min-height: 44px !important;
    box-sizing: border-box !important;
  }
}
`;

export function ProjectFolioDialog(): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const locale = useSpatialStore((s) => s.locale);
  const selectedProjectId = useSpatialStore((s) => s.selectedProjectId);
  const selectProject = useSpatialStore((s) => s.selectProject);
  const t = getLocalizedContent(locale);
  const isCjk = locale !== 'en';
  const displayWordSpacing = isCjk ? '0.06em' : '0.18em';

  const project =
    t.profile.projects.find((item) => item.id === selectedProjectId) ?? null;
  const palette = MUCHA_CHAMBERS[3].palette;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      if (useSpatialStore.getState().selectedProjectId !== null) {
        selectProject(null);
      }
    };

    dialog.addEventListener('close', handleClose);

    const supportsClosedBy =
      typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;

    let pointerDownOutside = false;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pointerDownOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pointerDownOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      }
    };
  }, [selectProject]);

  const closedByAttr = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      {...closedByAttr}
      className="mucha-folio-dialog"
      aria-labelledby="folio-dialog-title"
    >
      <style>{FOLIO_MOBILE_CSS}</style>
      {project && (
        <div
          className="mucha-folio-inner"
          style={{
            viewTransitionName: 'active-project-folio',
            position: 'relative',
            padding: 'clamp(20px, 3vh, 30px) clamp(20px, 3vw, 34px)',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {/* Decorative corner hairline */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '10px',
              border: `0.9px solid ${palette.gold}80`,
              borderRadius: '18px',
              pointerEvents: 'none',
            }}
          />

          {/* Header & Close Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '12px',
              position: 'relative',
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: 'var(--mucha-font-display)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: isCjk ? '0.08em' : '0.16em',
                    background: palette.primary,
                    color: palette.parchment,
                    padding: '2px 11px',
                    borderRadius: '999px',
                    border: `1px solid ${palette.ink}`,
                  }}
                >
                  {t.folio.platePrefix} {project.index}
                </span>
                <span
                  className="mucha-ribbon-pill"
                  style={{
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: isCjk ? '0.08em' : '0.14em',
                    color: palette.secondary,
                    textTransform: 'uppercase',
                  }}
                >
                  {project.category}
                </span>
              </div>
              <h2
                id="folio-dialog-title"
                style={{
                  margin: '6px 0 0',
                  fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(1.32rem, 2.4vw, 1.96rem)',
                  color: palette.ink,
                  letterSpacing: '0.06em',
                  wordSpacing: '0.18em',
                }}
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              aria-label={t.folio.closeAria}
              onClick={() => dialogRef.current?.close()}
              className="mucha-seal-btn mucha-interactive mucha-folio-close"
              style={{
                cursor: 'pointer',
                width: '40px',
                height: '40px',
                padding: 0,
                borderRadius: '50%',
                border: `1.5px solid ${palette.ink}`,
                background: `linear-gradient(135deg, ${palette.goldBright}, ${palette.gold})`,
                color: palette.ink,
                fontFamily: 'var(--mucha-font-serif)',
                fontSize: '1.2rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                translate: '0px',
                rotate: '0deg',
                scale: '1',
              }}
            >
              ✕
            </button>
          </div>

          {/* Engraved Plate Diagram + Summary */}
          <div
            className="mucha-folio-hero"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '18px',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '400 / 260',
                maxHeight: '220px',
                borderRadius: '14px',
                background: 'rgba(250, 243, 227, 0.94)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxSizing: 'border-box',
                overflow: 'hidden',
              }}
            >
              <ProjectDiagramSVG
                type={project.sculptureType}
                accentColor={palette.primary}
                goldColor={palette.gold}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--mucha-font-serif)',
                  fontSize: 'clamp(1.02rem, 1.35vw, 1.18rem)',
                  lineHeight: 1.5,
                  fontWeight: 600,
                  color: palette.ink,
                }}
              >
                {project.summary}
              </p>

              {/* Gilded Metric Plaques */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    style={{
                      fontFamily: "'Cinzel Decorative', 'Cormorant Garamond', Georgia, serif",
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'none',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: `linear-gradient(135deg, ${palette.goldBright}44, ${palette.gold}28)`,
                      border: `1px solid ${palette.gold}`,
                      color: palette.ink,
                    }}
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Illuminated Architecture Notes */}
          <div
            style={{
              position: 'relative',
              background: 'rgba(250, 243, 227, 0.88)',
              border: `1px solid ${palette.gold}99`,
              borderRadius: '14px',
              padding: '14px 18px',
            }}
          >
            <h3
              style={{
                margin: '0 0 8px',
                fontFamily: 'var(--mucha-font-display)',
                fontSize: '0.82rem',
                letterSpacing: isCjk ? '0.08em' : '0.14em',
                wordSpacing: displayWordSpacing,
                color: palette.inkSoft,
              }}
            >
              {t.folio.notesHeading}
            </h3>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
              }}
            >
              {project.architectureNotes.map((note) => (
                <li
                  key={note}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '9px',
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '1rem',
                    lineHeight: 1.44,
                    fontWeight: 600,
                    color: palette.ink,
                  }}
                >
                  <span aria-hidden="true" style={{ color: palette.primary, flexShrink: 0 }}>
                    ✦
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack + GitHub Action */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              position: 'relative',
              paddingTop: '4px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="mucha-ribbon-pill"
                  style={{
                    fontFamily: 'var(--mucha-font-serif)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    padding: '3px 11px',
                    borderRadius: '999px',
                    border: `1px solid ${palette.secondary}88`,
                    background: `${palette.secondary}1a`,
                    color: palette.ink,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mucha-seal-btn mucha-gold-foil mucha-interactive mucha-folio-gh"
              style={{
                textDecoration: 'none',
                padding: '10px 22px',
                borderRadius: '999px',
                border: `1.5px solid ${palette.ink}`,
                background: `linear-gradient(135deg, ${palette.goldBright}, ${palette.gold})`,
                color: palette.ink,
                fontFamily: 'var(--mucha-font-display)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: isCjk ? '0.08em' : '0.12em',
                wordSpacing: displayWordSpacing,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                translate: '0px',
                rotate: '0deg',
                scale: '1',
              }}
            >
              <span>{t.folio.viewSourceCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
