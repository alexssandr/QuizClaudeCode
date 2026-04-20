import { getSupabase } from "./supabase";
import type { Category, Level, LeaderboardEntry } from "@/types/quiz";

export async function getLeaderboard(category: Category, level: Level): Promise<LeaderboardEntry[]> {
  const { data, error } = await getSupabase()
    .from("leaderboard")
    .select("*")
    .eq("category", category)
    .eq("level", level)
    .order("score", { ascending: false })
    .limit(20);

  if (error || !data) return [];

  return data.map((row) => ({
    nickname: row.nickname,
    score: row.score,
    accuracy: row.accuracy,
    category: row.category,
    level: row.level,
    date: row.date,
    sessionId: row.session_id,
  }));
}

export async function addLeaderboardEntry(entry: LeaderboardEntry): Promise<void> {
  await getSupabase().from("leaderboard").upsert(
    {
      nickname: entry.nickname,
      score: entry.score,
      accuracy: entry.accuracy,
      category: entry.category,
      level: entry.level,
      date: entry.date,
      session_id: entry.sessionId,
    },
    { onConflict: "session_id" }
  );
}
