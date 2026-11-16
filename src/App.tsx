import { Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { AboutStation } from './components/three/stations/AboutStation';
import { ContactStation } from './components/three/stations/ContactStation';
import { OriginStation } from './components/three/stations/OriginStation';
import { ProjectsStation } from './components/three/stations/ProjectsStation';
import { SkillsStation } from './components/three/stations/SkillsStation';
import { CameraAndHudRig } from './components/three/world/CameraAndHudRig';
import { SpatialEnvironment } from './components/three/world/SpatialEnvironment';
import { SpatialLoader3D } from './components/three/world/SpatialLoader3D';
import { PROFILE } from './data/profile';
import { useSpatialStore } from './store/spatialStore';

export function App() {
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rawDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const clampedDelta = Math.max(-140, Math.min(140, rawDelta));
      useSpatialStore.getState().addScrollDelta(clampedDelta * 0.00045);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartYRef.current === null || event.touches.length === 0) return;
      const currentY = event.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      useSpatialStore.getState().addScrollDelta(deltaY * 0.00085);
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const store = useSpatialStore.getState();
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        store.stepStation(1);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        store.stepStation(-1);
      } else if (event.key === 'Escape') {
        store.selectProject(null);
      } else if (['1', '2', '3', '4', '5'].includes(event.key)) {
        store.goToStation(Number(event.key) - 1);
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
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: 45, near: 0.1, far: 145, position: [0, 0.2, 11.2] }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={<SpatialLoader3D />}>
          <SpatialEnvironment />
          <OriginStation />
          <AboutStation />
          <SkillsStation />
          <ProjectsStation />
          <ContactStation />
          <CameraAndHudRig />
        </Suspense>
      </Canvas>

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
