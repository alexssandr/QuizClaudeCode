"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import TimerBar from "@/components/TimerBar";
import OptionButton from "@/components/OptionButton";
import FeedbackCard from "@/components/FeedbackCard";
import ProgressBar from "@/components/ProgressBar";
import type { QuizSession, QuizAnswer } from "@/types/quiz";
import { getCurrentSession, setCurrentSession } from "@/lib/storage";
import { calculateScore } from "@/lib/quiz";

export default function GameplayPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params);
  const router = useRouter();

  const [session, setSession] = useState<QuizSession | null>(() => {
    const s = getCurrentSession();
    return s?.sessionId === sessionId ? s : null;
  });
  const [timeRemaining, setTimeRemaining] = useState<number>(() => {
    const s = getCurrentSession();
    return s?.sessionId === sessionId ? (s.questions[s.currentIndex]?.timeLimit ?? 30) : 30;
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!session) router.replace("/quiz");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (answered || !session) return;
    if (timeRemaining <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- timer expiry requires synchronous state update
      setTimedOut(true);
      setAnswered(true);
      const q = session.questions[session.currentIndex];
      const answer: QuizAnswer = {
        questionId: q.id,
        selectedIndex: null,
        correct: false,
        timeRemaining: 0,
        points: 0,
      };
      const updated: QuizSession = { ...session, answers: [...session.answers, answer] };
      setSession(updated);
      setCurrentSession(updated);
      return;
    }
    const timer = setTimeout(() => setTimeRemaining((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeRemaining, answered, session]);

  function handleAnswer(index: number) {
    if (answered || !session) return;
    setSelectedIndex(index);
    setAnswered(true);
    const q = session.questions[session.currentIndex];
    const correct = index === q.correctIndex;
    const points = calculateScore(correct, timeRemaining, q.timeLimit);
    const answer: QuizAnswer = {
      questionId: q.id,
      selectedIndex: index,
      correct,
      timeRemaining,
      points,
    };
    const updated: QuizSession = {
      ...session,
      answers: [...session.answers, answer],
      score: session.score + points,
    };
    setSession(updated);
    setCurrentSession(updated);
  }

  function handleNext() {
    if (!session) return;
    const nextIndex = session.currentIndex + 1;
    if (nextIndex >= session.questions.length) {
      const completed: QuizSession = { ...session, currentIndex: nextIndex, completedAt: new Date().toISOString() };
      setCurrentSession(completed);
      router.push("/quiz/result");
      return;
    }
    const updated: QuizSession = { ...session, currentIndex: nextIndex };
    setCurrentSession(updated);
    setSession(updated);
    setTimeRemaining(session.questions[nextIndex]?.timeLimit ?? 30);
    setSelectedIndex(null);
    setAnswered(false);
    setTimedOut(false);
  }

  function getOptionState(i: number, correctIndex: number) {
    if (!answered) return "idle" as const;
    if (i === correctIndex) return timedOut ? "missed" : "correct";
    if (i === selectedIndex) return "wrong";
    return "idle" as const;
  }

  if (!session) return null;

  const q = session.questions[session.currentIndex];
  const currentAnswer = session.answers[session.answers.length - 1];

  return (
    <div className="space-y-5">
      <ProgressBar current={session.currentIndex + 1} total={session.questions.length} />

      <div className="flex items-center justify-between text-sm">
        <span className="text-[#8899BB]">Score: <span className="text-[#EAEFFB] font-mono font-bold [font-variant-numeric:tabular-nums]">{session.score}</span></span>
        <TimerBar timeRemaining={timeRemaining} timeLimit={q.timeLimit} />
      </div>

      <div className="bg-[#0F1220] rounded-[12px] p-5">
        <p className="font-display font-bold text-[#EAEFFB] leading-relaxed">{q.question}</p>
      </div>

      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <OptionButton
            key={i}
            label={opt}
            index={i}
            state={getOptionState(i, q.correctIndex)}
            disabled={answered}
            onClick={() => handleAnswer(i)}
          />
        ))}
      </div>

      {answered && (
        <>
          <FeedbackCard
            correct={currentAnswer?.correct ?? false}
            timedOut={timedOut}
            explanation={q.explanation}
            docUrl={q.docUrl}
          />
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-[8px] bg-[#00D1C1] hover:opacity-90 text-[#080B14] font-semibold transition-opacity"
          >
            {session.currentIndex + 1 >= session.questions.length ? "Ver Resultado →" : "Próxima →"}
          </button>
        </>
      )}
    </div>
  );
}
