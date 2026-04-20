"use client";

import type { Level } from "@/types/quiz";

interface LevelBadgeProps {
  level: Level;
  selected?: boolean;
  onClick?: () => void;
}

const META: Record<Level, { label: string; color: string; selectedColor: string }> = {
  basic: { label: "Básico", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-emerald-500 bg-emerald-900/40 text-emerald-400" },
  intermediate: { label: "Intermediário", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-amber-500 bg-amber-900/40 text-amber-400" },
  advanced: { label: "Avançado", color: "border-[#2A3050] text-[#8899BB] hover:border-[#8899BB]", selectedColor: "border-red-500 bg-red-900/40 text-red-400" },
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
