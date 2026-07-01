const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export async function recordLearningClient(body: {
  childId: number;
  vocabularyId?: number;
  activityType: string;
  durationSec?: number;
  score?: number;
}) {
  try {
    const res = await fetch(`${API_URL}/learning/records`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}
