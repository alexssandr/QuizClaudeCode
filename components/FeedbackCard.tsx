"use client";

interface FeedbackCardProps {
  correct: boolean;
  timedOut: boolean;
  explanation: string;
  docUrl?: string;
}

export default function FeedbackCard({ correct, timedOut, explanation, docUrl }: FeedbackCardProps) {
  const icon = correct ? "✓" : "✗";
  const title = timedOut ? "Tempo esgotado!" : correct ? "Correto!" : "Incorreto";
  const bg = correct ? "border-[#22C55E] bg-[#22C55E]/10" : "border-[#EF4444] bg-[#EF4444]/10";
  const iconColor = correct ? "text-[#22C55E]" : "text-[#EF4444]";

  return (
    <div className={`rounded-[8px] border-2 p-4 ${bg}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xl font-bold ${iconColor}`}>{icon}</span>
        <span className={`font-semibold ${iconColor}`}>{title}</span>
      </div>
      <p className="text-[#C8D4F0] text-sm leading-relaxed">{explanation}</p>
      {docUrl && (
        <a
          href={docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-xs text-[#00D1C1] hover:text-[#00D1C1]/80 underline"
        >
          Ver documentação →
        </a>
      )}
    </div>
  );
}
