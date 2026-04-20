"use client";

interface TimerBarProps {
  timeRemaining: number;
  timeLimit: number;
}

export default function TimerBar({ timeRemaining, timeLimit }: TimerBarProps) {
  const pct = (timeRemaining / timeLimit) * 100;
  const color = pct > 50 ? "bg-[#00D1C1]" : pct > 25 ? "bg-[#F97316]" : "bg-[#EF4444]";

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-[#8899BB] mb-1">
        <span>Tempo</span>
        <span className={`font-mono [font-variant-numeric:tabular-nums] ${timeRemaining <= 5 ? "text-[#F97316] font-bold" : ""}`}>
          {timeRemaining}s
        </span>
      </div>
      <div className="h-2 bg-[#1A2035] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
