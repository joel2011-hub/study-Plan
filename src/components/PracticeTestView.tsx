import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, ClipboardCheck, Pause, Play, RotateCcw, XCircle } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type {
  Difficulty,
  QuizQuestion,
  SubjectId,
  TestAttemptRecord,
  UserProgressState,
} from '../types/study';
import {
  evaluatePracticeTest,
  evaluateQuestionResponse,
  formatCorrectAnswerText,
  getSubjectById,
  selectQuestions,
  shuffleArray,
  type UserQuestionResponse,
} from '../utils/studyEngine';
import { useStudyFocusTracker } from '../utils/useStudyFocusTracker';
import { RichInlineText } from './RichInlineText';

interface PracticeTestViewProps {
  progress: UserProgressState;
  onSaveTestAttempt: (
    attempt: TestAttemptRecord,
    proof?: { activeSeconds: number; tabSwitches: number; studentWorkNotes?: string },
  ) => void;
}

export function PracticeTestView({ progress, onSaveTestAttempt }: PracticeTestViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId | 'mixed'>('mixed');
  const [unitId, setUnitId] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('mixed');
  const [timed, setTimed] = useState<boolean>(false);
  const [timerMinutes, setTimerMinutes] = useState<number>(15);
  const [formError, setFormError] = useState<string>('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[] | null>(null);
  const [responses, setResponses] = useState<Record<string, UserQuestionResponse>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<ReturnType<
    typeof evaluatePracticeTest
  > | null>(null);
  const [testWorkNotes, setTestWorkNotes] = useState('');
  const { activeSeconds: focusSeconds, tabSwitches } = useStudyFocusTracker(
    `test-${activeQuestions ? activeQuestions.map((q) => q.id).join(',') : 'idle'}`,
    Boolean(activeQuestions && !submittedResult),
  );

  const selectedSubjectObj = subjectId === 'mixed' ? null : getSubjectById(subjectId);

  const matchingRightByQuestion = useMemo(() => {
    const map: Record<string, string[]> = {};
    if (!activeQuestions) return map;
    for (const q of activeQuestions) {
      if (q.type === 'matching' && q.pairs) {
        map[q.id] = shuffleArray(
          q.pairs.map((p) => p.right),
          q.id.length + activeQuestions.length,
        );
      }
    }
    return map;
  }, [activeQuestions]);

  // Timer tick when test is active & unsubmitted
  useEffect(() => {
    if (!activeQuestions || submittedResult || timerPaused) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuestions, submittedResult, timerPaused]);

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(questionCount) || questionCount < 3 || questionCount > 25) {
      setFormError('Please choose between 3 and 25 questions for your practice test.');
      return;
    }
    if (timed && (!Number.isFinite(timerMinutes) || timerMinutes < 3 || timerMinutes > 90)) {
      setFormError('Optional timer duration must be between 3 and 90 minutes.');
      return;
    }

    setFormError('');
    setIsGenerating(true);

    window.setTimeout(() => {
      const selected = selectQuestions({
        subjectId,
        unitId: subjectId === 'mixed' ? 'all' : unitId,
        difficulty,
        count: questionCount,
        seed: Date.now(),
        extraQuestions: progress.customQuestions,
      });
      setActiveQuestions(selected);
      setResponses({});
      setElapsedSeconds(0);
      setTimerPaused(false);
      setSubmittedResult(null);
      setIsGenerating(false);
    }, 180);
  };

  const handleSubmitTest = () => {
    if (!activeQuestions) return;
    const result = evaluatePracticeTest(activeQuestions, responses);
    setSubmittedResult(result);

    onSaveTestAttempt(
      {
        id: `test-${Date.now()}`,
        createdAt: new Date().toISOString(),
        subjectId,
        unitId: subjectId === 'mixed' ? 'all' : unitId,
        difficulty,
        questionCount: result.totalCount,
        correctCount: result.correctCount,
        timed,
        elapsedSeconds: Math.max(elapsedSeconds, focusSeconds),
        topicBreakdown: result.topicBreakdown,
      },
      {
        activeSeconds: Math.max(elapsedSeconds, focusSeconds),
        tabSwitches,
        studentWorkNotes: testWorkNotes.trim() || undefined,
      },
    );
    setTestWorkNotes('');
  };

  const remainingSeconds = Math.max(0, timerMinutes * 60 - elapsedSeconds);
  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Custom Practice Tests
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Practice Test Builder
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80">
          Build a longer practice test by subject, unit, question count, and difficulty—with an optional gentle timer and topic breakdown.
        </p>
      </header>

      {/* Builder Screen */}
      {!activeQuestions && (
        <>
          <form
            onSubmit={handleStartTest}
            noValidate
            className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/60 dark:border-pink-400/15 pb-4">
              <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
                Configure Your Practice Test
              </h2>
              <span className="text-xs text-rose-800/80 dark:text-pink-200/80">
                Assembled locally from curriculum & AI question banks
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="test-subject"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Subject
                </label>
                <select
                  id="test-subject"
                  value={subjectId}
                  onChange={(e) => {
                    setSubjectId(e.target.value as SubjectId | 'mixed');
                    setUnitId('all');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                >
                  <option value="mixed">Mixed Review (All 11 Subjects)</option>
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="test-unit"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Unit
                </label>
                <select
                  id="test-unit"
                  disabled={subjectId === 'mixed'}
                  value={subjectId === 'mixed' ? 'all' : unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 disabled:opacity-55 focus:outline-none focus:ring-2 focus:ring-pink-600"
                >
                  <option value="all">
                    {selectedSubjectObj ? `All ${selectedSubjectObj.name} Units` : 'All Subjects'}
                  </option>
                  {selectedSubjectObj?.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="test-count"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Number of questions (3–25)
                </label>
                <input
                  id="test-count"
                  type="number"
                  min={3}
                  max={25}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
                />
              </div>

              <div>
                <label
                  htmlFor="test-difficulty"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Difficulty level
                </label>
                <select
                  id="test-difficulty"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty | 'mixed')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                >
                  <option value="mixed">Mixed Difficulty</option>
                  <option value="foundational">Foundational</option>
                  <option value="grade-level">Grade-Level</option>
                  <option value="challenge">Challenge</option>
                </select>
              </div>
            </div>

            {/* Optional Timer */}
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 flex flex-wrap items-center justify-between gap-4">
              <label className="inline-flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => setTimed(e.target.checked)}
                  className="w-4 h-4 accent-pink-600 rounded"
                />
                <span className="text-sm font-medium text-rose-950 dark:text-pink-50">
                  Enable optional practice timer (untimed by default)
                </span>
              </label>

              {timed && (
                <div className="flex items-center gap-2">
                  <label htmlFor="timer-mins" className="text-xs font-medium text-rose-900 dark:text-pink-100">
                    Minutes:
                  </label>
                  <input
                    id="timer-mins"
                    type="number"
                    min={3}
                    max={90}
                    value={timerMinutes}
                    onChange={(e) => setTimerMinutes(Number(e.target.value))}
                    className="w-20 px-3 py-1.5 rounded-lg bg-white dark:bg-rose-950/75 border border-rose-200 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>
              )}
            </div>

            {formError && (
              <p
                role="alert"
                className="text-sm font-medium text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-500/40 rounded-xl px-4 py-2.5"
              >
                {formError}
              </p>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={isGenerating}
                className="liquid-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>{isGenerating ? 'Building test...' : 'Start Practice Test'}</span>
              </button>
            </div>
          </form>

          {/* Previous Test History */}
          <section aria-labelledby="test-history-heading" className="liquid-glass rounded-2xl p-6 space-y-3">
            <h2 id="test-history-heading" className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
              Recent Practice Test Scores
            </h2>
            {progress.testHistory.length === 0 ? (
              <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
                No practice tests completed yet. Build one above to see topic-by-topic insights here.
              </p>
            ) : (
              <ul className="divide-y divide-rose-200/50 dark:divide-pink-400/15">
                {progress.testHistory.slice(0, 5).map((attempt) => {
                  const pct = Math.round((attempt.correctCount / Math.max(1, attempt.questionCount)) * 100);
                  const subjName =
                    attempt.subjectId === 'mixed'
                      ? 'Mixed Review'
                      : getSubjectById(attempt.subjectId).name;
                  return (
                    <li
                      key={attempt.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-rose-950 dark:text-pink-50">
                          {subjName} · {attempt.questionCount} questions
                        </p>
                        <p className="text-xs text-rose-800/75 dark:text-pink-200/75">
                          {new Date(attempt.createdAt).toLocaleDateString()} ·{' '}
                          {attempt.timed ? 'Timed' : 'Untimed'}
                        </p>
                      </div>
                      <span className="font-display font-bold text-base text-pink-700 dark:text-pink-300 tabular-nums">
                        {attempt.correctCount}/{attempt.questionCount} ({pct}%)
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}

      {/* Active Practice Test Runner */}
      {activeQuestions && !submittedResult && (
        <div className="space-y-6">
          <div className="liquid-glass rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-medium text-rose-950 dark:text-pink-50 tabular-nums">
              <span>{activeQuestions.length} questions</span>
              <span aria-hidden="true"> · </span>
              <span>
                Answered {Object.keys(responses).length}/{activeQuestions.length}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {timed ? (
                <div className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-rose-950 dark:text-pink-50 tabular-nums">
                  <Clock className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
                  <span>
                    {remainingSeconds > 0
                      ? `${formatClock(remainingSeconds)} left`
                      : 'Time elapsed (take your time finishing!)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerPaused((p) => !p)}
                    aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
                    className="p-1.5 rounded-lg bg-white/80 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    {timerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ) : (
                <span className="text-xs font-medium text-rose-700 dark:text-pink-300">
                  Untimed mode
                </span>
              )}

              <button
                type="button"
                onClick={() => setActiveQuestions(null)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Cancel
              </button>
            </div>
            <div className="w-full space-y-3">
              <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
                <div
                  className="h-full rounded-full bg-pink-600 transition-all"
                  style={{
                    width: `${Math.round((Object.keys(responses).length / Math.max(1, activeQuestions.length)) * 100)}%`,
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5" aria-label="Jump to question">
                {activeQuestions.map((q, idx) => {
                  const answered = Boolean(responses[q.id]);
                  return (
                    <a
                      key={q.id}
                      href={`#pt-q-${idx + 1}`}
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-semibold inline-flex items-center justify-center tabular-nums transition-colors ${
                        answered
                          ? 'bg-pink-600 text-white'
                          : 'bg-white/80 dark:bg-rose-950/60 text-rose-900 dark:text-pink-100 border border-rose-200 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-rose-900/60'
                      }`}
                    >
                      {idx + 1}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {activeQuestions.map((q, idx) => {
              const res = responses[q.id];
              return (
                <article id={`pt-q-${idx + 1}`} key={q.id} className="liquid-glass rounded-2xl p-6 space-y-4 scroll-mt-20">
                  <div className="flex items-center justify-between text-xs text-rose-800/80 dark:text-pink-200/80">
                    <span>
                      Question {idx + 1} · {getSubjectById(q.subjectId).name} · {q.topicLabel}
                    </span>
                    <span className="capitalize">{q.difficulty.replace('-', ' ')}</span>
                  </div>

                  <h2 className="font-display font-semibold text-lg text-rose-950 dark:text-pink-50">
                    <RichInlineText text={q.prompt} />
                  </h2>

                  {q.type === 'multiple-choice' && q.options && (
                    <fieldset className="space-y-2">
                      <legend className="sr-only">Question {idx + 1} options</legend>
                      {q.options.map((opt, optIdx) => {
                        const checked =
                          res?.type === 'multiple-choice' && res.selectedIndex === optIdx;
                        return (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-pink-50 dark:bg-pink-950/70 border-pink-500 dark:border-pink-400 text-rose-950 dark:text-pink-50'
                                : 'bg-white/75 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`pt-${q.id}`}
                              checked={checked}
                              onChange={() =>
                                setResponses((prev) => ({
                                  ...prev,
                                  [q.id]: { type: 'multiple-choice', selectedIndex: optIdx },
                                }))
                              }
                              className="mt-0.5 accent-pink-600"
                            />
                            <span className="text-sm">
                              <RichInlineText text={opt} />
                            </span>
                          </label>
                        );
                      })}
                    </fieldset>
                  )}

                  {q.type === 'true-false' && (
                    <fieldset className="grid grid-cols-2 gap-3">
                      <legend className="sr-only">Question {idx + 1} True or False</legend>
                      {[true, false].map((val) => {
                        const checked = res?.type === 'true-false' && res.selectedBoolean === val;
                        return (
                          <label
                            key={String(val)}
                            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer ${
                              checked
                                ? 'bg-pink-50 dark:bg-pink-950/70 border-pink-500 dark:border-pink-400 text-rose-950 dark:text-pink-50'
                                : 'bg-white/75 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`pt-tf-${q.id}`}
                              checked={checked}
                              onChange={() =>
                                setResponses((prev) => ({
                                  ...prev,
                                  [q.id]: { type: 'true-false', selectedBoolean: val },
                                }))
                              }
                              className="accent-pink-600"
                            />
                            <span className="text-sm font-medium">{val ? 'True' : 'False'}</span>
                          </label>
                        );
                      })}
                    </fieldset>
                  )}

                  {q.type === 'matching' && q.pairs && (
                    <div className="space-y-2.5">
                      {q.pairs.map((pair, pIdx) => {
                        const currentMatches = res?.type === 'matching' ? res.matches : {};
                        return (
                          <div
                            key={pair.left}
                            className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-3 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20"
                          >
                            <span className="sm:col-span-5 text-sm font-medium text-rose-950 dark:text-pink-50">
                              {pair.left}
                            </span>
                            <div className="sm:col-span-7">
                              <label htmlFor={`pt-match-${q.id}-${pIdx}`} className="sr-only">
                                Match for {pair.left}
                              </label>
                              <select
                                id={`pt-match-${q.id}-${pIdx}`}
                                value={currentMatches[pair.left] ?? ''}
                                onChange={(e) =>
                                  setResponses((prev) => ({
                                    ...prev,
                                    [q.id]: {
                                      type: 'matching',
                                      matches: {
                                        ...(prev[q.id]?.type === 'matching'
                                          ? (prev[q.id] as { type: 'matching'; matches: Record<string, string> }).matches
                                          : {}),
                                        [pair.left]: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-rose-950/75 border border-rose-200 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                              >
                                <option value="">Choose match...</option>
                                {(matchingRightByQuestion[q.id] ?? []).map((opt) => (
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

                  {q.type === 'short-answer' && (
                    <div>
                      <label htmlFor={`pt-short-${q.id}`} className="sr-only">
                        Short answer for question {idx + 1}
                      </label>
                      <input
                        id={`pt-short-${q.id}`}
                        type="text"
                        value={res?.type === 'short-answer' ? res.text : ''}
                        onChange={(e) =>
                          setResponses((prev) => ({
                            ...prev,
                            [q.id]: { type: 'short-answer', text: e.target.value },
                          }))
                        }
                        placeholder="Enter your answer..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white/90 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="liquid-glass rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="test-work-reflection"
                className="text-xs font-semibold text-rose-950 dark:text-pink-100"
              >
                Show Your Work — Summarize strategies or tricky problems from this test (shared with Admin)
              </label>
              <span className="text-xs font-mono tabular-nums text-rose-800/80 dark:text-pink-200/80">
                Active focus: {Math.floor(focusSeconds / 60)}m {String(focusSeconds % 60).padStart(2, '0')}s
                {tabSwitches > 0 ? ` · ${tabSwitches} tab switch${tabSwitches === 1 ? '' : 'es'}` : ''}
              </span>
            </div>
            <textarea
              id="test-work-reflection"
              rows={2}
              maxLength={500}
              value={testWorkNotes}
              onChange={(e) => setTestWorkNotes(e.target.value)}
              placeholder="Write 1–2 sentences explaining your work or any question you found challenging..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitTest}
                className="liquid-btn-primary px-7 py-3 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Submit Practice Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results & Topic Breakdown */}
      {activeQuestions && submittedResult && (
        <section className="space-y-6">
          <div className="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
                Practice Test Results
              </p>
              <h2 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50 tabular-nums">
                {submittedResult.correctCount} / {submittedResult.totalCount} Correct (
                {submittedResult.percentage}%)
              </h2>
              <p className="text-sm text-rose-800/80 dark:text-pink-200/80 tabular-nums">
                Time spent: {formatClock(elapsedSeconds)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveQuestions(null)}
              className="liquid-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Build New Test</span>
            </button>
          </div>

          {/* Results by Topic */}
          <div className="liquid-glass rounded-2xl p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
              Results by Topic
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {submittedResult.topicBreakdown.map((item) => {
                const pct = Math.round((item.correct / Math.max(1, item.total)) * 100);
                return (
                  <div
                    key={item.topicLabel}
                    className="p-4 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-rose-950 dark:text-pink-50">
                        {item.topicLabel}
                      </span>
                      <span className="font-semibold text-pink-700 dark:text-pink-300 tabular-nums">
                        {item.correct}/{item.total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-pink-600"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review All Questions */}
          <div className="liquid-glass rounded-2xl p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
              Answer Explanations
            </h3>
            <div className="space-y-3">
              {activeQuestions.map((q, idx) => {
                const isOk = evaluateQuestionResponse(q, responses[q.id]);
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-2xl border space-y-1.5 ${
                      isOk
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-500/35'
                        : 'bg-rose-50/90 dark:bg-rose-950/60 border-rose-300 dark:border-rose-500/35'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isOk ? (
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
                        <p className="text-rose-950 dark:text-pink-100">
                          <span className="font-medium">Correct Answer:</span>{' '}
                          <RichInlineText text={formatCorrectAnswerText(q)} />
                        </p>
                        <p className="text-rose-800/85 dark:text-pink-200/80 text-xs leading-relaxed">
                          <RichInlineText text={q.explanation} />
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
