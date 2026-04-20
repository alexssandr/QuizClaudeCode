export type Category = "cli" | "hooks" | "mcp" | "sdk";
export type Level = "basic" | "intermediate" | "advanced";

export interface Question {
  id: string;
  category: Category;
  level: Level;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  docUrl?: string;
  timeLimit: number;
}

export interface QuizAnswer {
  questionId: string;
  selectedIndex: number | null;
  correct: boolean;
  timeRemaining: number;
  points: number;
}

export interface QuizSession {
  sessionId: string;
  nickname: string;
  category: Category;
  level: Level;
  questions: Question[];
  currentIndex: number;
  answers: QuizAnswer[];
  score: number;
  startedAt: string;
  completedAt?: string;
}

export interface LeaderboardEntry {
  nickname: string;
  score: number;
  accuracy: number;
  category: Category;
  level: Level;
  date: string;
  sessionId: string;
}

export interface SessionSummary {
  sessionId: string;
  nickname: string;
  category: Category;
  level: Level;
  score: number;
  accuracy: number;
  completedAt: string;
}
