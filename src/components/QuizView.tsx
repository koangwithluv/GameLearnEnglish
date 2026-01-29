import { useMemo } from 'react';
import type { Language, QuizQuestion } from '../types';
import { t } from '../i18n';

const formatSeconds = (value: number) => `${value}s`;

type Props = {
  question: QuizQuestion;
  currentIndex: number;
  total: number;
  timeLeft: number;
  score: number;
  streak: number;
  highScore: number;
  isFinished: boolean;
  language: Language;
  onAnswer: (optionLabel: string) => void;
  onSkip: () => void;
};

export function QuizView({
  question,
  currentIndex,
  total,
  timeLeft,
  score,
  streak,
  highScore,
  isFinished,
  language,
  onAnswer,
  onSkip,
}: Props) {
  const progressPercent = useMemo(() => Math.round(((currentIndex + 1) / total) * 100), [currentIndex, total]);

  return (
    <div className="panel">
      <div className="top-row">
        <div className="pill">{t('progress', language)}: {currentIndex + 1}/{total}</div>
        <div className="pill warning">{t('timeLeft', language)}: {formatSeconds(timeLeft)}</div>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="stats">
        <div>{t('score', language)}: <strong>{score}</strong></div>
        <div>{t('streak', language)}: <strong>{streak}</strong></div>
        <div>{t('highScore', language)}: <strong>{highScore}</strong></div>
      </div>

      <div className="question-card">
        <p className="eyebrow">{t('questionPrompt', language)}</p>
        <h2>{question.prompt}</h2>
        <div className="options">
          {question.options.map((opt) => (
            <button
              key={opt.label}
              className="option"
              onClick={() => onAnswer(opt.label)}
              disabled={isFinished}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="actions">
        <button className="secondary" onClick={onSkip} disabled={isFinished}>
          {t('skip', language)}
        </button>
      </div>

      {isFinished && (
        <div className="banner">
          <p>{t('finished', language)}</p>
        </div>
      )}
    </div>
  );
}
