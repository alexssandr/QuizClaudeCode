"use client";

import type { Level } from "@/types/quiz";

interface LevelBadgeProps {
  level: Level;
  selected?: boolean;
  onClick?: () => void;
}

const META: Record<Level, { label: string; color: string; selectedColor: string }> = {
  basic: { label: "Básico", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-[#22C55E] bg-[#22C55E]/10 text-[#22C55E]" },
  intermediate: { label: "Intermediário", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-[#F97316] bg-[#F97316]/10 text-[#F97316]" },
  advanced: { label: "Avançado", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-[#EF4444] bg-[#EF4444]/10 text-[#EF4444]" },
};

export default function LevelBadge({ level, selected, onClick }: LevelBadgeProps) {
  const { label, color, selectedColor } = META[level];
  const base = "px-4 py-2 rounded-[8px] border-2 text-sm font-medium transition-all";
  const style = selected ? selectedColor : color;
  if (onClick) {
    return (
      <button onClick={onClick} className={`${base} ${style} cursor-pointer`}>
        {label}
      </button>
    );
  }
  return <span className={`${base} ${style}`}>{label}</span>;
}
