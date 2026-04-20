"use client";

import { useState, useEffect } from "react";
import LeaderboardTable from "@/components/LeaderboardTable";
import LevelBadge from "@/components/LevelBadge";
import type { Category, Level, LeaderboardEntry } from "@/types/quiz";
import { getNickname } from "@/lib/storage";
import { getLeaderboard } from "@/lib/leaderboard";

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "cli", label: "CLI" },
  { value: "hooks", label: "Hooks" },
  { value: "mcp", label: "MCP" },
  { value: "sdk", label: "SDK" },
];

const LEVELS: Level[] = ["basic", "intermediate", "advanced"];

export default function RankingPage() {
  const [category, setCategory] = useState<Category>("cli");
  const [level, setLevel] = useState<Level>("basic");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const nickname = getNickname();

  useEffect(() => {
    setLoading(true);
    getLeaderboard(category, level).then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, [category, level]);

  return (
    <div className="space-y-6">
      <h1 className="font-display font-black text-2xl text-[#EAEFFB]">Ranking Global</h1>

      <div className="space-y-3">
        <div className="flex gap-2">
          {CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setCategory(value)}
              className={`px-3 py-1.5 rounded-[8px] text-sm font-medium border-2 transition-colors ${
                category === value
                  ? "border-[#00D1C1] bg-[#00D1C1]/10 text-[#00D1C1]"
                  : "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {LEVELS.map((lv) => (
            <LevelBadge key={lv} level={lv} selected={level === lv} onClick={() => setLevel(lv)} />
          ))}
        </div>
      </div>

      <div className="bg-[#0F1220] rounded-[12px] p-4">
        {loading ? (
          <p className="text-center text-[#8899BB] py-8 font-mono text-sm">carregando...</p>
        ) : (
          <LeaderboardTable entries={entries} currentNickname={nickname} />
        )}
      </div>
    </div>
  );
}
