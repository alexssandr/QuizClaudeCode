"use client";

import { useState, useMemo } from "react";
import LeaderboardTable from "@/components/LeaderboardTable";
import LevelBadge from "@/components/LevelBadge";
import type { Category, Level } from "@/types/quiz";
import { getLeaderboard, getNickname } from "@/lib/storage";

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

  const entries = useMemo(() => getLeaderboard(category, level), [category, level]);
  const nickname = getNickname();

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
        <LeaderboardTable entries={entries} currentNickname={nickname} />
      </div>
    </div>
  );
}
