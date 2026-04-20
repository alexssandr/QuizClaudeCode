import type { Category, Level, Question } from "@/types/quiz";
import questionsData from "@/data/questions.json";

const allQuestions = questionsData.questions as Question[];

export function getQuestions(category: Category, level: Level, count = 10): Question[] {
  const shuffled = allQuestions.filter((q) => q.category === category && q.level === level);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export function calculateScore(correct: boolean, timeRemaining: number, timeLimit: number): number {
  if (!correct) return 0;
  const speedBonus = Math.round((timeRemaining / timeLimit) * 50);
  return 100 + speedBonus;
}

export function generateSessionId(): string {
  return crypto.randomUUID();
}

export function computeAccuracy(correctCount: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correctCount / total) * 100);
}
