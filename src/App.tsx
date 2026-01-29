import { useMemo, useState } from 'react';
import './App.css';
import { DAILY_WORDS } from './data/words';
import { t, getInitialLanguage, setLanguage } from './i18n';
import type { Language } from './types';
import { useQuiz } from './hooks/useQuiz';
import { useFlashcards } from './hooks/useFlashcards';
import { QuizView } from './components/QuizView';
import { FlashcardView } from './components/FlashcardView';

type Mode = 'quiz' | 'flash';

function App() {
  const [mode, setMode] = useState<Mode>('quiz');
  const [language, setLangState] = useState<Language>(() => getInitialLanguage());

  const {
    currentQuestion,
    currentIndex,
    total,
    timeLeft,
    score,
    streak,
    highScore,
    isFinished,
    lastResult,
    answer,
    skip,
    restart,
  } = useQuiz(DAILY_WORDS);

  const {
    current,
    currentIndex: flashIndex,
    total: flashTotal,
    revealed,
    isKnown,
    knownCount,
    toggleKnown,
    next,
    prev,
    reveal,
  } = useFlashcards(DAILY_WORDS);

  const toggleLanguage = () => {
    const next: Language = language === 'vi' ? 'en' : 'vi';
    setLangState(next);
    setLanguage(next);
  };

  const subtitle = useMemo(() => (mode === 'quiz' ? t('modeQuiz', language) : t('modeFlash', language)), [mode, language]);

  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <p className="eyebrow">{subtitle}</p>
          <h1>{t('title', language)}</h1>
        </div>
        <div className="header-actions">
          <div className="mode-toggle">
            <button className={mode === 'quiz' ? 'chip active' : 'chip'} onClick={() => setMode('quiz')}>
              {t('modeQuiz', language)}
            </button>
            <button className={mode === 'flash' ? 'chip active' : 'chip'} onClick={() => setMode('flash')}>
              {t('modeFlash', language)}
            </button>
          </div>
          <button className="ghost" onClick={toggleLanguage}>
            {language === 'vi' ? t('toggleLanguage', 'en') : t('toggleLanguage', 'vi')}
          </button>
        </div>
      </header>

      {mode === 'quiz' ? (
        <QuizView
          question={currentQuestion}
          currentIndex={currentIndex}
          total={total}
          timeLeft={timeLeft}
          score={score}
          streak={streak}
          highScore={highScore}
          isFinished={isFinished}
          language={language}
          onAnswer={(label) => {
            const option = currentQuestion.options.find((o) => o.label === label);
            if (option) answer(option);
          }}
          onSkip={skip}
        />
      ) : (
        <FlashcardView
          word={current}
          currentIndex={flashIndex}
          total={flashTotal}
          revealed={revealed}
          isKnown={isKnown}
          knownCount={knownCount}
          language={language}
          onReveal={reveal}
          onToggleKnown={() => toggleKnown(current.id)}
          onPrev={prev}
          onNext={next}
        />
      )}

      {isFinished && mode === 'quiz' && (
        <div className="footer">
          <button className="primary" onClick={restart}>{t('finished', language)}</button>
        </div>
      )}

      {lastResult && mode === 'quiz' && (
        <div className="result">
          {lastResult.correct ? '✅' : '⚑'} {lastResult.reason === 'timeout' ? 'Time up' : lastResult.reason === 'skip' ? 'Skipped' : ''}
        </div>
      )}
    </div>
  );
}

export default App;
