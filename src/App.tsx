import { useEffect, useRef } from 'react';
import { ProjectFolioDialog } from './components/chambers/ProjectFolioDialog';
import { GoldDustCanvas } from './components/mucha/GoldDustCanvas';
import { MuchaHudFrame, navigateWithTransition } from './components/theatre/MuchaHudFrame';
import { SpatialTheatre3D } from './components/theatre/SpatialTheatre3D';
import { getLocalizedContent } from './data/i18n';
import { MUCHA_CHAMBERS } from './data/profile';
import { STATION_COUNT, useSpatialStore } from './store/spatialStore';

function isEventInsideDialog(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest('dialog') !== null;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

interface TouchGestureState {
  startX: number;
  startY: number;
  lastY: number;
  axis: 'undecided' | 'horizontal' | 'vertical';
  swipedStation: boolean;
  usedVerticalScrub: boolean;
  scrollEl: HTMLElement | null;
  startedAtTop: boolean;
  startedAtBottom: boolean;
}

export function App() {
  const touchRef = useRef<TouchGestureState | null>(null);

  const locale = useSpatialStore((state) => state.locale);
  const activeStation = useSpatialStore((state) => state.activeStation);
  const ambientPaused = useSpatialStore((state) => state.ambientPaused);

  const t = getLocalizedContent(locale);
  const activeChamber = MUCHA_CHAMBERS[activeStation] ?? MUCHA_CHAMBERS[0];

  // Keep <html lang>, document title, and meta description synced with the active locale.
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta instanceof HTMLMetaElement) {
      descMeta.content = t.meta.description;
    }
  }, [t.htmlLang, t.meta.description, t.meta.title]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      const store = useSpatialStore.getState();
      // Let the native <dialog> folio scroll normally when open.
      if (store.selectedProjectId !== null || isEventInsideDialog(event.target)) {
        return;
      }

      // Let inner scrollable mobile chamber panels scroll vertically when overflowing.
      if (event.target instanceof Element) {
        const scrollEl = event.target.closest('[data-chamber-scroll="true"]') as HTMLElement | null;
        if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 4 && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          const atTop = scrollEl.scrollTop <= 1 && event.deltaY < 0;
          const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 1 && event.deltaY > 0;
          if (!atTop && !atBottom) {
            return;
          }
        }
      }

      event.preventDefault();
      const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const clampedDelta = Math.max(-140, Math.min(140, rawDelta));
      store.addScrollDelta(clampedDelta * 0.00052);
    };

    const handleTouchStart = (event: TouchEvent) => {
      const store = useSpatialStore.getState();
      if (store.selectedProjectId !== null || isEventInsideDialog(event.target) || event.touches.length !== 1) {
        touchRef.current = null;
        return;
      }

      const touch = event.touches[0];
      const scrollEl =
        event.target instanceof Element
          ? (event.target.closest('[data-chamber-scroll="true"]') as HTMLElement | null)
          : null;

      touchRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        lastY: touch.clientY,
        axis: 'undecided',
        swipedStation: false,
        usedVerticalScrub: false,
        scrollEl,
        startedAtTop: !scrollEl || scrollEl.scrollTop <= 2,
        startedAtBottom: !scrollEl || scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 2,
      };
    };

    const handleTouchMove = (event: TouchEvent) => {
      const g = touchRef.current;
      const store = useSpatialStore.getState();
      if (!g || store.selectedProjectId !== null || isEventInsideDialog(event.target) || event.touches.length !== 1) {
        return;
      }

      const touch = event.touches[0];
      const dx = touch.clientX - g.startX;
      const dy = touch.clientY - g.startY;
      const stepY = g.lastY - touch.clientY;
      g.lastY = touch.clientY;

      if (g.axis === 'undecided' && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
        g.axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'horizontal' : 'vertical';
      }

      if (g.axis === 'horizontal') {
        if (!g.swipedStation && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          g.swipedStation = true;
          navigateWithTransition(store.activeStation + (dx < 0 ? 1 : -1));
        }
        return;
      }

      if (g.axis === 'vertical') {
        const hasOverflow = g.scrollEl !== null && g.scrollEl.scrollHeight > g.scrollEl.clientHeight + 4;
        if (hasOverflow) {
          // Allow native vertical scrolling inside the chamber body; only switch at overscroll edges.
          if (!g.swipedStation && g.startedAtTop && dy > 64) {
            g.swipedStation = true;
            navigateWithTransition(store.activeStation - 1);
          } else if (!g.swipedStation && g.startedAtBottom && dy < -64) {
            g.swipedStation = true;
            navigateWithTransition(store.activeStation + 1);
          }
        } else {
          g.usedVerticalScrub = true;
          store.addScrollDelta(stepY * 0.00095);
        }
      }
    };

    const handleTouchEnd = () => {
      const g = touchRef.current;
      touchRef.current = null;
      if (g && g.usedVerticalScrub && !g.swipedStation) {
        const store = useSpatialStore.getState();
        const nearest = Math.round(store.targetProgress * (STATION_COUNT - 1));
        store.goToStation(nearest);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableElement(event.target)) return;

      const store = useSpatialStore.getState();

      if (event.key === 'Escape') {
        // Native <dialog> handles Escape itself; ensure store stays in sync if needed.
        if (store.selectedProjectId !== null) {
          store.selectProject(null);
        }
        return;
      }

      // When a folio dialog is open, pause background spatial navigation shortcuts.
      if (store.selectedProjectId !== null) {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        const nearest = Math.round(store.targetProgress * (STATION_COUNT - 1));
        navigateWithTransition(nearest + 1);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        const nearest = Math.round(store.targetProgress * (STATION_COUNT - 1));
        navigateWithTransition(nearest - 1);
      } else if (['1', '2', '3', '4', '5'].includes(event.key)) {
        event.preventDefault();
        navigateWithTransition(Number(event.key) - 1);
      } else if (event.key === 'l' || event.key === 'L') {
        event.preventDefault();
        store.toggleAtelierView();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <GoldDustCanvas
        paused={ambientPaused}
        goldColor={activeChamber.palette.gold}
        accentColor={activeChamber.palette.primary}
      />

      <SpatialTheatre3D />

      <MuchaHudFrame />

      <ProjectFolioDialog />

      {/* Visually-hidden semantic accessibility & SEO summary */}
      <main className="sr-only">
        <h1>
          {t.profile.identity.name} ({t.profile.identity.fullName}) - {t.profile.identity.role}
        </h1>
        <p>{t.profile.identity.tagline}</p>
        <section>
          <h2>{t.srOnly.aboutHeading}</h2>
          <p>{t.profile.about.summaryLines.join(' ')}</p>
        </section>
        <section>
          <h2>{t.srOnly.experienceHeading}</h2>
          <ul>
            {t.profile.experience.map((exp) => (
              <li key={exp.id}>
                {exp.period}: {exp.role} {t.srOnly.atLabel} {exp.organization} - {exp.summary}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t.srOnly.projectsHeading}</h2>
          <ul>
            {t.profile.projects.map((proj) => (
              <li key={proj.id}>
                {proj.title} ({proj.category}): {proj.summary}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t.srOnly.contactHeading}</h2>
          <p>
            {t.srOnly.emailLabel}: {t.profile.contact.email} | {t.srOnly.githubLabel}: {t.profile.contact.githubUrl}
          </p>
        </section>
      </main>
    </>
  );
}

export default App;
