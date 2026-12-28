import { Card, createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';

export type ConfidenceLevel = 1 | 2 | 3; // 1 = guessed, 2 = unsure, 3 = confident

export interface BKTState {
  pL: number; // probability of mastery [0, 1]
  attempts: number;
  correct: number;
  highConfErrors: number;
}

export interface QuestionMemory {
  card: Card;
  reps: number;
  lapses: number;
  lastCorrect: boolean;
  lastAnsweredAt: number;
}

// Interpretable BKT defaults documented in MODEL.md
export const BKT_PARAMS = {
  pL0: 0.25,
  pT: 0.18,
  pG: 0.20,
  pS: 0.10,
};

export function createInitialBKT(): BKTState {
  return { pL: BKT_PARAMS.pL0, attempts: 0, correct: 0, highConfErrors: 0 };
}

export function updateBKT(
  prev: BKTState,
  isCorrect: boolean,
  confidence: ConfidenceLevel
): BKTState {
  const { pT, pS } = BKT_PARAMS;
  // Slightly lower guess probability when the learner reports high confidence
  const pG = confidence === 3 ? 0.10 : confidence === 2 ? 0.18 : 0.28;
  const pL = prev.pL;

  const pLGivenObs = isCorrect
    ? (pL * (1 - pS)) / (pL * (1 - pS) + (1 - pL) * pG)
    : (pL * pS) / (pL * pS + (1 - pL) * (1 - pG));

  const nextPL = Math.min(0.99, Math.max(0.02, pLGivenObs + (1 - pLGivenObs) * pT));

  return {
    pL: nextPL,
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    highConfErrors: prev.highConfErrors + (!isCorrect && confidence === 3 ? 1 : 0),
  };
}

// Elo-style adaptive difficulty matching
export const ELO_K = 28;

export function updateElo(playerElo: number, questionElo: number, isCorrect: boolean): number {
  const expected = 1 / (1 + Math.pow(10, (questionElo - playerElo) / 400));
  const score = isCorrect ? 1 : 0;
  return Math.round(Math.max(600, Math.min(1800, playerElo + ELO_K * (score - expected))));
}

// ts-fsrs scheduler instance
const scheduler = fsrs(generatorParameters({ enable_fuzz: false }));

export function deserializeCard(raw?: Partial<Card> & { due?: string | Date; last_review?: string | Date }): Card {
  if (!raw || !raw.due) return createEmptyCard(new Date());
  return {
    ...createEmptyCard(new Date()),
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  } as Card;
}

export function reviewFSRS(
  prevMem: QuestionMemory | undefined,
  isCorrect: boolean,
  confidence: ConfidenceLevel
): QuestionMemory {
  const now = new Date();
  const baseCard = prevMem ? deserializeCard(prevMem.card) : createEmptyCard(now);

  let rating: Rating = Rating.Good;
  if (!isCorrect) {
    rating = Rating.Again;
  } else if (confidence === 1) {
    rating = Rating.Hard;
  } else if (confidence === 2) {
    rating = Rating.Good;
  } else {
    rating = Rating.Easy;
  }

  const record = scheduler.repeat(baseCard, now)[rating as Exclude<Rating, Rating.Manual>];
  const nextCard = record.card;

  return {
    card: nextCard,
    reps: (prevMem?.reps ?? 0) + 1,
    lapses: (prevMem?.lapses ?? 0) + (isCorrect ? 0 : 1),
    lastCorrect: isCorrect,
    lastAnsweredAt: now.getTime(),
  };
}

export function isCardDue(mem: QuestionMemory | undefined): boolean {
  if (!mem) return false;
  return new Date(mem.card.due).getTime() <= Date.now();
}
