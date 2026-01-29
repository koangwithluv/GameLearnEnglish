export type Language = 'vi' | 'en';

export type Word = {
  id: number;
  en: string;
  vi: string;
  example?: string;
};

export type QuizOption = {
  label: string;
  isCorrect: boolean;
};

export type QuizQuestion = {
  id: number;
  prompt: string;
  options: QuizOption[];
};
