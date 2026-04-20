"use client";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = (current / total) * 100;
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-[#8899BB] mb-1">
        <span>Questão <span className="font-mono [font-variant-numeric:tabular-nums]">{current}</span> de <span className="font-mono [font-variant-numeric:tabular-nums]">{total}</span></span>
        <span className="font-mono [font-variant-numeric:tabular-nums]">{Math.round(pct)}%</span>
      </div>
      <div className="h-1.5 bg-[#1A2035] rounded-full overflow-hidden">
        <div className="h-full bg-[#00D1C1] rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
