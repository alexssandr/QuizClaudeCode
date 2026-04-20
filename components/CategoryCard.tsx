"use client";

import type { Category } from "@/types/quiz";

interface CategoryCardProps {
  category: Category;
  selected: boolean;
  onClick: () => void;
}

const META: Record<Category, { label: string; description: string; icon: string }> = {
  cli: { label: "CLI e Comandos", description: "Terminal, flags, atalhos e comandos do Claude Code", icon: "⌨️" },
  hooks: { label: "Hooks e Automação", description: "Eventos, workflows automatizados e configuração de hooks", icon: "🔗" },
  mcp: { label: "MCP Servers", description: "Model Context Protocol: configuração e integração", icon: "🔌" },
  sdk: { label: "Agentes e SDK", description: "Agent SDK, sub-agentes, orquestração e tool use", icon: "🤖" },
};

export default function CategoryCard({ category, selected, onClick }: CategoryCardProps) {
  const { label, description, icon } = META[category];
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-[8px] border-2 transition-all ${
        selected
          ? "border-[#00D1C1] bg-[#00D1C1]/10"
          : "border-[#2A3050] bg-[#0F1220]/60 hover:border-[#00D1C1]/50"
      }`}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="font-semibold text-[#EAEFFB] text-sm mb-1">{label}</div>
      <div className="text-xs text-[#8899BB] leading-relaxed">{description}</div>
    </button>
  );
}
