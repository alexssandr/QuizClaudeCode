"use client";

import type { LeaderboardEntry } from "@/types/quiz";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentNickname?: string | null;
}

export default function LeaderboardTable({ entries, currentNickname }: LeaderboardTableProps) {
  if (entries.length === 0) {
    return <p className="text-center text-[#8899BB] py-8">Nenhum resultado ainda. Seja o primeiro!</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[#8899BB] border-b border-[#2A3050]">
            <th className="pb-2 pr-3">#</th>
            <th className="pb-2 pr-3">Nickname</th>
            <th className="pb-2 pr-3 text-right">Score</th>
            <th className="pb-2 pr-3 text-right">Acertos</th>
            <th className="pb-2 text-right">Data</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => {
            const isMe = currentNickname && entry.nickname === currentNickname;
            return (
              <tr
                key={entry.sessionId}
                className={`border-b border-[#2A3050] ${isMe ? "bg-[#00D1C1]/5" : ""}`}
              >
                <td className="py-2 pr-3 text-[#8899BB] font-mono [font-variant-numeric:tabular-nums]">{i + 1}</td>
                <td className={`py-2 pr-3 font-medium ${isMe ? "text-[#00D1C1]" : "text-[#C8D4F0]"}`}>
                  {entry.nickname} {isMe && <span className="text-xs text-[#00D1C1]/70">(você)</span>}
                </td>
                <td className="py-2 pr-3 text-right font-mono [font-variant-numeric:tabular-nums] text-[#EAEFFB]">{entry.score}</td>
                <td className="py-2 pr-3 text-right font-mono [font-variant-numeric:tabular-nums] text-[#8899BB]">{entry.accuracy}%</td>
                <td className="py-2 text-right text-[#8899BB] text-xs">
                  {new Date(entry.date).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
