import { create } from 'zustand';
import {
  BKTState,
  ConfidenceLevel,
  createInitialBKT,
  isCardDue,
  QuestionMemory,
  reviewFSRS,
  updateBKT,
  updateElo,
} from '../engine/learning';
import { Lang, LeaderboardEntry, ScreenId } from '../data/types';

export interface PlayerProgress {
  lang: Lang;
  heroName: string;
  heroGender: 'girl' | 'boy';
  nightMode: boolean;
  muted: boolean;
  lowGraphics: boolean;
  reducedMotion: boolean;
  tutorialDone: boolean;

  xp: number;
  coins: number;
  elo: number;
  streak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  totalSeconds: number;

  currentIsland: number;
  stars: Record<number, number>; // islandId -> 1..3
  chestsOpened: number[];
  miniGamesCleared: string[]; // `${islandId}-${type}`
  unlockedCases: string[];
  badges: string[];

  equipped: {
    outfit: string;
    shield: string;
    cape: string;
  };
  ownedCosmetics: string[];

  dailyQuest: {
    date: string;
    answered: number;
    target: number;
    claimed: boolean;
  };

  bkt: Record<number, BKTState>;
  memory: Record<string, QuestionMemory>;
  wrongQuestionIds: string[];
  leaderboard: LeaderboardEntry[];
}

interface GameStore extends PlayerProgress {
  screen: ScreenId;
  activeIslandId: number;
  activeMiniGame: string | null;
  toast: { id: number; text: string; tone: 'good' | 'info' | 'bad' } | null;

  setLang: (lang: Lang) => void;
  setScreen: (screen: ScreenId) => void;
  openIsland: (id: number) => void;
  startMiniGame: (islandId: number, type: string) => void;
  setNightMode: (night: boolean) => void;
  toggleMute: () => void;
  setLowGraphics: (low: boolean) => void;
  setReducedMotion: (rm: boolean) => void;
  setHeroGender: (g: 'girl' | 'boy') => void;
  setHeroName: (name: string) => void;
  completeTutorial: () => void;
  addStudySeconds: (sec: number) => void;

  recordAnswer: (params: {
    questionId: string;
    islandId: number;
    questionElo: number;
    isCorrect: boolean;
    confidence: ConfidenceLevel;
    xpBonus?: number;
  }) => { nextElo: number; nextPL: number };

  completeIsland: (islandId: number, stars: number, caseFileId: string, coins: number, badgeId: string) => void;
  markMiniGameCleared: (islandId: number, type: string, coins?: number, xp?: number) => void;
  unlockBadge: (badgeId: string) => void;
  claimDailyQuest: () => void;
  buyOrEquip: (category: 'outfit' | 'shield' | 'cape', id: string, price: number) => boolean;
  saveLeaderboardScore: () => void;
  showToast: (text: string, tone?: 'good' | 'info' | 'bad') => void;
  clearToast: () => void;
  resetAll: () => void;
  getDueQuestionIds: () => string[];
  isIslandUnlocked: (islandId: number) => boolean;
}

const STORAGE_KEY = 'cyberest_v2_state';
const todayStr = () => new Date().toISOString().slice(0, 10);

const defaultBkt = (): Record<number, BKTState> => {
  const map: Record<number, BKTState> = {};
  for (let i = 0; i < 8; i++) map[i] = createInitialBKT();
  return map;
};

const initialData = (): PlayerProgress => ({
  lang: 'fr',
  heroName: 'Gardien ESTK',
  heroGender: 'girl',
  nightMode: false,
  muted: false,
  lowGraphics: false,
  reducedMotion: false,
  tutorialDone: false,

  xp: 0,
  coins: 60,
  elo: 1000,
  streak: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  totalSeconds: 0,

  currentIsland: 0,
  stars: {},
  chestsOpened: [],
  miniGamesCleared: [],
  unlockedCases: ['cnss-2025'], // First case unlocked as teaser for students
  badges: [],

  equipped: {
    outfit: 'outfit-cobalt',
    shield: 'shield-cyan',
    cape: 'cape-coral',
  },
  ownedCosmetics: ['outfit-cobalt', 'shield-cyan', 'cape-coral'],

  dailyQuest: {
    date: todayStr(),
    answered: 0,
    target: 5,
    claimed: false,
  },

  bkt: defaultBkt(),
  memory: {},
  wrongQuestionIds: [],
  leaderboard: [
    { name: 'Riad & Issam', xp: 680, stars: 14, accuracy: 88, date: '2026-12-20' },
    { name: 'Aya & Noura', xp: 820, stars: 18, accuracy: 91, date: '2026-12-22' },
    { name: 'Pr. Pare-Feu', xp: 1200, stars: 24, accuracy: 98, date: '2026-12-25' },
  ],
});

function loadState(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialData();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const base = initialData();
    const dq =
      parsed.dailyQuest && parsed.dailyQuest.date === todayStr()
        ? parsed.dailyQuest
        : base.dailyQuest;
    return {
      ...base,
      ...parsed,
      bkt: { ...base.bkt, ...(parsed.bkt || {}) },
      equipped: { ...base.equipped, ...(parsed.equipped || {}) },
      dailyQuest: dq,
    };
  } catch {
    return initialData();
  }
}

function persist(state: PlayerProgress) {
  try {
    const data: PlayerProgress = {
      lang: state.lang,
      heroName: state.heroName,
      heroGender: state.heroGender,
      nightMode: state.nightMode,
      muted: state.muted,
      lowGraphics: state.lowGraphics,
      reducedMotion: state.reducedMotion,
      tutorialDone: state.tutorialDone,
      xp: state.xp,
      coins: state.coins,
      elo: state.elo,
      streak: state.streak,
      bestStreak: state.bestStreak,
      totalAnswered: state.totalAnswered,
      totalCorrect: state.totalCorrect,
      totalSeconds: state.totalSeconds,
      currentIsland: state.currentIsland,
      stars: state.stars,
      chestsOpened: state.chestsOpened,
      miniGamesCleared: state.miniGamesCleared,
      unlockedCases: state.unlockedCases,
      badges: state.badges,
      equipped: state.equipped,
      ownedCosmetics: state.ownedCosmetics,
      dailyQuest: state.dailyQuest,
      bkt: state.bkt,
      memory: state.memory,
      wrongQuestionIds: state.wrongQuestionIds,
      leaderboard: state.leaderboard,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    // Also mirror asynchronously into IndexedDB for resilient offline PWA storage
    if (typeof indexedDB !== 'undefined') {
      const req = indexedDB.open('cyberest_db', 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('state')) {
          req.result.createObjectStore('state');
        }
      };
      req.onsuccess = () => {
        try {
          const tx = req.result.transaction('state', 'readwrite');
          tx.objectStore('state').put(data, 'player');
        } catch {
          // ignore IDB errors in restricted modes
        }
      };
    }
  } catch {
    // ignore storage quota errors
  }
}

let toastSeq = 0;

export const useGameStore = create<GameStore>((set, get) => ({
  ...loadState(),
  screen: 'map',
  activeIslandId: 0,
  activeMiniGame: null,
  toast: null,

  setLang: (lang) =>
    set((s) => {
      const next = { ...s, lang };
      persist(next);
      return { lang };
    }),

  setScreen: (screen) => set({ screen }),

  openIsland: (id) =>
    set((s) => {
      const next = { ...s, currentIsland: id };
      persist(next);
      return { currentIsland: id, activeIslandId: id, screen: 'island' };
    }),

  startMiniGame: (islandId, type) =>
    set({ activeIslandId: islandId, activeMiniGame: type, screen: 'minigame' }),

  setNightMode: (nightMode) =>
    set((s) => {
      const next = { ...s, nightMode };
      persist(next);
      return { nightMode };
    }),

  toggleMute: () =>
    set((s) => {
      const muted = !s.muted;
      persist({ ...s, muted });
      return { muted };
    }),

  setLowGraphics: (lowGraphics) =>
    set((s) => {
      persist({ ...s, lowGraphics });
      return { lowGraphics };
    }),

  setReducedMotion: (reducedMotion) =>
    set((s) => {
      persist({ ...s, reducedMotion });
      return { reducedMotion };
    }),

  setHeroGender: (heroGender) =>
    set((s) => {
      persist({ ...s, heroGender });
      return { heroGender };
    }),

  setHeroName: (heroName) =>
    set((s) => {
      persist({ ...s, heroName });
      return { heroName };
    }),

  completeTutorial: () =>
    set((s) => {
      const coins = s.tutorialDone ? s.coins : s.coins + 40;
      const xp = s.tutorialDone ? s.xp : s.xp + 50;
      const next = { ...s, tutorialDone: true, coins, xp };
      persist(next);
      return { tutorialDone: true, coins, xp };
    }),

  addStudySeconds: (sec) =>
    set((s) => {
      const totalSeconds = s.totalSeconds + sec;
      if (totalSeconds % 15 === 0) persist({ ...s, totalSeconds });
      return { totalSeconds };
    }),

  recordAnswer: ({ questionId, islandId, questionElo, isCorrect, confidence, xpBonus = 0 }) => {
    const s = get();
    const prevBkt = s.bkt[islandId] ?? createInitialBKT();
    const nextBkt = updateBKT(prevBkt, isCorrect, confidence);
    const nextElo = updateElo(s.elo, questionElo, isCorrect);
    const nextMem = reviewFSRS(s.memory[questionId], isCorrect, confidence);

    const streak = isCorrect ? s.streak + 1 : 0;
    const bestStreak = Math.max(s.bestStreak, streak);
    const xpGain = isCorrect ? 15 + Math.min(streak, 6) * 5 + xpBonus : 3;
    const coinGain = isCorrect ? 6 : 0;

    const wrongSet = new Set(s.wrongQuestionIds);
    if (isCorrect) wrongSet.delete(questionId);
    else wrongSet.add(questionId);

    const badges = new Set(s.badges);
    if (streak >= 5) badges.add('badge-streak');

    const dq =
      s.dailyQuest.date === todayStr()
        ? { ...s.dailyQuest, answered: s.dailyQuest.answered + 1 }
        : { date: todayStr(), answered: 1, target: 5, claimed: false };

    const patch: Partial<PlayerProgress> = {
      bkt: { ...s.bkt, [islandId]: nextBkt },
      memory: { ...s.memory, [questionId]: nextMem },
      elo: nextElo,
      streak,
      bestStreak,
      totalAnswered: s.totalAnswered + 1,
      totalCorrect: s.totalCorrect + (isCorrect ? 1 : 0),
      xp: s.xp + xpGain,
      coins: s.coins + coinGain,
      wrongQuestionIds: Array.from(wrongSet),
      badges: Array.from(badges),
      dailyQuest: dq,
    };

    const next = { ...s, ...patch };
    persist(next);
    set(patch);
    return { nextElo, nextPL: nextBkt.pL };
  },

  completeIsland: (islandId, stars, caseFileId, coins, badgeId) => {
    const s = get();
    const prevStars = s.stars[islandId] ?? 0;
    const nextStars = { ...s.stars, [islandId]: Math.max(prevStars, stars) };
    const opened = s.chestsOpened.includes(islandId);
    const chestsOpened = opened ? s.chestsOpened : [...s.chestsOpened, islandId];
    const unlockedCases = s.unlockedCases.includes(caseFileId)
      ? s.unlockedCases
      : [...s.unlockedCases, caseFileId];
    const badges = s.badges.includes(badgeId) ? s.badges : [...s.badges, badgeId];
    const rewardCoins = opened ? 20 : coins;
    const rewardXp = opened ? 35 : 90;

    const patch: Partial<PlayerProgress> = {
      stars: nextStars,
      chestsOpened,
      unlockedCases,
      badges,
      coins: s.coins + rewardCoins,
      xp: s.xp + rewardXp,
    };
    persist({ ...s, ...patch });
    set(patch);
  },

  markMiniGameCleared: (islandId, type, coins = 35, xp = 55) => {
    const s = get();
    const key = `${islandId}-${type}`;
    const already = s.miniGamesCleared.includes(key);
    const miniGamesCleared = already ? s.miniGamesCleared : [...s.miniGamesCleared, key];
    const patch: Partial<PlayerProgress> = {
      miniGamesCleared,
      coins: s.coins + (already ? 10 : coins),
      xp: s.xp + (already ? 20 : xp),
    };
    persist({ ...s, ...patch });
    set(patch);
  },

  unlockBadge: (badgeId) => {
    const s = get();
    if (s.badges.includes(badgeId)) return;
    const badges = [...s.badges, badgeId];
    persist({ ...s, badges });
    set({ badges });
  },

  claimDailyQuest: () => {
    const s = get();
    if (s.dailyQuest.claimed || s.dailyQuest.answered < s.dailyQuest.target) return;
    const patch: Partial<PlayerProgress> = {
      dailyQuest: { ...s.dailyQuest, claimed: true },
      coins: s.coins + 80,
      xp: s.xp + 120,
    };
    persist({ ...s, ...patch });
    set(patch);
  },

  buyOrEquip: (category, id, price) => {
    const s = get();
    if (s.ownedCosmetics.includes(id)) {
      const equipped = { ...s.equipped, [category]: id };
      persist({ ...s, equipped });
      set({ equipped });
      return true;
    }
    if (s.coins < price) return false;
    const ownedCosmetics = [...s.ownedCosmetics, id];
    const equipped = { ...s.equipped, [category]: id };
    const coins = s.coins - price;
    persist({ ...s, ownedCosmetics, equipped, coins });
    set({ ownedCosmetics, equipped, coins });
    return true;
  },

  saveLeaderboardScore: () => {
    const s = get();
    const totalStars = Object.values(s.stars).reduce((a, b) => a + b, 0);
    const acc = s.totalAnswered ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : 0;
    const entry: LeaderboardEntry = {
      name: s.heroName.trim() || 'Gardien ESTK',
      xp: s.xp,
      stars: totalStars,
      accuracy: acc,
      date: todayStr(),
    };
    const filtered = s.leaderboard.filter((e) => e.name !== entry.name);
    const leaderboard = [...filtered, entry]
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 8);
    persist({ ...s, leaderboard });
    set({ leaderboard });
  },

  showToast: (text, tone = 'info') => {
    toastSeq++;
    const id = toastSeq;
    set({ toast: { id, text, tone } });
    window.setTimeout(() => {
      if (get().toast?.id === id) set({ toast: null });
    }, 3200);
  },

  clearToast: () => set({ toast: null }),

  resetAll: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ ...initialData(), screen: 'map', activeIslandId: 0, activeMiniGame: null });
  },

  getDueQuestionIds: () => {
    const s = get();
    const ids = new Set<string>(s.wrongQuestionIds);
    Object.entries(s.memory).forEach(([qId, mem]) => {
      if (isCardDue(mem)) ids.add(qId);
    });
    return Array.from(ids);
  },

  // Let players progress naturally while still unlocking Island 1 & Island 2 (vertical slice!) immediately
  isIslandUnlocked: (islandId) => {
    if (islandId <= 1) return true;
    const s = get();
    return Boolean(s.stars[islandId - 1]);
  },
}));
