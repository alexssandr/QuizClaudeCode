"use client";

interface OptionButtonProps {
  label: string;
  index: number;
  state: "idle" | "correct" | "wrong" | "missed";
  disabled: boolean;
  onClick: () => void;
}

const LETTERS = ["A", "B", "C", "D"];

const STATE_STYLES = {
  idle: "border-[#2A3050] bg-[#080B14] hover:border-[#00D1C1]/60 hover:bg-[#00D1C1]/5 cursor-pointer",
  correct: "border-[#22C55E] bg-[#22C55E]/10 cursor-default",
  wrong: "border-[#EF4444] bg-[#EF4444]/10 cursor-default",
  missed: "border-[#22C55E] bg-[#22C55E]/5 cursor-default opacity-70",
};

const BADGE_STYLES = {
  idle: "bg-[#1A2035] text-[#8899BB]",
  correct: "bg-[#22C55E] text-[#080B14]",
  wrong: "bg-[#EF4444] text-[#080B14]",
  missed: "bg-[#22C55E]/70 text-[#080B14]",
};

export default function OptionButton({ label, index, state, disabled, onClick }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-start gap-3 p-4 rounded-[8px] border-2 text-left transition-all ${STATE_STYLES[state]}`}
    >
      <span className={`flex-shrink-0 w-7 h-7 rounded-[4px] flex items-center justify-center text-sm font-bold font-mono [font-variant-numeric:tabular-nums] ${BADGE_STYLES[state]}`}>
        {LETTERS[index]}
      </span>
      <span className="text-[#C8D4F0] text-sm leading-relaxed">{label}</span>
    </button>
  );
}
