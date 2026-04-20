# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Interactive quiz app about Claude Code CLI, targeting developers from beginner to advanced. Covers four knowledge pillars: CLI, Hooks, MCP Servers, and Agent SDK. Fully client-side — no backend, no auth, no external API calls after initial load.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Local dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # ESLint check
```

## Stack

- **Next.js** (App Router) + **TypeScript** + **Tailwind CSS**
- **Persistence:** `localStorage` only — no database, no backend
- **Question bank:** static `data/questions.json`
- **Deploy:** Vercel

## App Structure

```
app/
├── page.tsx                    # Onboarding — nickname entry
├── quiz/
│   ├── page.tsx                # Category + difficulty selection
│   ├── [sessionId]/page.tsx    # Active gameplay screen
│   └── result/page.tsx         # Session results
├── ranking/page.tsx            # Global leaderboard
└── layout.tsx                  # Base layout with header

components/                     # Reusable UI components
data/
└── questions.json              # All quiz questions
lib/
├── storage.ts                  # localStorage helpers
└── quiz.ts                     # Business logic (scoring, question selection)
types/
└── quiz.ts                     # TypeScript interfaces
```

## Question Schema

Each question in `data/questions.json`:

```json
{
  "id": "cli-001",
  "category": "cli" | "hooks" | "mcp" | "sdk",
  "level": "basic" | "intermediate" | "advanced",
  "question": "...",
  "options": ["A", "B", "C", "D"],
  "correctIndex": 0,
  "explanation": "...",
  "docUrl": "https://...",
  "timeLimit": 30
}
```

Adding new questions only requires editing this JSON — no code changes needed.

## localStorage Keys

| Key | Contents |
|---|---|
| `quiz_nickname` | User's chosen nickname |
| `quiz_leaderboard` | Top 20 scores per category/level |
| `quiz_session_current` | Active in-progress session |
| `quiz_history` | Last 10 completed sessions |

## Scoring

Base 100 points per correct answer + speed bonus proportional to time remaining on the 30-second timer.

## Categories & Difficulty

4 categories × 3 levels (basic / intermediate / advanced), 10 questions per session. Target question bank: 123 total questions.

## Non-functional Targets

- First Load JS < 150KB, LCP < 1.5s
- WCAG 2.1 AA — keyboard navigable, adequate contrast
- Mobile-first (≥ 320px)
- Must work fully offline after first page load

## Design System
Always read DESIGN.md before making any visual or UI decisions.
All font choices, colors, spacing, and aesthetic direction are defined there.
Do not deviate without explicit user approval.
In QA mode, flag any code that doesn't match DESIGN.md.

## Skill routing

When the user's request matches an available skill, ALWAYS invoke it using the Skill
tool as your FIRST action. Do NOT answer directly, do NOT use other tools first.
The skill has specialized workflows that produce better results than ad-hoc answers.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke office-hours
- Bugs, errors, "why is this broken", 500 errors → invoke investigate
- Ship, deploy, push, create PR → invoke ship
- QA, test the site, find bugs → invoke qa
- Code review, check my diff → invoke review
- Update docs after shipping → invoke document-release
- Weekly retro → invoke retro
- Design system, brand → invoke design-consultation
- Visual audit, design polish → invoke design-review
- Architecture review → invoke plan-eng-review
- Save progress, checkpoint, resume → invoke checkpoint
- Code quality, health check → invoke health
