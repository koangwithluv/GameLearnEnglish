import type { Language } from './types';

const STORAGE_KEY = 'lang-preference';

type Dictionary = Record<string, { en: string; vi: string }>;

export const translations: Dictionary = {
  title: { en: 'Everyday English Trainer', vi: 'Luyện tiếng Anh hằng ngày' },
  modeQuiz: { en: 'Quiz', vi: 'Trắc nghiệm' },
  modeFlash: { en: 'Flashcards', vi: 'Flashcards' },
  toggleLanguage: { en: 'Switch to English', vi: 'Chuyển sang Tiếng Việt' },
  score: { en: 'Score', vi: 'Điểm' },
  streak: { en: 'Streak', vi: 'Chuỗi đúng' },
  highScore: { en: 'High score', vi: 'Kỷ lục' },
  skip: { en: 'Skip', vi: 'Bỏ qua' },
  next: { en: 'Next', vi: 'Tiếp' },
  reveal: { en: 'Reveal', vi: 'Hiện nghĩa' },
  known: { en: 'Mark as known', vi: 'Đánh dấu đã nhớ' },
  unknown: { en: 'Mark as unknown', vi: 'Bỏ đánh dấu' },
  knownShort: { en: 'known', vi: 'đã nhớ' },
  progress: { en: 'Progress', vi: 'Tiến độ' },
  timeLeft: { en: 'Time left', vi: 'Thời gian' },
  outOf: { en: 'out of', vi: 'trên' },
  finished: { en: 'Finished! Restart?', vi: 'Đã xong! Chơi lại?' },
  flashDone: { en: 'All cards viewed', vi: 'Đã xem hết thẻ' },
  questionPrompt: { en: 'Choose the correct Vietnamese meaning', vi: 'Chọn nghĩa tiếng Việt đúng' },
};

export const t = (key: keyof typeof translations, lang: Language): string => {
  return translations[key]?.[lang] ?? key;
};

export const getInitialLanguage = (): Language => {
  if (typeof localStorage === 'undefined') return 'vi';
  const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
  return stored === 'en' || stored === 'vi' ? stored : 'vi';
};

export const setLanguage = (lang: Language) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, lang);
};
