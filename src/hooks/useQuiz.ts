import { useEffect, useMemo, useRef, useState } from 'react';
import type { QuizOption, QuizQuestion, Word } from '../types';

const QUIZ_TIME = 15;
const HIGH_SCORE_KEY = 'quiz-high-score';

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const buildOptions = (words: Word[], target: Word): QuizOption[] => {
  const distractors = shuffle(words.filter((w) => w.id !== target.id)).slice(0, 3);
  const raw = [target, ...distractors];
  return shuffle(
    raw.map((w) => ({
      label: w.vi,
      isCorrect: w.id === target.id,
    })),
  );
};

const buildQuestions = (words: Word[]): QuizQuestion[] => {
  const shuffled = shuffle(words);
  return shuffled.map((word) => ({
    id: word.id,
    prompt: word.en,
    options: buildOptions(words, word),
  }));
};

type QuizState = {
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  streak: number;
  highScore: number;
  timeLeft: number;
  isFinished: boolean;
  lastResult?: { correct: boolean; answer: string; correctAnswer: string; reason?: 'timeout' | 'skip' };
};

const getStoredHighScore = () => {
  if (typeof localStorage === 'undefined') return 0;
  const raw = localStorage.getItem(HIGH_SCORE_KEY);
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
};

const storeHighScore = (value: number) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(HIGH_SCORE_KEY, String(value));
};

export const useQuiz = (words: Word[]) => {
  const [state, setState] = useState<QuizState>(() => ({
    questions: buildQuestions(words),
    currentIndex: 0,
    score: 0,
    streak: 0,
    highScore: getStoredHighScore(),
    timeLeft: QUIZ_TIME,
    isFinished: false,
  }));

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = state.questions.length;
  const currentQuestion = useMemo(() => state.questions[state.currentIndex], [state.questions, state.currentIndex]);

  useEffect(() => {
    if (state.isFinished) return undefined;

    timerRef.current = setInterval(() => {
      setState((prev) => {
        if (prev.timeLeft <= 1) {
          return handleTimeout(prev);
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state.isFinished, state.currentIndex]);

  const setFinished = (draft: QuizState): QuizState => {
    const nextHigh = Math.max(draft.highScore, draft.score);
    if (nextHigh !== draft.highScore) {
      storeHighScore(nextHigh);
    }
    return {
      ...draft,
      highScore: nextHigh,
      isFinished: true,
      timeLeft: 0,
    };
  };

  const advance = (draft: QuizState): QuizState => {
    const nextIndex = draft.currentIndex + 1;
    if (nextIndex >= draft.questions.length) {
      return setFinished(draft);
    }
    return {
      ...draft,
      currentIndex: nextIndex,
      timeLeft: QUIZ_TIME,
    };
  };

  const handleTimeout = (prev: QuizState): QuizState => {
    const withResult: QuizState = {
      ...prev,
      lastResult: {
        correct: false,
        answer: '',
        correctAnswer: prev.questions[prev.currentIndex].options.find((o) => o.isCorrect)?.label ?? '',
        reason: 'timeout',
      },
      streak: 0,
    };
    return advance(withResult);
  };

  const answer = (option: QuizOption) => {
    setState((prev) => {
      if (prev.isFinished) return prev;
      const correct = option.isCorrect;
      const updatedScore = correct ? prev.score + 10 : prev.score;
      const updatedStreak = correct ? prev.streak + 1 : 0;
      const correctAnswer = prev.questions[prev.currentIndex].options.find((o) => o.isCorrect)?.label ?? '';

      const nextState: QuizState = {
        ...prev,
        score: updatedScore,
        streak: updatedStreak,
        lastResult: {
          correct,
          answer: option.label,
          correctAnswer,
        },
      };

      return advance(nextState);
    });
  };

  const skip = () => {
    setState((prev) => {
      if (prev.isFinished) return prev;
      const withResult: QuizState = {
        ...prev,
        streak: 0,
        lastResult: {
          correct: false,
          answer: '',
          correctAnswer: prev.questions[prev.currentIndex].options.find((o) => o.isCorrect)?.label ?? '',
          reason: 'skip',
        },
      };
      return advance(withResult);
    });
  };

  const restart = () => {
    setState({
      questions: buildQuestions(words),
      currentIndex: 0,
      score: 0,
      streak: 0,
      highScore: getStoredHighScore(),
      timeLeft: QUIZ_TIME,
      isFinished: false,
      lastResult: undefined,
    });
  };

  return {
    currentQuestion,
    currentIndex: state.currentIndex,
    total,
    timeLeft: state.timeLeft,
    score: state.score,
    streak: state.streak,
    highScore: state.highScore,
    isFinished: state.isFinished,
    lastResult: state.lastResult,
    answer,
    skip,
    restart,
  };
};
