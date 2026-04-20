"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CategoryCard from "@/components/CategoryCard";
import LevelBadge from "@/components/LevelBadge";
import type { Category, Level } from "@/types/quiz";
import { getCurrentSession, setCurrentSession, clearCurrentSession, getNickname } from "@/lib/storage";
import { getQuestions, generateSessionId } from "@/lib/quiz";

const CATEGORIES: Category[] = ["cli", "hooks", "mcp", "sdk"];
const LEVELS: Level[] = ["basic", "intermediate", "advanced"];

export default function QuizSelectionPage() {
  const router = useRouter();
  const [category, setCategory] = useState<Category | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [hasPending, setHasPending] = useState(() => getCurrentSession() !== null);

  function handleResume() {
    const session = getCurrentSession();
    if (session) router.push(`/quiz/${session.sessionId}`);
  }

  function handleNewSession() {
    clearCurrentSession();
    setHasPending(false);
  }

  function handleStart() {
    if (!category || !level) return;
    const nickname = getNickname() ?? "Anônimo";
    const questions = getQuestions(category, level);
    const sessionId = generateSessionId();
    setCurrentSession({
      sessionId,
      nickname,
      category,
      level,
      questions,
      currentIndex: 0,
      answers: [],
      score: 0,
      startedAt: new Date().toISOString(),
    });
    router.push(`/quiz/${sessionId}`);
  }

  return (
    <div className="space-y-8">
      {hasPending && (
        <div className="rounded-[8px] border border-[#00D1C1]/40 bg-[#00D1C1]/5 p-4 flex items-center justify-between gap-4">
          <p className="text-sm text-[#00D1C1]">Você tem uma sessão em andamento.</p>
          <div className="flex gap-2">
            <button onClick={handleResume} className="text-sm bg-[#00D1C1] hover:opacity-90 px-3 py-1.5 rounded-[8px] text-[#080B14] font-medium transition-opacity">
              Continuar
            </button>
            <button onClick={handleNewSession} className="text-sm border border-[#2A3050] hover:border-[#8899BB] px-3 py-1.5 rounded-[8px] text-[#8899BB] transition-colors">
              Nova sessão
            </button>
          </div>
        </div>
      )}

      <section>
        <h2 className="font-display font-bold text-lg text-[#EAEFFB] mb-4">Escolha a categoria</h2>
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat} category={cat} selected={category === cat} onClick={() => setCategory(cat)} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display font-bold text-lg text-[#EAEFFB] mb-4">Nível de dificuldade</h2>
        <div className="flex gap-3">
          {LEVELS.map((lv) => (
            <LevelBadge key={lv} level={lv} selected={level === lv} onClick={() => setLevel(lv)} />
          ))}
        </div>
      </section>

      <button
        onClick={handleStart}
        disabled={!category || !level}
        className="w-full py-3 rounded-[8px] bg-[#00D1C1] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-[#080B14] font-semibold transition-opacity"
      >
        Iniciar Quiz →
      </button>
    </div>
  );
}
