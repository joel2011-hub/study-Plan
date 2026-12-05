import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type { Difficulty, QuizQuestion, SubjectId } from '../types/study';
import {
  evaluateQuestionResponse,
  formatCorrectAnswerText,
  getSubjectById,
  selectQuestions,
  shuffleArray,
  type UserQuestionResponse,
} from '../utils/studyEngine';
import { useStudyFocusTracker } from '../utils/useStudyFocusTracker';
import { RichInlineText } from './RichInlineText';

interface QuizViewProps {
  initialSubjectId?: SubjectId;
  initialUnitId?: string;
  extraQuestions?: QuizQuestion[];
  onFinishQuiz: (
    subjectId: SubjectId,
    unitId: string,
    scorePercent: number,
    totalQuestions: number,
    proof?: { activeSeconds: number; tabSwitches: number; studentWorkNotes?: string },
  ) => void;
}

export function QuizView({
  initialSubjectId = 'mathematics',
  initialUnitId = 'all',
  extraQuestions = [],
  onFinishQuiz,
}: QuizViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>(initialSubjectId);
  const [unitId, setUnitId] = useState<string>(initialUnitId);
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [quizSeed, setQuizSeed] = useState(1);
  const [missedQueue, setMissedQueue] = useState<QuizQuestion[] | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, UserQuestionResponse>>({});
  const [checkedQuestionIds, setCheckedQuestionIds] = useState<Record<string, boolean>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [workReflection, setWorkReflection] = useState('');
  const { activeSeconds, tabSwitches } = useStudyFocusTracker(
    `quiz-${subjectId}-${unitId}-${quizSeed}`,
    !quizFinished,
  );

  useEffect(() => {
    setSubjectId(initialSubjectId);
    setUnitId(initialUnitId);
    setMissedQueue(null);
    setCurrentIdx(0);
    setResponses({});
    setCheckedQuestionIds({});
    setQuizFinished(false);
    setWorkReflection('');
  }, [initialSubjectId, initialUnitId]);

  const activeSubject = getSubjectById(subjectId);

  const generatedQuestions = useMemo(
    () =>
      selectQuestions({
        subjectId,
        unitId,
        difficulty,
        count: questionCount,
        seed: quizSeed,
        extraQuestions,
      }),
    [subjectId, unitId, difficulty, questionCount, quizSeed, extraQuestions],
  );

  const questions = missedQueue && missedQueue.length > 0 ? missedQueue : generatedQuestions;

  const resetQuiz = (nextSeed = quizSeed + 1, retryPool: QuizQuestion[] | null = null) => {
    setQuizSeed(nextSeed);
    setMissedQueue(retryPool);
    setCurrentIdx(0);
    setResponses({});
    setCheckedQuestionIds({});
    setQuizFinished(false);
    setWorkReflection('');
  };

  const currentQuestion = questions[currentIdx];
  const currentResponse = currentQuestion ? responses[currentQuestion.id] : undefined;
  const isCurrentChecked = currentQuestion ? Boolean(checkedQuestionIds[currentQuestion.id]) : false;
  const isCurrentCorrect = currentQuestion
    ? evaluateQuestionResponse(currentQuestion, currentResponse)
    : false;

  const matchingOptionsByQuestion = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const q of questions) {
      if (q.type === 'matching' && q.pairs) {
        map[q.id] = shuffleArray(
          q.pairs.map((p) => p.right),
          quizSeed + q.id.length,
        );
      }
    }
    return map;
  }, [questions, quizSeed]);

  const isResponseReady = (q: QuizQuestion, res: UserQuestionResponse | undefined): boolean => {
    if (!res) return false;
    if (q.type === 'multiple-choice' && res.type === 'multiple-choice') {
      return res.selectedIndex !== null;
    }
    if (q.type === 'true-false' && res.type === 'true-false') {
      return res.selectedBoolean !== null;
    }
    if (q.type === 'matching' && res.type === 'matching' && q.pairs) {
      return q.pairs.every((p) => Boolean(res.matches[p.left]));
    }
    if (q.type === 'short-answer' && res.type === 'short-answer') {
      return res.text.trim().length > 0;
    }
    return false;
  };

  const handleCheckCurrent = useCallback(() => {
    if (!currentQuestion) return;
    setCheckedQuestionIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
  }, [currentQuestion]);

  const handleNextOrFinish = useCallback(() => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      const correctTotal = questions.filter((q) =>
        evaluateQuestionResponse(q, responses[q.id]),
      ).length;
      const pct = questions.length > 0 ? Math.round((correctTotal / questions.length) * 100) : 0;
      const targetUnit = unitId === 'all' ? activeSubject.units[0].id : unitId;
      onFinishQuiz(subjectId, targetUnit, pct, questions.length, {
        activeSeconds,
        tabSwitches,
        studentWorkNotes: workReflection.trim() || undefined,
      });
      setQuizFinished(true);
    }
  }, [
    currentIdx,
    questions,
    responses,
    unitId,
    activeSubject.units,
    onFinishQuiz,
    subjectId,
    activeSeconds,
    tabSwitches,
    workReflection,
  ]);

  // Keyboard shortcuts: 1-4 choose options, Enter checks or advances
  useEffect(() => {
    if (quizFinished || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        if (e.key === 'Enter' && tag === 'input' && (target as HTMLInputElement).type === 'text') {
          if (isResponseReady(currentQuestion, currentResponse) && !isCurrentChecked) {
            e.preventDefault();
            handleCheckCurrent();
          }
        }
        return;
      }
      if (!isCurrentChecked && currentQuestion.type === 'multiple-choice' && currentQuestion.options) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQuestion.options.length) {
          e.preventDefault();
          setResponses((prev) => ({
            ...prev,
            [currentQuestion.id]: { type: 'multiple-choice', selectedIndex: num - 1 },
          }));
        }
      }
      if (e.key === 'Enter') {
        if (!isCurrentChecked && isResponseReady(currentQuestion, currentResponse)) {
          e.preventDefault();
          handleCheckCurrent();
        } else if (isCurrentChecked) {
          e.preventDefault();
          handleNextOrFinish();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quizFinished, currentQuestion, currentResponse, isCurrentChecked, handleCheckCurrent, handleNextOrFinish]);

  const missedQuestions = questions.filter((q) => !evaluateQuestionResponse(q, responses[q.id]));
  const scoreCount = questions.length - missedQuestions.length;
  const scorePercent = questions.length > 0 ? Math.round((scoreCount / questions.length) * 100) : 0;

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Immediate Feedback Quizzes
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Subject Quizzes
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80">
          Practice multiple-choice, true/false, matching, and short-answer questions with step-by-step explanations.
        </p>
      </header>

      {/* Selector Bar */}
      <section
        aria-label="Quiz configuration"
        className="liquid-glass rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div>
          <label
            htmlFor="quiz-subject"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Subject
          </label>
          <select
            id="quiz-subject"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value as SubjectId);
              setUnitId('all');
              resetQuiz(quizSeed + 1, null);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quiz-unit"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Unit
          </label>
          <select
            id="quiz-unit"
            value={unitId}
            onChange={(e) => {
              setUnitId(e.target.value);
              resetQuiz(quizSeed + 1, null);
            }}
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

        <div>
          <label
            htmlFor="quiz-difficulty"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Difficulty
          </label>
          <select
            id="quiz-difficulty"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value as Difficulty | 'mixed');
              resetQuiz(quizSeed + 1, null);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
          >
            <option value="mixed">Mixed Levels</option>
            <option value="foundational">Foundational</option>
            <option value="grade-level">Grade-Level</option>
            <option value="challenge">Challenge</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quiz-length"
            className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
          >
            Length
          </label>
          <select
            id="quiz-length"
            value={questionCount}
            onChange={(e) => {
              setQuestionCount(Number(e.target.value));
              resetQuiz(quizSeed + 1, null);
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
          </select>
        </div>
      </section>

      {quizFinished ? (
        <section
          aria-labelledby="quiz-summary-title"
          className="liquid-glass rounded-3xl p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-200/60 dark:border-pink-400/15 pb-5">
            <div>
              <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
                {activeSubject.name} Quiz Summary
              </p>
              <h2
                id="quiz-summary-title"
                className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 tabular-nums"
              >
                You scored {scoreCount} out of {questions.length} ({scorePercent}%)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {missedQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => resetQuiz(quizSeed + 1, missedQuestions)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-amber-900 dark:text-amber-100 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-500/40 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  Retry Missed ({missedQuestions.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => resetQuiz(quizSeed + 1, null)}
                className="liquid-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>New Quiz</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const ok = evaluateQuestionResponse(q, responses[q.id]);
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-2xl border ${
                    ok
                      ? 'bg-emerald-50/75 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-500/35'
                      : 'bg-rose-50/85 dark:bg-rose-950/60 border-rose-200 dark:border-rose-500/35'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {ok ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-rose-700 dark:text-rose-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold text-rose-950 dark:text-pink-50">
                        {idx + 1}. <RichInlineText text={q.prompt} />
                      </p>
                      <p className="text-rose-900/85 dark:text-pink-100/90">
                        <span className="font-medium">Answer:</span>{' '}
                        <RichInlineText text={formatCorrectAnswerText(q)} />
                      </p>
                      <p className="text-rose-800/80 dark:text-pink-200/80 text-xs">
                        <RichInlineText text={q.explanation} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        currentQuestion && (
          <section className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs font-medium text-rose-800 dark:text-pink-200 tabular-nums">
              <span>
                Question {currentIdx + 1} of {questions.length} · {currentQuestion.topicLabel}
              </span>
              <span className="capitalize">{currentQuestion.type.replace('-', ' ')}</span>
            </div>

            <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-pink-600 transition-all"
                style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
              />
            </div>

            <h2 className="font-display font-semibold text-xl text-rose-950 dark:text-pink-50 leading-snug">
              <RichInlineText text={currentQuestion.prompt} />
            </h2>

            {/* Multiple Choice */}
            {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
              <fieldset className="space-y-2.5">
                <legend className="sr-only">Multiple choice options</legend>
                {currentQuestion.options.map((opt, idx) => {
                  const selected =
                    currentResponse?.type === 'multiple-choice' &&
                    currentResponse.selectedIndex === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;
                  let cls =
                    'bg-white/80 dark:bg-rose-950/55 border-rose-200/80 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65';
                  if (isCurrentChecked) {
                    if (isCorrectOpt)
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-500/60 text-emerald-950 dark:text-emerald-100';
                    else if (selected)
                      cls =
                        'bg-rose-100 dark:bg-rose-900/70 border-rose-400 text-rose-950 dark:text-rose-100';
                  } else if (selected) {
                    cls =
                      'bg-pink-50 dark:bg-pink-950/70 border-pink-500 dark:border-pink-400 text-rose-950 dark:text-pink-50';
                  }

                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${cls}`}
                    >
                      <input
                        type="radio"
                        disabled={isCurrentChecked}
                        name={`quiz-q-${currentQuestion.id}`}
                        checked={selected}
                        onChange={() =>
                          setResponses((prev) => ({
                            ...prev,
                            [currentQuestion.id]: { type: 'multiple-choice', selectedIndex: idx },
                          }))
                        }
                        className="mt-0.5 accent-pink-600"
                      />
                      <span className="text-sm sm:text-base">
                        <RichInlineText text={opt} />
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            {/* True / False */}
            {currentQuestion.type === 'true-false' && (
              <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <legend className="sr-only">True or False</legend>
                {[true, false].map((val) => {
                  const selected =
                    currentResponse?.type === 'true-false' &&
                    currentResponse.selectedBoolean === val;
                  const isCorrectOpt = val === currentQuestion.correctBoolean;
                  let cls =
                    'bg-white/80 dark:bg-rose-950/55 border-rose-200/80 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65';
                  if (isCurrentChecked) {
                    if (isCorrectOpt)
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-500/60 text-emerald-950 dark:text-emerald-100';
                    else if (selected)
                      cls =
                        'bg-rose-100 dark:bg-rose-900/70 border-rose-400 text-rose-950 dark:text-rose-100';
                  } else if (selected) {
                    cls =
                      'bg-pink-50 dark:bg-pink-950/70 border-pink-500 dark:border-pink-400 text-rose-950 dark:text-pink-50';
                  }

                  return (
                    <label
                      key={String(val)}
                      className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${cls}`}
                    >
                      <input
                        type="radio"
                        disabled={isCurrentChecked}
                        name={`quiz-tf-${currentQuestion.id}`}
                        checked={selected}
                        onChange={() =>
                          setResponses((prev) => ({
                            ...prev,
                            [currentQuestion.id]: { type: 'true-false', selectedBoolean: val },
                          }))
                        }
                        className="accent-pink-600"
                      />
                      <span className="font-medium text-sm sm:text-base">
                        {val ? 'True' : 'False'}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            )}

            {/* Matching */}
            {currentQuestion.type === 'matching' && currentQuestion.pairs && (
              <div className="space-y-3">
                {currentQuestion.pairs.map((pair, pIdx) => {
                  const currentMatches =
                    currentResponse?.type === 'matching' ? currentResponse.matches : {};
                  const chosen = currentMatches[pair.left] ?? '';
                  const pairOk = chosen === pair.right;
                  return (
                    <div
                      key={pair.left}
                      className={`grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3.5 rounded-xl ${
                        isCurrentChecked
                          ? pairOk
                            ? 'bg-emerald-50 dark:bg-emerald-950/55 border border-emerald-300 dark:border-emerald-500/40'
                            : 'bg-rose-50 dark:bg-rose-950/65 border border-rose-300 dark:border-rose-500/40'
                          : 'bg-rose-50/55 dark:bg-rose-950/50 border border-rose-200/40 dark:border-pink-400/15'
                      }`}
                    >
                      <span className="sm:col-span-5 font-medium text-sm text-rose-950 dark:text-pink-50">
                        {pIdx + 1}. {pair.left}
                      </span>
                      <div className="sm:col-span-7">
                        <label htmlFor={`match-${currentQuestion.id}-${pIdx}`} className="sr-only">
                          Match for {pair.left}
                        </label>
                        <select
                          id={`match-${currentQuestion.id}-${pIdx}`}
                          disabled={isCurrentChecked}
                          value={chosen}
                          onChange={(e) =>
                            setResponses((prev) => ({
                              ...prev,
                              [currentQuestion.id]: {
                                type: 'matching',
                                matches: {
                                  ...(prev[currentQuestion.id]?.type === 'matching'
                                    ? (prev[currentQuestion.id] as { type: 'matching'; matches: Record<string, string> }).matches
                                    : {}),
                                  [pair.left]: e.target.value,
                                },
                              },
                            }))
                          }
                          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-rose-950/75 border border-rose-200 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                        >
                          <option value="">Select matching meaning...</option>
                          {(matchingOptionsByQuestion[currentQuestion.id] ?? []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Short Answer */}
            {currentQuestion.type === 'short-answer' && (
              <div className="space-y-2">
                <label
                  htmlFor={`short-${currentQuestion.id}`}
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100"
                >
                  Your answer
                </label>
                <input
                  id={`short-${currentQuestion.id}`}
                  type="text"
                  disabled={isCurrentChecked}
                  value={currentResponse?.type === 'short-answer' ? currentResponse.text : ''}
                  onChange={(e) =>
                    setResponses((prev) => ({
                      ...prev,
                      [currentQuestion.id]: { type: 'short-answer', text: e.target.value },
                    }))
                  }
                  placeholder="Type your concise answer here..."
                  className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-rose-950/60 border border-rose-200/90 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                />
              </div>
            )}

            {/* Immediate Feedback Banner */}
            {isCurrentChecked && (
              <div
                role="status"
                className={`p-4 rounded-2xl border space-y-1 ${
                  isCurrentCorrect
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/55 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100'
                    : 'bg-rose-50/95 dark:bg-rose-950/65 border-rose-300 dark:border-rose-500/40 text-rose-950 dark:text-rose-100'
                }`}
              >
                <p className="font-display font-semibold text-sm flex items-center gap-2">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                      <span>Correct!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-300" aria-hidden="true" />
                      <span>Not quite — Answer: {formatCorrectAnswerText(currentQuestion)}</span>
                    </>
                  )}
                </p>
                <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            {isCurrentChecked && currentIdx + 1 >= questions.length && (
              <div className="space-y-1.5 pt-2 border-t border-rose-200/60 dark:border-pink-400/15">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="quiz-work-reflection"
                    className="text-xs font-semibold text-rose-950 dark:text-pink-100"
                  >
                    Show Your Work — Explain how you solved these questions (optional, shared with Admin)
                  </label>
                  <span className="text-xs font-mono tabular-nums text-rose-800/80 dark:text-pink-200/80">
                    Focus: {Math.floor(activeSeconds / 60)}m {String(activeSeconds % 60).padStart(2, '0')}s
                  </span>
                </div>
                <textarea
                  id="quiz-work-reflection"
                  rows={2}
                  maxLength={500}
                  value={workReflection}
                  onChange={(e) => setWorkReflection(e.target.value)}
                  placeholder="Write a quick note about a strategy or rule you used on this quiz..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/90 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                />
              </div>
            )}

            {/* Footer Action */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs font-mono tabular-nums text-rose-800/75 dark:text-pink-200/75">
                Focused: {Math.floor(activeSeconds / 60)}m {String(activeSeconds % 60).padStart(2, '0')}s
                {tabSwitches > 0 ? ` · ${tabSwitches} tab switch${tabSwitches === 1 ? '' : 'es'}` : ''}
              </span>

              {!isCurrentChecked ? (
                <button
                  type="button"
                  disabled={!isResponseReady(currentQuestion, currentResponse)}
                  onClick={handleCheckCurrent}
                  className="liquid-btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  className="liquid-btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <span>
                    {currentIdx + 1 < questions.length ? 'Next Question' : 'View Score Summary'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        )
      )}
    </div>
  );
}
