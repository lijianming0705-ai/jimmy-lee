import { create } from 'zustand';
import { PROFILE } from '../data/profile';
import { detectInitialLocale, getLocaleOption, type Locale } from '../data/i18n';

export const STATION_COUNT = 5;
export type TransitionDirection = 'forward' | 'backward';

const LOCALE_STORAGE_KEY = 'mucha-atelier-locale';

export interface SpatialState {
  locale: Locale;
  targetProgress: number;
  activeStation: number;
  transitionDirection: TransitionDirection;
  autoCruise: boolean;
  atelierExplodedView: boolean;
  ambientPaused: boolean;
  pointerParallax: { x: number; y: number };
  selectedProjectId: string | null;
  activeSkillDomainIndex: number;
  copiedEmail: boolean;
  pulseCount: number;
  lastPulseAt: number;
  setLocale: (locale: Locale) => void;
  setActiveStation: (stationIndex: number) => void;
  setTargetProgress: (progress: number) => void;
  goToStation: (stationIndex: number) => void;
  stepStation: (direction: -1 | 1) => void;
  addScrollDelta: (delta: number) => void;
  toggleAutoCruise: () => void;
  toggleAtelierView: () => void;
  setAtelierView: (enabled: boolean) => void;
  toggleAmbientPaused: () => void;
  setPointerParallax: (x: number, y: number) => void;
  selectProject: (projectId: string | null) => void;
  setActiveSkillDomain: (index: number) => void;
  triggerSignalPulse: () => void;
  copyEmailToClipboard: () => Promise<void>;
}

let copiedTimer: ReturnType<typeof setTimeout> | null = null;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function clampSigned(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

export const useSpatialStore = create<SpatialState>((set, get) => ({
  locale: detectInitialLocale(),
  targetProgress: 0,
  activeStation: 0,
  transitionDirection: 'forward',
  autoCruise: false,
  atelierExplodedView: false,
  ambientPaused: false,
  pointerParallax: { x: 0, y: 0 },
  selectedProjectId: null,
  activeSkillDomainIndex: 0,
  copiedEmail: false,
  pulseCount: 0,
  lastPulseAt: 0,

  setLocale: (locale) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      }
    } catch {
      // Ignore storage access errors in private mode or sandboxed iframes
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getLocaleOption(locale).htmlLang;
    }
    set({ locale });
  },

  setActiveStation: (stationIndex) => {
    const clamped = Math.max(0, Math.min(STATION_COUNT - 1, stationIndex));
    const current = get().activeStation;
    if (current !== clamped) {
      set({
        activeStation: clamped,
        transitionDirection: clamped >= current ? 'forward' : 'backward',
      });
    }
  },

  setTargetProgress: (progress) => {
    const clamped = clamp01(progress);
    const current = get().targetProgress;
    set({
      targetProgress: clamped,
      ...(clamped !== current
        ? { transitionDirection: clamped >= current ? 'forward' : 'backward' }
        : {}),
    });
  },

  goToStation: (stationIndex) => {
    const clamped = Math.max(0, Math.min(STATION_COUNT - 1, stationIndex));
    const transitionDirection: TransitionDirection =
      clamped >= get().activeStation ? 'forward' : 'backward';
    set({
      targetProgress: clamped / (STATION_COUNT - 1),
      activeStation: clamped,
      transitionDirection,
      autoCruise: false,
      selectedProjectId: null,
    });
  },

  stepStation: (direction) => {
    const currentNearest = Math.round(get().targetProgress * (STATION_COUNT - 1));
    const next = Math.max(0, Math.min(STATION_COUNT - 1, currentNearest + direction));
    get().goToStation(next);
  },

  addScrollDelta: (delta) => {
    const nextProgress = clamp01(get().targetProgress + delta);
    const nearest = Math.round(nextProgress * (STATION_COUNT - 1));
    const shouldClearProject = get().selectedProjectId !== null && Math.abs(delta) > 0.008;
    set({
      targetProgress: nextProgress,
      transitionDirection: delta >= 0 ? 'forward' : 'backward',
      autoCruise: false,
      ...(shouldClearProject ? { selectedProjectId: null } : {}),
      activeStation: nearest,
    });
  },

  toggleAutoCruise: () => {
    set((state) => ({
      autoCruise: !state.autoCruise,
      selectedProjectId: null,
    }));
  },

  toggleAtelierView: () => {
    set((state) => ({ atelierExplodedView: !state.atelierExplodedView }));
  },

  setAtelierView: (enabled) => {
    set({ atelierExplodedView: enabled });
  },

  toggleAmbientPaused: () => {
    set((state) => ({ ambientPaused: !state.ambientPaused }));
  },

  setPointerParallax: (x, y) => {
    set({
      pointerParallax: {
        x: clampSigned(x),
        y: clampSigned(y),
      },
    });
  },

  selectProject: (projectId) => {
    set({
      selectedProjectId: projectId,
      autoCruise: false,
    });
  },

  setActiveSkillDomain: (index) => {
    const maxIndex = PROFILE.skillDomains.length - 1;
    const clamped = Math.max(0, Math.min(maxIndex, index));
    set({ activeSkillDomainIndex: clamped });
  },

  triggerSignalPulse: () => {
    set((state) => ({
      pulseCount: state.pulseCount + 1,
      lastPulseAt: performance.now(),
    }));
  },

  copyEmailToClipboard: async () => {
    const email = PROFILE.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Fallback gracefully even if clipboard permissions are restricted
    }

    if (copiedTimer) {
      clearTimeout(copiedTimer);
    }
    set({ copiedEmail: true });
    copiedTimer = setTimeout(() => {
      set({ copiedEmail: false });
    }, 2800);
  },
}));
