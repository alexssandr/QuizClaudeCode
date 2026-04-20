import type { Category, Level, LeaderboardEntry, QuizSession, SessionSummary } from "@/types/quiz";

const KEYS = {
  nickname: "quiz_nickname",
  leaderboard: "quiz_leaderboard",
  session: "quiz_session_current",
  history: "quiz_history",
} as const;

function safeGet<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or unavailable — silently ignore
  }
}

export function getNickname(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(KEYS.nickname);
}

export function setNickname(name: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.nickname, name);
}

export function getCurrentSession(): QuizSession | null {
  return safeGet<QuizSession>(KEYS.session);
}

export function setCurrentSession(session: QuizSession): void {
  safeSet(KEYS.session, session);
}

export function clearCurrentSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.session);
}

export function getLeaderboard(category: Category, level: Level): LeaderboardEntry[] {
  const all = safeGet<LeaderboardEntry[]>(KEYS.leaderboard) ?? [];
  return all
    .filter((e) => e.category === category && e.level === level)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
}

export function addLeaderboardEntry(entry: LeaderboardEntry): void {
  const all = safeGet<LeaderboardEntry[]>(KEYS.leaderboard) ?? [];
  if (all.some((e) => e.sessionId === entry.sessionId)) return;
  const filtered = all.filter(
    (e) => !(e.category === entry.category && e.level === entry.level && e.nickname === entry.nickname && e.sessionId === entry.sessionId)
  );
  const categoryLevel = filtered
    .filter((e) => e.category === entry.category && e.level === entry.level)
    .concat(entry)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
  const rest = filtered.filter((e) => !(e.category === entry.category && e.level === entry.level));
  safeSet(KEYS.leaderboard, [...rest, ...categoryLevel]);
}

export function getHistory(): SessionSummary[] {
  return safeGet<SessionSummary[]>(KEYS.history) ?? [];
}

export function addHistoryEntry(summary: SessionSummary): void {
  const history = getHistory();
  const updated = [summary, ...history.filter((s) => s.sessionId !== summary.sessionId)].slice(0, 10);
  safeSet(KEYS.history, updated);
}
