"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getNickname, setNickname } from "@/lib/storage";

export default function HomePage() {
  const router = useRouter();
  const [nickname, setNicknameState] = useState(() => getNickname() ?? "");

  function handleStart(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) return;
    setNickname(trimmed);
    router.push("/quiz");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 text-center">
      <div>
        <h1 className="font-display font-black text-5xl text-[#EAEFFB] tracking-tight mb-3">Claude Code Quiz</h1>
        <p className="text-[#8899BB] max-w-md mx-auto leading-relaxed">
          Teste seu conhecimento sobre CLI, Hooks, MCP Servers e Agent SDK do Claude Code.
          10 questões por sessão, timer de 30s e ranking global.
        </p>
      </div>

      <form onSubmit={handleStart} className="w-full max-w-sm flex flex-col gap-3">
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNicknameState(e.target.value)}
          placeholder="Seu apelido (nickname)"
          maxLength={20}
          className="w-full px-4 py-3 rounded-[8px] bg-[#0F1220] border-2 border-[#2A3050] text-[#EAEFFB] placeholder-[#8899BB] focus:outline-none focus:border-[#00D1C1] transition-colors"
          autoFocus
        />
        <button
          type="submit"
          disabled={!nickname.trim()}
          className="w-full py-3 rounded-[8px] bg-[#00D1C1] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-[#080B14] font-semibold transition-opacity"
        >
          Começar →
        </button>
      </form>

      <div className="grid grid-cols-2 gap-3 w-full max-w-sm text-sm text-[#8899BB]">
        {[
          { icon: "⌨️", label: "CLI & Comandos" },
          { icon: "🔗", label: "Hooks & Automação" },
          { icon: "🔌", label: "MCP Servers" },
          { icon: "🤖", label: "Agentes & SDK" },
        ].map(({ icon, label }) => (
          <div key={label} className="flex items-center gap-2 bg-[#0F1220] border border-[#2A3050] rounded-[8px] px-3 py-2">
            <span>{icon}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
