import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, HelpCircle, RotateCcw, Shuffle, Sparkles, Volume2 } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import type { Flashcard, SubjectId, UserProgressState } from '../types/study';
import { isSpeechSupported, speakText } from '../utils/speech';
import { getSubjectById, shuffleArray } from '../utils/studyEngine';
import { useStudyFocusTracker } from '../utils/useStudyFocusTracker';
import { RichInlineText } from './RichInlineText';

interface FlashcardsViewProps {
  initialSubjectId?: SubjectId;
  initialUnitId?: string;
  progress: UserProgressState;
  onMarkCard: (card: Flashcard, status: 'known' | 'practice') => void;
  onCompleteSession: (
    subjectId: SubjectId,
    reviewedCount: number,
    knownCount: number,
    proof?: { activeSeconds: number; tabSwitches: number },
  ) => void;
}

export function FlashcardsView({
  initialSubjectId = 'mathematics',
  initialUnitId = 'all',
  progress,
  onMarkCard,
  onCompleteSession,
}: FlashcardsViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>(initialSubjectId);
  const [unitId, setUnitId] = useState<string>(initialUnitId);
  const [reviewPracticeOnly, setReviewPracticeOnly] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionKnownIds, setSessionKnownIds] = useState<string[]>([]);
  const [sessionPracticeIds, setSessionPracticeIds] = useState<string[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const speechReady = isSpeechSupported();
  const { activeSeconds, tabSwitches } = useStudyFocusTracker(
    `flashcards-${subjectId}-${unitId}-${shuffleSeed}`,
    !sessionComplete,
  );

  useEffect(() => {
    setSubjectId(initialSubjectId);
    setUnitId(initialUnitId);
  }, [initialSubjectId, initialUnitId]);

  const activeSubject = getSubjectById(subjectId);

  const allCards = useMemo(
    () => [...FLASHCARDS, ...progress.customFlashcards],
    [progress.customFlashcards],
  );

  const deck = useMemo(() => {
    let cards = allCards.filter((c) => c.subjectId === subjectId);
    if (unitId !== 'all') {
      cards = cards.filter((c) => c.unitId === unitId);
    }
    if (reviewPracticeOnly) {
      cards = cards.filter((c) => progress.flashcardStatus[c.id] === 'practice');
    }
    if (shuffleSeed > 0) {
      return shuffleArray(cards, shuffleSeed);
    }
    return cards;
  }, [allCards, subjectId, unitId, reviewPracticeOnly, shuffleSeed, progress.flashcardStatus]);

  const resetSessionState = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setSessionKnownIds([]);
    setSessionPracticeIds([]);
    setSessionComplete(false);
  };

  const handleSubjectChange = (nextSubject: SubjectId) => {
    setSubjectId(nextSubject);
    setUnitId('all');
    setReviewPracticeOnly(false);
    resetSessionState();
  };

  const handleUnitChange = (nextUnit: string) => {
    setUnitId(nextUnit);
    resetSessionState();
  };

  const handleShuffle = () => {
    setShuffleSeed((s) => s + 1);
    resetSessionState();
  };

  const currentCard = deck[currentIndex];

  const handleGradeCard = useCallback(
    (status: 'known' | 'practice') => {
      if (!currentCard) return;
      onMarkCard(currentCard, status);

      const nextKnown =
        status === 'known'
          ? Array.from(new Set([...sessionKnownIds, currentCard.id]))
          : sessionKnownIds;
      const nextPractice =
        status === 'practice'
          ? Array.from(new Set([...sessionPracticeIds, currentCard.id]))
          : sessionPracticeIds;

      setSessionKnownIds(nextKnown);
      setSessionPracticeIds(nextPractice);

      if (currentIndex + 1 >= deck.length) {
        setSessionComplete(true);
        onCompleteSession(subjectId, deck.length, nextKnown.length, {
          activeSeconds,
          tabSwitches,
        });
      } else {
        setCurrentIndex((i) => i + 1);
        setIsFlipped(false);
        setShowHint(false);
      }
    },
    [
      currentCard,
      onMarkCard,
      sessionKnownIds,
      sessionPracticeIds,
      currentIndex,
      deck.length,
      onCompleteSession,
      subjectId,
      activeSeconds,
      tabSwitches,
    ],
  );

  useEffect(() => {
    if (sessionComplete || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === '1' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handleGradeCard('practice');
      } else if (e.key === '2' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleGradeCard('known');
      } else if ((e.key === 'h' || e.key === 'H') && currentCard.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sessionComplete, currentCard, handleGradeCard]);

  const practiceCountForSubject = allCards.filter(
    (c) => c.subjectId === subjectId && progress.flashcardStatus[c.id] === 'practice',
  ).length;

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Active Recall
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Flashcards Studio
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80">
          Flip cards to test your memory, mark cards that need extra practice, and track mastery across units.
        </p>
      </header>

      {/* Deck Controls */}
      <section
        aria-label="Flashcard deck settings"
        className="liquid-glass rounded-2xl p-5 flex flex-wrap items-end gap-4"
      >
        <div className="min-w-[180px] flex-1">
          <label
            htmlFor="fc-subject"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Subject
          </label>
          <select
            id="fc-subject"
            value={subjectId}
            onChange={(e) => handleSubjectChange(e.target.value as SubjectId)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[200px] flex-1">
          <label
            htmlFor="fc-unit"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Unit
          </label>
          <select
            id="fc-unit"
            value={unitId}
            onChange={(e) => handleUnitChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
          >
            <option value="all">All {activeSubject.name} Units</option>
            {activeSubject.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <Shuffle className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
            <span>Shuffle</span>
          </button>

          <button
            type="button"
            aria-pressed={reviewPracticeOnly}
            onClick={() => {
              setReviewPracticeOnly((prev) => !prev);
              resetSessionState();
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
              reviewPracticeOnly
                ? 'bg-pink-600 text-white border-pink-600'
                : 'bg-white/85 dark:bg-rose-950/60 text-rose-900 dark:text-pink-100 border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75'
            }`}
          >
            Need practice ({practiceCountForSubject})
          </button>
        </div>
      </section>

      {/* Main Flashcard Stage */}
      {deck.length === 0 ? (
        <div className="liquid-glass rounded-3xl p-10 text-center space-y-3">
          <p className="font-display font-semibold text-lg text-rose-950 dark:text-pink-50">
            No cards in “Need practice” for this selection
          </p>
          <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
            Switch back to all cards in {activeSubject.name} to keep reviewing.
          </p>
          <button
            type="button"
            onClick={() => {
              setReviewPracticeOnly(false);
              resetSessionState();
            }}
            className="liquid-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            Show all cards
          </button>
        </div>
      ) : sessionComplete ? (
        <section
          aria-labelledby="fc-summary-heading"
          className="liquid-glass rounded-3xl p-8 text-center space-y-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950/80 text-pink-700 dark:text-pink-300 inline-flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 id="fc-summary-heading" className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50">
              Flashcard Session Complete
            </h2>
            <p className="text-sm text-rose-800/85 dark:text-pink-200/85 tabular-nums">
              You reviewed {deck.length} cards in {activeSubject.name}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/35">
              <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Know it</p>
              <p className="font-display font-bold text-2xl text-emerald-900 dark:text-emerald-100 tabular-nums mt-1">
                {sessionKnownIds.length}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-500/35">
              <p className="text-xs font-medium text-amber-800 dark:text-amber-300">Need practice</p>
              <p className="font-display font-bold text-2xl text-amber-900 dark:text-amber-100 tabular-nums mt-1">
                {sessionPracticeIds.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {sessionPracticeIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setReviewPracticeOnly(true);
                  resetSessionState();
                }}
                className="liquid-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Review missed cards ({sessionPracticeIds.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setReviewPracticeOnly(false);
                resetSessionState();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Study full deck again</span>
            </button>
          </div>
        </section>
      ) : (
        currentCard && (
          <div className="space-y-5">
            {/* Progress Row */}
            <div className="flex items-center justify-between text-xs font-medium text-rose-800 dark:text-pink-200 tabular-nums">
              <span>
                Card {currentIndex + 1} of {deck.length}
                {currentCard.isCustom ? ' · Custom AI Card' : ''}
              </span>
              <span>
                {progress.flashcardStatus[currentCard.id] === 'known'
                  ? 'Marked: Know it'
                  : progress.flashcardStatus[currentCard.id] === 'practice'
                    ? 'Marked: Need practice'
                    : 'New in deck'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-pink-600 transition-all"
                style={{ width: `${Math.round(((currentIndex + 1) / deck.length) * 100)}%` }}
              />
            </div>

            {/* Interactive Flip Card */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? `Answer side: ${currentCard.back}. Click to show prompt.`
                    : `Prompt side: ${currentCard.front}. Click to flip for answer.`
                }
                className={`w-full min-h-[260px] liquid-glass rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center justify-center gap-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                  isFlipped
                    ? 'bg-pink-50/75 dark:bg-pink-950/75 border-pink-300/80 dark:border-pink-400/35'
                    : 'hover:bg-white/90 dark:hover:bg-rose-950/85'
                }`}
              >
                <span className="text-xs font-semibold text-pink-700 dark:text-pink-300">
                  {isFlipped ? 'Answer — click or press Space to flip back' : 'Prompt — click or press Space to flip'}
                </span>
                <p className="font-display font-semibold text-xl sm:text-2xl text-rose-950 dark:text-pink-50 max-w-2xl leading-snug">
                  <RichInlineText text={isFlipped ? currentCard.back : currentCard.front} />
                </p>
                {!isFlipped && currentCard.hint && showHint && (
                  <p className="text-sm text-rose-800/85 dark:text-pink-100 bg-rose-50/90 dark:bg-rose-950/70 border border-rose-200/70 dark:border-pink-400/25 rounded-xl px-4 py-2 max-w-md">
                    Hint: <RichInlineText text={currentCard.hint} />
                  </p>
                )}
              </button>

              {speechReady && (
                <button
                  type="button"
                  onClick={() =>
                    speakText(isFlipped ? currentCard.back : currentCard.front, currentCard.subjectId)
                  }
                  aria-label="Listen to card audio"
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/90 dark:bg-rose-950/85 border border-rose-200/80 dark:border-pink-400/25 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <Volume2 className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
                  <span>Listen</span>
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {currentCard.hint && !isFlipped && (
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-800 dark:text-pink-100 bg-white/75 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    <HelpCircle className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
                    <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
                  </button>
                )}
                <span className="hidden sm:inline text-[11px] text-rose-700/75 dark:text-pink-300/75">
                  Shortcuts: Space flip · 1 Need practice · 2 Know it
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 ml-auto">
                <button
                  type="button"
                  onClick={() => handleGradeCard('practice')}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-amber-900 dark:text-amber-100 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-500/40 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  Need practice (1)
                </button>
                <button
                  type="button"
                  onClick={() => handleGradeCard('known')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Know it (2)</span>
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
