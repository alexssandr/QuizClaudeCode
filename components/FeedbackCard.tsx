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
  const bg = correct ? "border-green-500 bg-green-950/50" : "border-red-500 bg-red-950/50";
  const iconColor = correct ? "text-green-400" : "text-red-400";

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
