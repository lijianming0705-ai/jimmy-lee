import { create } from 'zustand';
import { PROFILE } from '../data/profile';

export const STATION_COUNT = 5;

interface SpatialState {
  targetProgress: number;
  activeStation: number;
  autoCruise: boolean;
  selectedProjectId: string | null;
  activeSkillDomainIndex: number;
  copiedEmail: boolean;
  pulseCount: number;
  lastPulseAt: number;
  setActiveStation: (stationIndex: number) => void;
  setTargetProgress: (progress: number) => void;
  goToStation: (stationIndex: number) => void;
  stepStation: (direction: -1 | 1) => void;
  addScrollDelta: (delta: number) => void;
  toggleAutoCruise: () => void;
  selectProject: (projectId: string | null) => void;
  setActiveSkillDomain: (index: number) => void;
  triggerSignalPulse: () => void;
  copyEmailToClipboard: () => Promise<void>;
}

let copiedTimer: ReturnType<typeof setTimeout> | null = null;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export const useSpatialStore = create<SpatialState>((set, get) => ({
  targetProgress: 0,
  activeStation: 0,
  autoCruise: false,
  selectedProjectId: null,
  activeSkillDomainIndex: 0,
  copiedEmail: false,
  pulseCount: 0,
  lastPulseAt: 0,

  setActiveStation: (stationIndex) => {
    const clamped = Math.max(0, Math.min(STATION_COUNT - 1, stationIndex));
    if (get().activeStation !== clamped) {
      set({ activeStation: clamped });
    }
  },

  setTargetProgress: (progress) => {
    set({ targetProgress: clamp01(progress) });
  },

  goToStation: (stationIndex) => {
    const clamped = Math.max(0, Math.min(STATION_COUNT - 1, stationIndex));
    set({
      targetProgress: clamped / (STATION_COUNT - 1),
      activeStation: clamped,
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
