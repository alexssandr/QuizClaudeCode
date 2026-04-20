import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claude Code Quiz",
  description: "Teste seus conhecimentos sobre o Claude Code CLI, Hooks, MCP Servers e Agent SDK.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#080B14] text-[#C8D4F0]">
        <header className="border-b border-[#2A3050] bg-[#0F1220]/60 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-display font-black text-[#EAEFFB] tracking-tight hover:text-[#00D1C1] transition-colors">
              ⚡ Claude Code Quiz
            </Link>
            <Link href="/ranking" className="text-sm text-[#8899BB] hover:text-[#C8D4F0] transition-colors">
              Ranking
            </Link>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
