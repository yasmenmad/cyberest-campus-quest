export type Lang = 'fr' | 'en';

export interface LText {
  fr: string;
  en: string;
}

export type CharacterId =
  | 'hero-girl'
  | 'hero-boy'
  | 'mentor'
  | 'bit'
  | 'villain-curieux'
  | 'villain-phishko'
  | 'villain-masque'
  | 'villain-horde'
  | 'villain-intrus'
  | 'villain-injecto'
  | 'villain-script'
  | 'villain-chaos'
  | 'villain-ranconix';

export type CharacterMood = 'idle' | 'talk' | 'happy' | 'hurt' | 'victory';

export type ScreenId =
  | 'map'
  | 'island'
  | 'battle'
  | 'minigame'
  | 'flashcards'
  | 'memory'
  | 'cases'
  | 'dashboard'
  | 'exam'
  | 'hero';

export type MiniGameType =
  | 'cia'
  | 'phishing'
  | 'password'
  | 'spoofing'
  | 'ddos'
  | 'network'
  | 'codefix'
  | 'crisis'
  | 'boss-mix';

export interface Question {
  id: string;
  islandId: number;
  concept: LText;
  prompt: LText;
  options: [LText, LText, LText, LText];
  correctIndex: number;
  explanation: LText;
  wrongHint: LText;
  sourceRef: string;
  difficulty: 850 | 1000 | 1200; // Elo rating
  isBonus?: boolean;
}

export interface DialogueChoice {
  label: LText;
  reply: LText;
  mood: CharacterMood;
}

export interface IslandData {
  id: number; // 0..7
  number: number; // 1..8
  name: LText;
  place: LText;
  topics: LText;
  color: string;
  accent: string;
  position: [number, number, number];
  villainId: CharacterId;
  villainName: string;
  villainTitle: LText;
  mentorAnalogy: LText;
  villainTaunt: LText;
  villainDefeat: LText;
  dialogueChoices: DialogueChoice[];
  bitHint: LText;
  miniGames: { type: MiniGameType; title: LText; desc: LText }[];
  chestReward: { coins: number; badgeId: string };
  caseFileId: string;
  sourceSummary: string;
  questions: Question[];
}

export interface CaseFile {
  id: string;
  islandNumber: number;
  title: LText;
  year: string;
  location: LText;
  attackType: LText;
  color: string;
  summary: LText;
  disclosureNote?: LText;
  comicPanels: { title: LText; caption: LText; emoji: string }[];
  timeline: { time: LText; event: LText }[];
  decision: {
    question: LText;
    options: LText[];
    bestIndex: number;
    feedback: LText;
  };
  lesson: LText;
  sourceLabel: string;
  sourceUrl: string;
}

export interface CosmeticItem {
  id: string;
  category: 'outfit' | 'shield' | 'cape' | 'accent';
  name: LText;
  price: number;
  swatch: string;
  desc: LText;
}

export interface BadgeDef {
  id: string;
  name: LText;
  desc: LText;
  emoji: string;
  color: string;
}

export interface LeaderboardEntry {
  name: string;
  xp: number;
  stars: number;
  accuracy: number;
  date: string;
}
