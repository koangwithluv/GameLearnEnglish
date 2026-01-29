import { useMemo, useState } from 'react';
import type { Word } from '../types';

const KNOWN_KEY = 'flash-known-ids';

const readKnown = (): number[] => {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KNOWN_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((v) => Number.isInteger(v));
    }
    return [];
  } catch {
    return [];
  }
};

const storeKnown = (ids: number[]) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(KNOWN_KEY, JSON.stringify(ids));
};

export const useFlashcards = (words: Word[]) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [knownIds, setKnownIds] = useState<number[]>(() => readKnown());

  const current = useMemo(() => words[currentIndex], [words, currentIndex]);

  const toggleKnown = (id: number) => {
    setKnownIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((v) => v !== id) : [...prev, id];
      storeKnown(next);
      return next;
    });
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % words.length);
    setRevealed(false);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + words.length) % words.length);
    setRevealed(false);
  };

  const reveal = () => setRevealed(true);

  return {
    current,
    currentIndex,
    total: words.length,
    revealed,
    isKnown: knownIds.includes(current.id),
    knownCount: knownIds.length,
    toggleKnown,
    next,
    prev,
    reveal,
    setRevealed,
  };
};
