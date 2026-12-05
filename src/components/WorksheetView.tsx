import { useEffect, useState } from 'react';
import { BookmarkCheck, Download, Eye, EyeOff, FileText, Printer, Trash2 } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type { Difficulty, GeneratedWorksheet, SubjectId, UserProgressState } from '../types/study';
import { generateWorksheet, getSubjectById } from '../utils/studyEngine';
import { RichInlineText } from './RichInlineText';

interface WorksheetViewProps {
  initialSubjectId?: SubjectId;
  initialUnitId?: string;
  progress: UserProgressState;
  onSaveWorksheet: (worksheet: GeneratedWorksheet) => void;
  onDeleteWorksheet: (worksheetId: string) => void;
  onPrintWorksheet?: (worksheet: GeneratedWorksheet) => void;
}

export function WorksheetView({
  initialSubjectId = 'mathematics',
  initialUnitId = 'all',
  progress,
  onSaveWorksheet,
  onDeleteWorksheet,
  onPrintWorksheet,
}: WorksheetViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>(initialSubjectId);
  const [unitId, setUnitId] = useState<string>(initialUnitId);
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [studentLine, setStudentLine] = useState<string>(
    progress.preferences.studentName || 'Marie',
  );
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(true);
  const [formError, setFormError] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<string>('');

  const [activeWorksheet, setActiveWorksheet] = useState<GeneratedWorksheet>(() =>
    generateWorksheet({
      subjectId: initialSubjectId,
      unitId: initialUnitId,
      difficulty: 'mixed',
      questionCount: 5,
      studentNameLine: progress.preferences.studentName || 'Marie',
      seed: 101,
      extraQuestions: progress.customQuestions,
    }),
  );

  useEffect(() => {
    setSubjectId(initialSubjectId);
    setUnitId(initialUnitId);
  }, [initialSubjectId, initialUnitId]);

  // Auto-regenerate worksheet whenever subject, unit, difficulty, or questionCount changes
  useEffect(() => {
    const ws = generateWorksheet({
      subjectId,
      unitId,
      difficulty,
      questionCount: Math.max(3, Math.min(12, questionCount)),
      studentNameLine: studentLine,
      seed: 101,
      extraQuestions: progress.customQuestions,
    });
    setActiveWorksheet(ws);
  }, [subjectId, unitId, difficulty, questionCount, studentLine, progress.customQuestions?.length]);

  const activeSubjectObj = getSubjectById(subjectId);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(questionCount) || questionCount < 3 || questionCount > 12) {
      setFormError('Please select between 3 and 12 questions for a printable worksheet.');
      return;
    }
    setFormError('');
    setSavedNotice('');
    const ws = generateWorksheet({
      subjectId,
      unitId,
      difficulty,
      questionCount,
      studentNameLine: studentLine,
      seed: Date.now(),
      extraQuestions: progress.customQuestions,
    });
    setActiveWorksheet(ws);
  };

  const handleSave = () => {
    onSaveWorksheet(activeWorksheet);
    setSavedNotice('Worksheet saved locally to your library.');
  };

  const handleDownloadText = () => {
    const lines: string[] = [
      `MARIE'S STUDY PLAN — CLASSROOM WORKSHEET`,
      `${activeWorksheet.title}`,
      `Student: ${activeWorksheet.studentNameLine}    Date: _______________`,
      `Difficulty: ${activeWorksheet.difficulty}    Source: ${activeWorksheet.sourceNote}`,
      ``,
      `Instructions: ${activeWorksheet.instructions}`,
      `------------------------------------------------------------`,
      ``,
    ];

    for (const q of activeWorksheet.questions) {
      lines.push(`${q.number}. [${q.topicLabel}] ${q.prompt}`);
      if (q.options) {
        q.options.forEach((opt, i) => {
          lines.push(`   ${String.fromCharCode(65 + i)}) ${opt}`);
        });
      }
      if (q.pairs) {
        q.pairs.forEach((p, i) => {
          lines.push(`   ${i + 1}. ${p.left}   [ ___ ]`);
        });
        lines.push(`   Choices: ${q.pairs.map((p) => p.right).join(' | ')}`);
      }
      for (let l = 0; l < q.writingLines; l++) {
        lines.push(`   ____________________________________________________________`);
      }
      lines.push('');
    }

    lines.push(`==================== ANSWER KEY ====================`);
    for (const q of activeWorksheet.questions) {
      lines.push(`${q.number}. ${q.answerText}`);
      lines.push(`   Explanation: ${q.explanation}`);
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeWorksheet.subjectId}-worksheet.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const isAlreadySaved = progress.savedWorksheets.some((w) => w.id === activeWorksheet.id);

  return (
    <div className="space-y-6 max-w-5xl">
      <header className="no-print space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Printable Classroom Studio
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Worksheet Generator
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80">
          Create clean, printer-ready classroom worksheets with generous writing space and a separate answer key. Printing automatically removes all glass and color effects.
        </p>
      </header>

      {/* Generator Controls (Hidden when printing) */}
      <form
        onSubmit={handleGenerate}
        noValidate
        className="no-print liquid-glass rounded-3xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label
              htmlFor="ws-subject"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Subject
            </label>
            <select
              id="ws-subject"
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value as SubjectId);
                setUnitId('all');
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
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
              htmlFor="ws-unit"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Unit
            </label>
            <select
              id="ws-unit"
              value={unitId}
              onChange={(e) => setUnitId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value="all">All {activeSubjectObj.name} Units</option>
              {activeSubjectObj.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ws-difficulty"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Difficulty
            </label>
            <select
              id="ws-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | 'mixed')}
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value="mixed">Mixed</option>
              <option value="foundational">Foundational</option>
              <option value="grade-level">Grade-Level</option>
              <option value="challenge">Challenge</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ws-count"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Questions (3–12)
            </label>
            <input
              id="ws-count"
              type="number"
              min={3}
              max={12}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="ws-student"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Name on header
            </label>
            <input
              id="ws-student"
              type="text"
              value={studentLine}
              onChange={(e) => setStudentLine(e.target.value)}
              placeholder="Marie"
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>
        </div>

        {formError && (
          <p
            role="alert"
            className="text-sm font-medium text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-500/40 rounded-xl px-4 py-2"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80">{activeWorksheet.sourceNote}</p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="liquid-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Generate Worksheet</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isAlreadySaved}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <BookmarkCheck className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>{isAlreadySaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <Download className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Download .txt</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onPrintWorksheet?.(activeWorksheet);
                window.print();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-rose-950 dark:bg-pink-600 hover:bg-rose-900 dark:hover:bg-pink-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Worksheet</span>
            </button>
          </div>
        </div>

        {savedNotice && (
          <p role="status" className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
            {savedNotice}
          </p>
        )}
      </form>

      {/* Answer Key Screen Toggle */}
      <div className="no-print flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowAnswerKey((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          {showAnswerKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showAnswerKey ? 'Hide Answer Key' : 'Show Answer Key'}</span>
        </button>

        {progress.savedWorksheets.length > 0 && (
          <span className="text-xs text-rose-800/80 dark:text-pink-200/80 tabular-nums">
            {progress.savedWorksheets.length} saved worksheet{progress.savedWorksheets.length > 1 ? 's' : ''} below
          </span>
        )}
      </div>

      {/* Classroom Printable Paper Sheet (Always clean crisp paper) */}
      <section
        aria-label="Printable classroom worksheet"
        className="print-sheet bg-white text-slate-900 rounded-2xl border border-rose-200/80 dark:border-pink-400/25 shadow-sm p-8 sm:p-10 space-y-6"
      >
        {/* Classroom Header */}
        <div className="border-b-2 border-slate-800 pb-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-semibold tracking-wide text-slate-600">
              Marie’s Study Plan · Grade 7 Practice Sheet
            </span>
            <span className="text-xs text-slate-600 capitalize">
              Level: {activeWorksheet.difficulty.replace('-', ' ')}
            </span>
          </div>

          <h2 className="font-display font-bold text-2xl text-slate-900">
            {activeWorksheet.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
            <div className="border-b border-slate-400 pb-1">
              <span className="font-semibold">Name:</span> {activeWorksheet.studentNameLine}
            </div>
            <div className="border-b border-slate-400 pb-1">
              <span className="font-semibold">Date:</span> __________________________
            </div>
          </div>
        </div>

        {/* Instructions */}
        <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <strong className="font-semibold text-slate-900">Instructions:</strong>{' '}
          {activeWorksheet.instructions}
        </p>

        {/* Questions with Generous Writing Space */}
        <ol className="space-y-6">
          {activeWorksheet.questions.map((q) => (
            <li key={q.number} className="print-avoid-break space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-medium text-base text-slate-900">
                  <span className="font-bold mr-1.5">{q.number}.</span>
                  <RichInlineText text={q.prompt} />
                </p>
                <span className="text-xs text-slate-500 shrink-0">{q.topicLabel}</span>
              </div>

              {q.type === 'multiple-choice' && q.options && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6 text-sm text-slate-800">
                  {q.options.map((opt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="inline-block w-4 h-4 rounded-full border border-slate-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>{String.fromCharCode(65 + idx)}.</strong> <RichInlineText text={opt} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {q.type === 'true-false' && (
                <div className="flex items-center gap-8 pl-6 text-sm text-slate-800">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block w-4 h-4 rounded-full border border-slate-500" />
                    <span>True</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block w-4 h-4 rounded-full border border-slate-500" />
                    <span>False</span>
                  </span>
                </div>
              )}

              {q.type === 'matching' && q.pairs && (
                <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-800">
                  <div className="space-y-2">
                    {q.pairs.map((p, i) => (
                      <div key={p.left} className="flex items-center gap-2">
                        <span className="w-8 border-b border-slate-500 inline-block text-center">
                          &nbsp;
                        </span>
                        <span>
                          {i + 1}. {p.left}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {[...q.pairs]
                      .sort((a, b) => a.right.localeCompare(b.right))
                      .map((p, i) => (
                        <div key={p.right}>
                          <strong>{String.fromCharCode(65 + i)}.</strong> {p.right}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {q.writingLines > 0 && (
                <div className="pl-6 space-y-5 pt-2" aria-hidden="true">
                  {Array.from({ length: q.writingLines }).map((_, lineIdx) => (
                    <div key={lineIdx} className="border-b border-slate-400 h-5" />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* Separate Answer Key (Prints on new page) */}
        {showAnswerKey && (
          <div className="print-page-break border-t-2 border-dashed border-slate-300 pt-6 mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-900">
                Answer Key — {activeWorksheet.title}
              </h3>
              <span className="text-xs text-slate-500">For self-check after completion</span>
            </div>
            <ol className="space-y-2.5 text-sm text-slate-800">
              {activeWorksheet.questions.map((q) => (
                <li key={q.number}>
                  <p>
                    <strong className="text-slate-900">
                      {q.number}. <RichInlineText text={q.answerText} />
                    </strong>
                  </p>
                  <p className="text-xs text-slate-600">
                    <RichInlineText text={q.explanation} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {/* Saved Worksheets Library */}
      {progress.savedWorksheets.length > 0 && (
        <section
          aria-labelledby="saved-ws-heading"
          className="no-print liquid-glass rounded-2xl p-6 space-y-3"
        >
          <h2 id="saved-ws-heading" className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
            Saved Worksheets
          </h2>
          <ul className="divide-y divide-rose-200/50 dark:divide-pink-400/15">
            {progress.savedWorksheets.map((ws) => (
              <li
                key={ws.id}
                className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-rose-950 dark:text-pink-50">{ws.title}</p>
                  <p className="text-xs text-rose-800/75 dark:text-pink-200/75 tabular-nums">
                    {ws.questions.length} questions · Saved{' '}
                    {new Date(ws.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveWorksheet(ws)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-pink-700 dark:text-pink-100 bg-rose-50 dark:bg-pink-950/60 hover:bg-rose-100 dark:hover:bg-pink-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveWorksheet(ws);
                      window.requestAnimationFrame(() => {
                        onPrintWorksheet?.(ws);
                        window.print();
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteWorksheet(ws.id)}
                    aria-label={`Delete saved worksheet ${ws.title}`}
                    className="p-2 rounded-lg text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
