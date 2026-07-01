import type { Dashboard, ParentStats, Vocabulary, ReadingBook } from "./types";
import { mockDashboard, mockParentStats, mockVocabulary, mockReadingBooks } from "./mock-data";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function fetchApi<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getDashboard(childId: number): Promise<Dashboard> {
  const data = await fetchApi<Dashboard>(`/children/${childId}/dashboard`);
  return data ?? mockDashboard;
}

export async function getVocabulary(id: number): Promise<Vocabulary | null> {
  const data = await fetchApi<Vocabulary>(`/vocabulary/${id}`);
  return data ?? mockVocabulary.find((v) => v.id === id) ?? null;
}

export async function getVocabularyByTheme(theme: string): Promise<Vocabulary[]> {
  const data = await fetchApi<Vocabulary[]>(`/vocabulary?theme=${theme}`);
  return data ?? mockVocabulary.filter((v) => v.theme === theme);
}

export async function getParentStats(childId: number): Promise<ParentStats> {
  const data = await fetchApi<ParentStats>(`/parent/stats/${childId}`);
  return data ?? mockParentStats;
}

export async function getReadingBooks(level?: string): Promise<ReadingBook[]> {
  const path = level ? `/reading/progress/1?level=${level}` : "/reading/progress/1";
  const data = await fetchApi<ReadingBook[]>(path);
  return data ?? mockReadingBooks;
}

export async function recordLearning(body: {
  childId: number;
  vocabularyId?: number;
  activityType: string;
  durationSec?: number;
  score?: number;
}) {
  return fetchApi("/learning/records", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
