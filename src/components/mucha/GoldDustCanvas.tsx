import { useEffect, useRef } from 'react';

export interface GoldDustCanvasProps {
  paused?: boolean;
  goldColor?: string;
  accentColor?: string;
}

type RgbTuple = [number, number, number];

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
  angle: number;
  spin: number;
  kind: 'mote' | 'leaf' | 'glint';
  colorSlot: 0 | 1 | 2;
}

const VELLUM_RGB: RgbTuple = [245, 229, 192];

function hexToRgb(hex: string, fallback: RgbTuple): RgbTuple {
  const cleaned = hex.trim().replace('#', '');
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  }
  if (cleaned.length === 6) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  }
  return fallback;
}

function createMotes(count: number, width: number, height: number): DustMote[] {
  const motes: DustMote[] = [];
  for (let i = 0; i < count; i++) {
    const roll = Math.random();
    const kind: DustMote['kind'] = roll < 0.56 ? 'mote' : roll < 0.84 ? 'leaf' : 'glint';
    motes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.45) * (kind === 'leaf' ? 0.18 : 0.12),
      vy: -(0.06 + Math.random() * (kind === 'mote' ? 0.16 : 0.11)),
      radius:
        kind === 'leaf'
          ? 1.8 + Math.random() * 2.4
          : kind === 'glint'
            ? 1.6 + Math.random() * 2.2
            : 0.7 + Math.random() * 1.4,
      opacity:
        kind === 'leaf'
          ? 0.24 + Math.random() * 0.28
          : kind === 'glint'
            ? 0.2 + Math.random() * 0.3
            : 0.14 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.016,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.014,
      kind,
      colorSlot: (i % 3) as 0 | 1 | 2,
    });
  }
  return motes;
}

export function GoldDustCanvas({
  paused = false,
  goldColor = '#C89D54',
  accentColor = '#E0A890',
}: GoldDustCanvasProps): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rgbRef = useRef<[RgbTuple, RgbTuple, RgbTuple]>([
    hexToRgb(goldColor, [200, 157, 84]),
    VELLUM_RGB,
    hexToRgb(accentColor, [224, 168, 144]),
  ]);

  useEffect(() => {
    rgbRef.current = [
      hexToRgb(goldColor, [200, 157, 84]),
      VELLUM_RGB,
      hexToRgb(accentColor, [224, 168, 144]),
    ];
  }, [goldColor, accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    let tabHidden = document.hidden;
    let rafId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let motes: DustMote[] = createMotes(width < 768 ? 22 : 42, width, height);
    let tick = 0;

    const drawFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const palette = rgbRef.current;

      if (advance) {
        tick += 1;
      }

      for (const m of motes) {
        if (advance) {
          m.x += m.vx + Math.sin(tick * 0.008 + m.phase) * 0.14;
          m.y += m.vy;
          m.angle += m.spin;
          m.phase += m.speed;

          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
        }

        const shimmer = 0.65 + 0.35 * Math.sin(m.phase);
        const alpha = m.opacity * shimmer;
        const [r, g, b] = palette[m.colorSlot];

        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.angle);

        if (m.kind === 'leaf') {
          const w = m.radius * 1.35;
          const h = m.radius * 0.52 * (0.45 + 0.55 * Math.abs(Math.cos(m.phase * 0.7)));
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, -h);
          ctx.quadraticCurveTo(w, -h * 0.25, w * 0.85, h * 0.15);
          ctx.quadraticCurveTo(0, h * 1.2, -w * 0.85, h * 0.15);
          ctx.quadraticCurveTo(-w, -h * 0.25, 0, -h);
          ctx.closePath();
          ctx.fill();
        } else if (m.kind === 'glint') {
          const s = m.radius * (0.8 + 0.25 * shimmer);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.92).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.6);
          ctx.quadraticCurveTo(s * 0.2, -s * 0.2, s * 1.6, 0);
          ctx.quadraticCurveTo(s * 0.2, s * 0.2, 0, s * 1.6);
          ctx.quadraticCurveTo(-s * 0.2, s * 0.2, -s * 1.6, 0);
          ctx.quadraticCurveTo(-s * 0.2, -s * 0.2, 0, -s * 1.6);
          ctx.closePath();
          ctx.fill();
        } else {
          // Layered flat arcs replace per-frame radial gradients to eliminate GC churn
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, m.radius * 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, m.radius * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const targetCount = isMobile ? 22 : 42;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length !== targetCount) {
        motes = createMotes(targetCount, width, height);
      } else {
        for (const m of motes) {
          if (m.x > width) m.x = Math.random() * width;
          if (m.y > height) m.y = Math.random() * height;
        }
      }
      drawFrame(false);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const loop = () => {
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    };

    const syncAnimation = () => {
      stopLoop();
      if (paused || reducedMotion || tabHidden) {
        drawFrame(false);
      } else {
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncAnimation();
    };

    const handleVisibilityChange = () => {
      tabHidden = document.hidden;
      syncAnimation();
    };

    resize();
    syncAnimation();
    window.addEventListener('resize', resize);
    mediaQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="mucha-gold-dust-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
}
