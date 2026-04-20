"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LevelBadge from "@/components/LevelBadge";
import { getCurrentSession, clearCurrentSession, addHistoryEntry } from "@/lib/storage";
import { addLeaderboardEntry } from "@/lib/leaderboard";
import { computeAccuracy } from "@/lib/quiz";
import type { QuizSession } from "@/types/quiz";

export default function ResultPage() {
  const router = useRouter();
  const [session] = useState<QuizSession | null>(() => {
    const s = getCurrentSession();
    return s?.completedAt ? s : null;
  });

  useEffect(() => {
    async function submit() {
      if (!session) {
        router.replace("/quiz");
        return;
      }
    const completedAt = session.completedAt!;
    const correctCount = session.answers.filter((a) => a.correct).length;
    const accuracy = computeAccuracy(correctCount, session.questions.length);
    await addLeaderboardEntry({
      nickname: session.nickname,
      score: session.score,
      accuracy,
      category: session.category,
      level: session.level,
      date: completedAt,
      sessionId: session.sessionId,
    });
    addHistoryEntry({
      sessionId: session.sessionId,
      nickname: session.nickname,
      category: session.category,
      level: session.level,
      score: session.score,
      accuracy,
      completedAt,
    });
      clearCurrentSession();
    }
    // router is stable; session is set once from lazy init and never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    submit();
  }, []);

  if (!session) return null;

  const correctCount = session.answers.filter((a) => a.correct).length;
  const accuracy = computeAccuracy(correctCount, session.questions.length);
  const maxScore = session.questions.length * 150;
  const pct = Math.round((session.score / maxScore) * 100);

  const CATEGORY_LABEL: Record<string, string> = { cli: "CLI e Comandos", hooks: "Hooks e Automação", mcp: "MCP Servers", sdk: "Agentes e SDK" };

  return (
    <div className="space-y-6 text-center">
      <div>
        <h1 className="font-display font-black text-3xl text-[#EAEFFB] mb-2">Resultado</h1>
        <div className="flex items-center justify-center gap-2 text-[#8899BB] text-sm">
          <span>{CATEGORY_LABEL[session.category]}</span>
          <span>·</span>
          <LevelBadge level={session.level} />
        </div>
      </div>

      <div className="bg-[#0F1220] rounded-[12px] p-8 space-y-4">
        <div className="text-6xl font-mono font-bold [font-variant-numeric:tabular-nums] text-[#00D1C1]">{session.score}</div>
        <div className="text-[#8899BB] text-sm">pontos</div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#2A3050]">
          <div>
            <div className="text-2xl font-mono font-bold [font-variant-numeric:tabular-nums] text-[#EAEFFB]">{accuracy}%</div>
            <div className="text-xs text-[#8899BB] mt-1">acertos</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold [font-variant-numeric:tabular-nums] text-[#EAEFFB]">{correctCount}/{session.questions.length}</div>
            <div className="text-xs text-[#8899BB] mt-1">corretas</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold [font-variant-numeric:tabular-nums] text-[#EAEFFB]">{pct}%</div>
            <div className="text-xs text-[#8899BB] mt-1">do máximo</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => router.push("/quiz")}
          className="w-full py-3 rounded-[8px] bg-[#00D1C1] hover:opacity-90 text-[#080B14] font-semibold transition-opacity"
        >
          Tentar Novamente
        </button>
        <Link
          href="/ranking"
          className="w-full py-3 rounded-[8px] border border-[#2A3050] hover:border-[#8899BB] text-[#8899BB] font-medium transition-colors block"
        >
          Ver Ranking
        </Link>
      </div>
    </div>
  );
}
