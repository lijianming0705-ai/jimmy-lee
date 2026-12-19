import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { AboutChamber } from '../chambers/AboutChamber';
import { ContactChamber } from '../chambers/ContactChamber';
import { OriginChamber } from '../chambers/OriginChamber';
import { ProjectsChamber } from '../chambers/ProjectsChamber';
import { SkillsChamber } from '../chambers/SkillsChamber';
import { MUCHA_CHAMBERS } from '../../data/profile';
import { STATION_COUNT, useSpatialStore } from '../../store/spatialStore';

interface CameraSample {
  x: number;
  y: number;
  z: number;
  rotY: number;
}

/**
 * Evaluates a C1-continuous Catmull-Rom spline segment between p1 and p2
 * using neighboring control points p0 and p3 so the camera passes through
 * every chamber exactly at integer station positions.
 */
function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function sampleCameraPath(stationPos: number): CameraSample {
  const maxIndex = STATION_COUNT - 1;
  const clamped = Math.max(0, Math.min(maxIndex, stationPos));
  const i = Math.min(maxIndex - 1, Math.floor(clamped));
  const u = clamped - i;

  const p0 = MUCHA_CHAMBERS[Math.max(0, i - 1)];
  const p1 = MUCHA_CHAMBERS[i];
  const p2 = MUCHA_CHAMBERS[Math.min(maxIndex, i + 1)];
  const p3 = MUCHA_CHAMBERS[Math.min(maxIndex, i + 2)];

  return {
    x: catmullRom(p0.worldPosition[0], p1.worldPosition[0], p2.worldPosition[0], p3.worldPosition[0], u),
    y: catmullRom(p0.worldPosition[1], p1.worldPosition[1], p2.worldPosition[1], p3.worldPosition[1], u),
    z: catmullRom(p0.worldPosition[2], p1.worldPosition[2], p2.worldPosition[2], p3.worldPosition[2], u),
    rotY: catmullRom(p0.worldRotateY, p1.worldRotateY, p2.worldRotateY, p3.worldRotateY, u),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function renderChamber(index: number, isActive: boolean, distanceFactor: number, exploded: boolean) {
  const props = { isActive, distanceFactor, exploded };
  switch (index) {
    case 0:
      return <OriginChamber {...props} />;
    case 1:
      return <AboutChamber {...props} />;
    case 2:
      return <SkillsChamber {...props} />;
    case 3:
      return <ProjectsChamber {...props} />;
    case 4:
      return <ContactChamber {...props} />;
    default:
      return null;
  }
}

export function SpatialTheatre3D() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const chamberNodeRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Continuous physics state stored in refs for silky 60fps updates with zero re-render per frame.
  const currentProgressRef = useRef(useSpatialStore.getState().targetProgress);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0 });
  const explodeBlendRef = useRef(useSpatialStore.getState().atelierExplodedView ? 1 : 0);
  const lastBucketRef = useRef<string>('');
  const cruiseHoldRef = useRef(0);

  const activeStation = useSpatialStore((state) => state.activeStation);
  const atelierExplodedView = useSpatialStore((state) => state.atelierExplodedView);

  // Quantized distance state passed down to chambers only when meaningfully shifted.
  const [chamberDistances, setChamberDistances] = useState<number[]>(() =>
    MUCHA_CHAMBERS.map((_, idx) => Math.abs(idx - useSpatialStore.getState().targetProgress * (STATION_COUNT - 1)))
  );

  const activeChamber = MUCHA_CHAMBERS[activeStation] ?? MUCHA_CHAMBERS[0];

  // Smoothly tint the rag-paper backdrop on <body> whenever the active chamber changes,
  // preserving the inline SVG paper fiber noise grain from src/index.css.
  useEffect(() => {
    const prevTransition = document.body.style.transition;
    document.body.style.transition = 'background-color 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
    document.body.style.backgroundColor = activeChamber.palette.parchment;
    return () => {
      document.body.style.transition = prevTransition;
    };
  }, [activeChamber.palette.parchment]);

  // Precompute subtle gilded corridor silhouettes positioned between consecutive arches.
  const corridorArches = useMemo(() => {
    const items: Array<{
      key: string;
      x: number;
      y: number;
      z: number;
      rotY: number;
      gold: string;
      primary: string;
    }> = [];
    for (let i = 0; i < STATION_COUNT - 1; i += 1) {
      const a = MUCHA_CHAMBERS[i];
      const b = MUCHA_CHAMBERS[i + 1];
      for (const fraction of [0.34, 0.67]) {
        const sample = sampleCameraPath(i + fraction);
        items.push({
          key: `corridor-${i}-${fraction}`,
          x: sample.x,
          y: sample.y,
          z: sample.z,
          rotY: sample.rotY,
          gold: fraction < 0.5 ? a.palette.gold : b.palette.gold,
          primary: fraction < 0.5 ? a.palette.primary : b.palette.primary,
        });
      }
    }
    return items;
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        pointerTargetRef.current = { x: 0, y: 0 };
        pointerSmoothRef.current = { x: 0, y: 0 };
      }
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = clamp((event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1, -1, 1);
      const ny = clamp((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1, -1, 1);
      pointerTargetRef.current.x = nx;
      pointerTargetRef.current.y = ny;
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const applyFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.064);
      lastTime = now;

      const store = useSpatialStore.getState();

      // Auto-cruise gently advances along the proscenium gallery when enabled and unpaused.
      if (store.autoCruise && !store.ambientPaused && !store.selectedProjectId && !prefersReducedMotion) {
        const cruiseSpeed = 0.042;
        let next = store.targetProgress + cruiseSpeed * dt;
        if (next >= 1) {
          cruiseHoldRef.current += dt;
          if (cruiseHoldRef.current > 2.2) {
            next = 0;
            cruiseHoldRef.current = 0;
          } else {
            next = 1;
          }
        } else {
          cruiseHoldRef.current = 0;
        }
        store.setTargetProgress(next);
        const nearest = Math.round(next * (STATION_COUNT - 1));
        if (nearest !== store.activeStation) {
          store.setActiveStation(nearest);
        }
      }

      const targetProgress = useSpatialStore.getState().targetProgress;
      const isExploded = useSpatialStore.getState().atelierExplodedView;

      // Damped interpolation (~0.085 at 60fps); instant snap when reduced motion is requested.
      if (prefersReducedMotion) {
        currentProgressRef.current = targetProgress;
        pointerSmoothRef.current.x = 0;
        pointerSmoothRef.current.y = 0;
        explodeBlendRef.current = isExploded ? 1 : 0;
      } else {
        const camDamp = 1 - Math.pow(1 - 0.085, dt * 60);
        const pointerDamp = 1 - Math.pow(1 - 0.09, dt * 60);
        const explodeDamp = 1 - Math.pow(1 - 0.075, dt * 60);

        currentProgressRef.current += (targetProgress - currentProgressRef.current) * camDamp;
        if (Math.abs(targetProgress - currentProgressRef.current) < 0.00015) {
          currentProgressRef.current = targetProgress;
        }

        pointerSmoothRef.current.x += (pointerTargetRef.current.x - pointerSmoothRef.current.x) * pointerDamp;
        pointerSmoothRef.current.y += (pointerTargetRef.current.y - pointerSmoothRef.current.y) * pointerDamp;
        explodeBlendRef.current += ((isExploded ? 1 : 0) - explodeBlendRef.current) * explodeDamp;
      }

      const px = pointerSmoothRef.current.x;
      const py = pointerSmoothRef.current.y;
      const explodeBlend = explodeBlendRef.current;

      // Push pointer coordinates directly to CSS custom properties (zero React re-renders).
      const viewportEl = viewportRef.current;
      if (viewportEl) {
        viewportEl.style.setProperty('--pointer-x', px.toFixed(4));
        viewportEl.style.setProperty('--pointer-y', py.toFixed(4));
      }

      // Compute camera pose along the Catmull-Rom corridor spline.
      const currentStationPos = currentProgressRef.current * (STATION_COUNT - 1);
      const cam = sampleCameraPath(currentStationPos);

      // Gentle camera parallax yaw/pitch plus subtle pull-back when inspecting 3D exploded layers.
      const parallaxYaw = px * (2.6 - explodeBlend * 1.1);
      const parallaxPitch = -py * (1.8 - explodeBlend * 0.6);
      const camPullbackZ = -310 * explodeBlend;
      const camShiftY = 4 * explodeBlend;

      const cameraEl = cameraRef.current;
      if (cameraEl) {
        cameraEl.style.transform =
          `translate3d(0px, ${camShiftY.toFixed(2)}px, ${camPullbackZ.toFixed(2)}px) ` +
          `rotateX(${parallaxPitch.toFixed(3)}deg) ` +
          `rotateY(${(-cam.rotY + parallaxYaw).toFixed(3)}deg) ` +
          `translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, ${(-cam.z).toFixed(2)}px)`;
      }

      // Update per-chamber atmospheric visibility, opacity, blur, and pointer-events directly.
      const nextActive = useSpatialStore.getState().activeStation;
      const nextBuckets: number[] = [];

      for (let i = 0; i < MUCHA_CHAMBERS.length; i += 1) {
        const node = chamberNodeRefs.current[i];
        const signedDelta = i - currentStationPos; // > 0 means ahead (deeper into corridor)
        const distance = Math.abs(signedDelta);
        nextBuckets.push(Math.round(distance * 20) / 20);

        if (!node) continue;

        if (distance > 1.85 || (signedDelta < -0.78 && !isExploded)) {
          node.style.opacity = '0';
          node.style.visibility = 'hidden';
          node.style.pointerEvents = 'none';
          node.style.filter = 'none';
        } else {
          let opacity = 1;
          let blurPx = 0;

          if (signedDelta >= 0) {
            // Ahead in the corridor: keep neighboring arch clearly visible emerging through the mist.
            if (distance <= 0.25) {
              opacity = 1;
              blurPx = 0;
            } else if (distance <= 0.85) {
              const t = (distance - 0.25) / 0.6;
              opacity = 1 - t * 0.42;
              blurPx = t * 1.1;
            } else {
              const t = (distance - 0.85) / 1.0;
              opacity = Math.max(0, 0.58 * (1 - t));
              blurPx = 1.1 + t * 2.8;
            }
          } else {
            // Behind camera as viewer flies *through* this arch: fade cleanly so it never clips lens.
            const t = clamp(distance / 0.78, 0, 1);
            opacity = Math.max(0, 1 - t * t);
            blurPx = t * 2.2;
          }

          node.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
          node.style.opacity = opacity.toFixed(3);
          node.style.pointerEvents = i === nextActive ? 'auto' : 'none';
          node.style.filter = blurPx > 0.15 && !isExploded ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        }
      }

      const bucketSignature = nextBuckets.join('|');
      if (bucketSignature !== lastBucketRef.current) {
        lastBucketRef.current = bucketSignature;
        setChamberDistances(nextBuckets);
      }

      rafId = requestAnimationFrame(applyFrame);
    };

    rafId = requestAnimationFrame(applyFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const viewportStyle: CSSProperties = {
    position: 'fixed',
    inset: 0,
    width: '100%',
    height: '100%',
    zIndex: 1,
    perspective: '1400px',
    perspectiveOrigin: '50% calc(50% - 14px)',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    backgroundImage: `radial-gradient(ellipse 88% 76% at 50% 46%, transparent 28%, ${activeChamber.palette.parchmentDeep}AA 100%)`,
    transition: 'background-image 0.9s ease',
    ['--mucha-parchment' as string]: activeChamber.palette.parchment,
    ['--mucha-gold' as string]: activeChamber.palette.gold,
    ['--mucha-gold-bright' as string]: activeChamber.palette.goldBright,
    ['--mucha-ink' as string]: activeChamber.palette.ink,
    ['--mucha-ink-soft' as string]: activeChamber.palette.inkSoft,
  };

  return (
    <div ref={viewportRef} className="mucha-theatre-viewport" style={viewportStyle}>
      {/* Warm luminous horizon aura softening the Z-corridor vanishing point */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(circle at 50% 44%, ${activeChamber.palette.glow} 0%, transparent 48%),
            radial-gradient(ellipse 100% 45% at 50% 100%, rgba(44, 30, 24, 0.14) 0%, transparent 70%),
            radial-gradient(ellipse 100% 34% at 50% 0%, rgba(44, 30, 24, 0.08) 0%, transparent 68%)
          `,
          transition: 'background 0.9s ease',
        }}
      />

      {/* 3D World Camera Stage */}
      <div
        ref={cameraRef}
        className="mucha-world-camera"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 50% 0px',
          willChange: 'transform',
        }}
      >
        {/* Architectural gilded corridor floor rails & mid-span proscenium arch silhouettes */}
        {corridorArches.map((arch) => (
          <div
            key={arch.key}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 'min(1080px, 86vw)',
              height: 'min(640px, 76vh)',
              transformStyle: 'preserve-3d',
              pointerEvents: 'none',
              transform: `translate3d(calc(-50% + ${arch.x}px), calc(-50% + ${arch.y}px), ${arch.z}px) rotateY(${arch.rotY}deg)`,
            }}
          >
            {/* Delicate Art Nouveau proscenium silhouette arch */}
            <svg
              viewBox="0 0 1000 620"
              preserveAspectRatio="none"
              style={{
                width: '100%',
                height: '100%',
                opacity: atelierExplodedView ? 0.14 : 0.28,
                transition: 'opacity 0.6s ease',
              }}
            >
              <path
                d="M 48 612 L 48 250 C 48 92, 232 22, 500 22 C 768 22, 952 92, 952 250 L 952 612"
                fill="none"
                stroke={arch.gold}
                strokeWidth="1.6"
                strokeDasharray="10 7"
              />
              <path
                d="M 76 612 L 76 262 C 76 122, 246 50, 500 50 C 754 50, 924 122, 924 262 L 924 612"
                fill="none"
                stroke={arch.primary}
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
              <circle cx="500" cy="22" r="8" fill="none" stroke={arch.gold} strokeWidth="1.4" />
              <line x1="20" y1="606" x2="980" y2="606" stroke={arch.gold} strokeWidth="1.1" strokeOpacity="0.55" />
            </svg>
            {/* Perspective floor rail plane connecting arches along the Z axis */}
            <div
              style={{
                position: 'absolute',
                left: '8%',
                right: '8%',
                bottom: '-12px',
                height: '540px',
                transformOrigin: '50% 100%',
                transform: 'rotateX(90deg)',
                borderLeft: `1px solid ${arch.gold}`,
                borderRight: `1px solid ${arch.gold}`,
                background: `linear-gradient(to top, transparent 0%, rgba(200, 157, 84, 0.06) 50%, transparent 100%)`,
                opacity: 0.42,
              }}
            />
          </div>
        ))}

        {/* The Five Alphonse Mucha Spatial Chambers */}
        {MUCHA_CHAMBERS.map((chamber, index) => {
          const isActive = index === activeStation;
          const distanceFactor = chamberDistances[index] ?? Math.abs(index - activeStation);
          const [wx, wy, wz] = chamber.worldPosition;
          const exploded = atelierExplodedView && isActive;

          return (
            <div
              key={chamber.code}
              ref={(el) => {
                chamberNodeRefs.current[index] = el;
              }}
              className="mucha-chamber-node"
              data-chamber-index={index}
              data-active={isActive ? 'true' : 'false'}
              aria-hidden={!isActive}
              inert={!isActive || undefined}
              style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% - 14px)',
                width: 'min(1140px, 90vw)',
                height: 'min(620px, calc(100dvh - 184px))',
                minHeight: '420px',
                transformStyle: 'preserve-3d',
                transform: `translate3d(calc(-50% + ${wx}px), calc(-50% + ${wy}px), ${wz}px) rotateY(${chamber.worldRotateY}deg)`,
                zIndex: isActive ? 10 : Math.max(1, 5 - Math.abs(index - activeStation)),
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
                transition: 'z-index 0s',
              }}
            >
              {renderChamber(index, isActive, distanceFactor, exploded)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
