export type VocabularyTheme =
  | "animals"
  | "fruits"
  | "colors"
  | "family"
  | "numbers";

export interface Child {
  id: number;
  name: string;
  avatar: string | null;
  age: number;
}

export interface Pet {
  type: string;
  emoji: string;
  level: number;
  exp: number;
  expToNextLevel: number;
  expPercent: number;
}

export interface DailyTask {
  id: number;
  title: string;
  icon: string;
  completed: boolean;
  target: number;
  current: number;
}

export interface MapTheme {
  id: VocabularyTheme;
  name: string;
  emoji: string;
  color: string;
  unlocked: boolean;
  progress: number;
}

export interface Dashboard {
  child: Child;
  pet: Pet;
  streakDays: number;
  dailyTasks: DailyTask[];
  learningProgress: {
    vocabularyLearned: number;
    vocabularyTotal: number;
    percent: number;
    readingLevel: string;
    speakingLevel: string;
  };
  mapThemes: MapTheme[];
}

export interface Vocabulary {
  id: number;
  word: string;
  phonetic: string | null;
  translation: string;
  theme: VocabularyTheme;
  imageUrl: string | null;
  audioUrl: string | null;
  exampleEn: string | null;
  exampleZh: string | null;
  difficulty: number;
  sortOrder: number;
}

export interface ParentStats {
  child: { id: number; name: string; age: number };
  vocabularyCount: number;
  totalMinutes: number;
  weeklyMinutes: number;
  streakDays: number;
  speakingLevel: { level: string; label: string; stars: number; description: string };
  readingLevel: { level: string; label: string; description: string };
  weeklyActivity: { day: string; minutes: number; index: number }[];
  recentActivity: {
    id: number;
    type: string;
    word: string | null;
    durationSec: number;
    learnedAt: string;
  }[];
}

export interface ReadingBook {
  id: number;
  title: string;
  titleZh: string | null;
  level: "A" | "B" | "C" | "D";
  coverUrl: string | null;
  pageCount: number;
  wordCount: number;
  description: string | null;
  currentPage?: number;
  completed?: boolean;
  progressPercent?: number;
}

export const THEME_INFO: Record<
  VocabularyTheme,
  { name: string; emoji: string; color: string }
> = {
  animals: { name: "动物", emoji: "🦁", color: "#FFB347" },
  fruits: { name: "水果", emoji: "🍎", color: "#FF6B6B" },
  colors: { name: "颜色", emoji: "🌈", color: "#4ECDC4" },
  family: { name: "家庭", emoji: "👨‍👩‍👧", color: "#A78BFA" },
  numbers: { name: "数字", emoji: "🔢", color: "#60A5FA" },
};

export const WORD_EMOJIS: Record<string, string> = {
  cat: "🐱",
  dog: "🐶",
  bird: "🐦",
  fish: "🐟",
  rabbit: "🐰",
  apple: "🍎",
  banana: "🍌",
  orange: "🍊",
  red: "🔴",
  blue: "🔵",
  yellow: "🟡",
  mom: "👩",
  dad: "👨",
  baby: "👶",
  one: "1️⃣",
  two: "2️⃣",
  three: "3️⃣",
};
