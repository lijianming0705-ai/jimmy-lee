import { useEffect, useRef } from 'react';
import { ProjectFolioDialog } from './components/chambers/ProjectFolioDialog';
import { GoldDustCanvas } from './components/mucha/GoldDustCanvas';
import { MuchaHudFrame, navigateWithTransition } from './components/theatre/MuchaHudFrame';
import { SpatialTheatre3D } from './components/theatre/SpatialTheatre3D';
import { MUCHA_CHAMBERS, PROFILE } from './data/profile';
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

export function App() {
  const touchStartYRef = useRef<number | null>(null);

  const activeStation = useSpatialStore((state) => state.activeStation);
  const ambientPaused = useSpatialStore((state) => state.ambientPaused);
  const activeChamber = MUCHA_CHAMBERS[activeStation] ?? MUCHA_CHAMBERS[0];

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      const store = useSpatialStore.getState();
      // Let the native <dialog> folio scroll normally when open.
      if (store.selectedProjectId !== null || isEventInsideDialog(event.target)) {
        return;
      }

      event.preventDefault();
      const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const clampedDelta = Math.max(-140, Math.min(140, rawDelta));
      store.addScrollDelta(clampedDelta * 0.00052);
    };

    const handleTouchStart = (event: TouchEvent) => {
      const store = useSpatialStore.getState();
      if (store.selectedProjectId !== null || isEventInsideDialog(event.target)) {
        touchStartYRef.current = null;
        return;
      }
      if (event.touches.length > 0) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      const store = useSpatialStore.getState();
      if (
        store.selectedProjectId !== null ||
        isEventInsideDialog(event.target) ||
        touchStartYRef.current === null ||
        event.touches.length === 0
      ) {
        return;
      }
      const currentY = event.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      store.addScrollDelta(deltaY * 0.00095);
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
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
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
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
          {PROFILE.identity.name} ({PROFILE.identity.fullName}) - {PROFILE.identity.role}
        </h1>
        <p>{PROFILE.identity.tagline}</p>
        <section>
          <h2>About</h2>
          <p>{PROFILE.about.summaryLines.join(' ')}</p>
        </section>
        <section>
          <h2>Experience</h2>
          <ul>
            {PROFILE.experience.map((exp) => (
              <li key={exp.id}>
                {exp.period}: {exp.role} at {exp.organization} - {exp.summary}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Projects</h2>
          <ul>
            {PROFILE.projects.map((proj) => (
              <li key={proj.id}>
                {proj.title} ({proj.category}): {proj.summary}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            Email: {PROFILE.contact.email} | GitHub: {PROFILE.contact.githubUrl}
          </p>
        </section>
      </main>
    </>
  );
}

export default App;
