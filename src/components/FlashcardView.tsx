import type { Language, Word } from '../types';
import { t } from '../i18n';

type Props = {
  word: Word;
  currentIndex: number;
  total: number;
  revealed: boolean;
  isKnown: boolean;
  knownCount: number;
  language: Language;
  onReveal: () => void;
  onToggleKnown: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function FlashcardView({
  word,
  currentIndex,
  total,
  revealed,
  isKnown,
  knownCount,
  language,
  onReveal,
  onToggleKnown,
  onPrev,
  onNext,
}: Props) {
  return (
    <div className="panel">
      <div className="top-row">
        <div className="pill">{t('progress', language)}: {currentIndex + 1}/{total}</div>
        <div className="pill subtle">{knownCount}/{total} {t('knownShort', language)}</div>
      </div>

      <div className={`flashcard ${revealed ? 'revealed' : ''}`}>
        <p className="eyebrow">EN</p>
        <h2>{word.en}</h2>
        {revealed ? (
          <div className="translation">
            <p className="eyebrow">VI</p>
            <h3>{word.vi}</h3>
            {word.example && <p className="example">{word.example}</p>}
          </div>
        ) : (
          <p className="muted">{t('reveal', language)}...</p>
        )}
      </div>

      <div className="actions">
        <button className="secondary" onClick={onPrev}>◀</button>
        {!revealed && (
          <button className="primary" onClick={onReveal}>
            {t('reveal', language)}
          </button>
        )}
        {revealed && (
          <button className="primary" onClick={onToggleKnown}>
            {isKnown ? t('unknown', language) : t('known', language)}
          </button>
        )}
        <button className="secondary" onClick={onNext}>▶</button>
      </div>
    </div>
  );
}
