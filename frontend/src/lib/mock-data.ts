import type { Dashboard, ParentStats, Vocabulary, ReadingBook } from "./types";

export const mockDashboard: Dashboard = {
  child: { id: 1, name: "小明", avatar: null, age: 5 },
  pet: { type: "bunny", emoji: "🐰", level: 3, exp: 240, expToNextLevel: 300, expPercent: 80 },
  streakDays: 7,
  dailyTasks: [
    { id: 1, title: "学习 3 个新单词", icon: "📚", completed: false, target: 3, current: 1 },
    { id: 2, title: "跟读练习 2 次", icon: "🎤", completed: true, target: 2, current: 2 },
    { id: 3, title: "阅读 1 本绘本", icon: "📖", completed: false, target: 1, current: 0 },
  ],
  learningProgress: {
    vocabularyLearned: 2,
    vocabularyTotal: 18,
    percent: 11,
    readingLevel: "B",
    speakingLevel: "elementary",
  },
  mapThemes: [
    { id: "animals", name: "动物", emoji: "🦁", color: "#FFB347", unlocked: true, progress: 40 },
    { id: "fruits", name: "水果", emoji: "🍎", color: "#FF6B6B", unlocked: true, progress: 20 },
    { id: "colors", name: "颜色", emoji: "🌈", color: "#4ECDC4", unlocked: true, progress: 30 },
    { id: "family", name: "家庭", emoji: "👨‍👩‍👧", color: "#A78BFA", unlocked: true, progress: 10 },
    { id: "numbers", name: "数字", emoji: "🔢", color: "#60A5FA", unlocked: false, progress: 0 },
  ],
};

export const mockVocabulary: Vocabulary[] = [
  { id: 1, word: "cat", phonetic: "/kæt/", translation: "猫", theme: "animals", imageUrl: null, audioUrl: null, exampleEn: "The cat is sleeping.", exampleZh: "猫咪在睡觉。", difficulty: 1, sortOrder: 1 },
  { id: 2, word: "dog", phonetic: "/dɒɡ/", translation: "狗", theme: "animals", imageUrl: null, audioUrl: null, exampleEn: "I have a dog.", exampleZh: "我有一只狗。", difficulty: 1, sortOrder: 2 },
  { id: 3, word: "bird", phonetic: "/bɜːd/", translation: "鸟", theme: "animals", imageUrl: null, audioUrl: null, exampleEn: "The bird can fly.", exampleZh: "鸟儿会飞。", difficulty: 1, sortOrder: 3 },
  { id: 4, word: "apple", phonetic: "/ˈæpl/", translation: "苹果", theme: "fruits", imageUrl: null, audioUrl: null, exampleEn: "I like apples.", exampleZh: "我喜欢苹果。", difficulty: 1, sortOrder: 1 },
  { id: 5, word: "red", phonetic: "/red/", translation: "红色", theme: "colors", imageUrl: null, audioUrl: null, exampleEn: "The apple is red.", exampleZh: "苹果是红色的。", difficulty: 1, sortOrder: 1 },
];

export const mockParentStats: ParentStats = {
  child: { id: 1, name: "小明", age: 5 },
  vocabularyCount: 2,
  totalMinutes: 320,
  weeklyMinutes: 45,
  streakDays: 7,
  speakingLevel: { level: "elementary", label: "基础级", stars: 2, description: "能说出简单句子" },
  readingLevel: { level: "B", label: "Level B", description: "能阅读短句绘本" },
  weeklyActivity: [
    { day: "日", minutes: 10, index: 0 },
    { day: "一", minutes: 15, index: 1 },
    { day: "二", minutes: 20, index: 2 },
    { day: "三", minutes: 0, index: 3 },
    { day: "四", minutes: 25, index: 4 },
    { day: "五", minutes: 30, index: 5 },
    { day: "六", minutes: 12, index: 6 },
  ],
  recentActivity: [
    { id: 1, type: "word_learn", word: "cat", durationSec: 120, learnedAt: new Date().toISOString() },
    { id: 2, type: "word_repeat", word: "dog", durationSec: 60, learnedAt: new Date().toISOString() },
  ],
};

export const mockReadingBooks: ReadingBook[] = [
  { id: 1, title: "My Pet Cat", titleZh: "我的宠物猫", level: "A", coverUrl: null, pageCount: 8, wordCount: 32, description: "认识可爱的小猫咪", completed: true, progressPercent: 100, currentPage: 8 },
  { id: 2, title: "Red Apple", titleZh: "红苹果", level: "A", coverUrl: null, pageCount: 6, wordCount: 24, description: "学习颜色和水果", completed: false, progressPercent: 67, currentPage: 4 },
  { id: 3, title: "At the Zoo", titleZh: "在动物园", level: "B", coverUrl: null, pageCount: 12, wordCount: 80, description: "认识各种动物", completed: false, progressPercent: 0, currentPage: 0 },
];
