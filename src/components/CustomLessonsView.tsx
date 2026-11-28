import { useState } from 'react';
import {
  BookPlus,
  CheckCircle2,
  Edit3,
  Layers,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type {
  Difficulty,
  Flashcard,
  Lesson,
  QuizQuestion,
  SubjectId,
  UserProgressState,
} from '../types/study';
import {
  getSubjectById,
  normalizeAiLessonPayload,
  normalizeAiStudyPackPayload,
} from '../utils/studyEngine';
import { StudyCoachPanel } from './StudyCoachPanel';
import { SubjectBadge } from './SubjectBadge';

interface CustomLessonsViewProps {
  progress: UserProgressState;
  onSaveCustomLesson: (lesson: Lesson) => void;
  onDeleteCustomLesson: (lessonId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onAddCustomStudyPack: (flashcards: Flashcard[], questions: QuizQuestion[]) => void;
  onOpenFlashcards: (subjectId: SubjectId) => void;
  onOpenQuiz: (subjectId: SubjectId) => void;
}

export function CustomLessonsView({
  progress,
  onSaveCustomLesson,
  onDeleteCustomLesson,
  onOpenLesson,
  onAddCustomStudyPack,
  onOpenFlashcards,
  onOpenQuiz,
}: CustomLessonsViewProps) {
  // AI Lesson Builder state
  const [aiTopic, setAiTopic] = useState('');
  const [aiSubjectId, setAiSubjectId] = useState<SubjectId>('earth-science');
  const [aiCustomLabel, setAiCustomLabel] = useState('');
  const [aiDifficulty, setAiDifficulty] = useState<Difficulty>('grade-level');
  const [aiNotes, setAiNotes] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiStatus, setAiStatus] = useState('');

  // Manual / Editable Lesson Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState<SubjectId>('english');
  const [customSubjectLabel, setCustomSubjectLabel] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('grade-level');
  const [estimatedMinutes, setEstimatedMinutes] = useState(12);
  const [summary, setSummary] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [vocabText, setVocabText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [checkQuestion, setCheckQuestion] = useState('');
  const [checkCorrectOption, setCheckCorrectOption] = useState('');
  const [checkWrongOption, setCheckWrongOption] = useState('');
  const [formError, setFormError] = useState('');
  const [formSavedMsg, setFormSavedMsg] = useState('');

  // AI Study Pack generation status per lesson
  const [packLoadingId, setPackLoadingId] = useState<string | null>(null);
  const [packNotice, setPackNotice] = useState<{ lessonId: string; text: string; isError?: boolean } | null>(null);

  const resetManualForm = () => {
    setEditingId(null);
    setTitle('');
    setCustomSubjectLabel('');
    setDifficulty('grade-level');
    setEstimatedMinutes(12);
    setSummary('');
    setObjectivesText('');
    setVocabText('');
    setBodyText('');
    setCheckQuestion('');
    setCheckCorrectOption('');
    setCheckWrongOption('');
    setFormError('');
  };

  const populateFormFromLesson = (lesson: Lesson) => {
    setEditingId(lesson.id);
    setTitle(lesson.title);
    setSubjectId(lesson.subjectId);
    setCustomSubjectLabel(lesson.customSubjectLabel ?? '');
    setDifficulty(lesson.difficulty);
    setEstimatedMinutes(lesson.estimatedMinutes);
    setSummary(lesson.summary);
    setObjectivesText(lesson.learningObjectives.join('\n'));
    setVocabText(
      lesson.keyVocabulary.map((v) => `${v.term}: ${v.definition}`).join('\n'),
    );
    setBodyText(
      lesson.sections
        .map((s) => `${s.heading}\n${s.paragraphs.join('\n')}`)
        .join('\n\n'),
    );
    setCheckQuestion(lesson.reviewCheck.question);
    setCheckCorrectOption(
      lesson.reviewCheck.options[lesson.reviewCheck.correctIndex] ?? '',
    );
    setCheckWrongOption(
      lesson.reviewCheck.options.find((_, i) => i !== lesson.reviewCheck.correctIndex) ?? '',
    );
    setFormError('');
    setFormSavedMsg('');
  };

  const handleGenerateWithAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim()) {
      setAiError('Please enter a topic you want to learn about.');
      return;
    }

    setAiError('');
    setAiStatus('');
    setAiLoading(true);

    try {
      const subjectLabel = aiCustomLabel.trim() || getSubjectById(aiSubjectId).name;
      const res = await fetch('/api/ai/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic.trim(),
          subjectName: subjectLabel,
          difficulty: aiDifficulty,
          notes: aiNotes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate lesson.');
      }

      const generated = normalizeAiLessonPayload(data.lesson ?? {}, {
        subjectId: aiSubjectId,
        customSubjectLabel: aiCustomLabel.trim() || undefined,
        difficulty: aiDifficulty,
      });

      onSaveCustomLesson(generated);
      setAiTopic('');
      setAiNotes('');
      setAiStatus(`Created "${generated.title}" and added it to My Lessons!`);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Unable to generate lesson right now. You can still write one manually below.',
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Please enter a lesson title.');
      return;
    }
    if (!bodyText.trim() && !summary.trim()) {
      setFormError('Please add either a short summary or study notes for this lesson.');
      return;
    }

    setFormError('');
    const subj = getSubjectById(subjectId);
    const existing = editingId
      ? progress.customLessons.find((l) => l.id === editingId)
      : undefined;

    const objectives = objectivesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const vocab = vocabText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const colonIdx = line.indexOf(':');
        if (colonIdx > 0) {
          return {
            term: line.slice(0, colonIdx).trim(),
            definition: line.slice(colonIdx + 1).trim(),
          };
        }
        return { term: line, definition: 'Key concept from your study notes.' };
      });

    const paragraphs = bodyText
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);

    const lesson: Lesson = {
      id: existing?.id ?? `custom-lesson-${Date.now()}`,
      subjectId,
      unitId: subj.units[0].id,
      title: title.trim(),
      summary: summary.trim() || paragraphs[0] || title.trim(),
      difficulty,
      estimatedMinutes: Math.max(5, Math.min(60, Number(estimatedMinutes) || 12)),
      learningObjectives:
        objectives.length > 0 ? objectives : [`Understand key ideas in ${title.trim()}.`],
      keyVocabulary: vocab,
      sections:
        paragraphs.length > 0
          ? [{ heading: 'Study Notes', paragraphs }]
          : [{ heading: 'Overview', paragraphs: [summary.trim()] }],
      workedExamples: existing?.workedExamples,
      reviewCheck: {
        question:
          checkQuestion.trim() || `Which statement best matches "${title.trim()}"?`,
        options: [
          checkCorrectOption.trim() || 'Focus on the key vocabulary and main concept.',
          checkWrongOption.trim() || 'Skip reviewing examples or definitions.',
        ],
        correctIndex: 0,
        explanation: 'Reviewing your notes and key terms helps lock in new knowledge.',
      },
      isCustom: true,
      customSubjectLabel: customSubjectLabel.trim() || undefined,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      aiGenerated: existing?.aiGenerated ?? false,
    };

    onSaveCustomLesson(lesson);
    setFormSavedMsg(editingId ? 'Custom lesson updated.' : 'Custom lesson saved to My Lessons!');
    resetManualForm();
  };

  const handleGenerateStudyPack = async (lesson: Lesson) => {
    setPackLoadingId(lesson.id);
    setPackNotice(null);

    try {
      const content = [
        lesson.summary,
        ...lesson.keyVocabulary.map((v) => `${v.term}: ${v.definition}`),
        ...lesson.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ].join('\n');

      const res = await fetch('/api/ai/generate-study-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: lesson.title,
          subjectName: lesson.customSubjectLabel || getSubjectById(lesson.subjectId).name,
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate flashcards and quiz questions.');
      }

      const normalized = normalizeAiStudyPackPayload(data, {
        subjectId: lesson.subjectId,
        unitId: lesson.unitId,
        difficulty: lesson.difficulty,
      });

      onAddCustomStudyPack(normalized.flashcards, normalized.questions);
      setPackNotice({
        lessonId: lesson.id,
        text: `Added ${normalized.flashcards.length} flashcards and ${normalized.questions.length} quiz questions to ${getSubjectById(lesson.subjectId).name}!`,
      });
    } catch (err) {
      setPackNotice({
        lessonId: lesson.id,
        text: err instanceof Error ? err.message : 'Unable to generate study pack right now.',
        isError: true,
      });
    } finally {
      setPackLoadingId(null);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Personal Curriculum & AI Studio
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          My Custom Lessons
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
          Add any topic you want to study—beyond the built-in units—either by writing your own notes or letting the AI Lesson Builder draft a structured lesson, flashcards, and practice questions for you.
        </p>
      </header>

      {/* Top Row: AI Lesson Builder + Open-Ended AI Study Coach */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleGenerateWithAi}
          noValidate
          className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-7 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white inline-flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
                AI Lesson Builder (Any Topic)
              </h2>
              <p className="text-xs text-rose-800/80 dark:text-pink-200/75">
                Type any topic—Astronomy, Robotics, World History, Piano Chords, or extra Math—and generate a full lesson.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label
                htmlFor="ai-lesson-topic"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                What do you want to study?
              </label>
              <input
                id="ai-lesson-topic"
                type="text"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="e.g. How black holes form, Adding unlike fractions, Beginner Spanish..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>

            <div>
              <label
                htmlFor="ai-lesson-subject"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Organize under subject
              </label>
              <select
                id="ai-lesson-subject"
                value={aiSubjectId}
                onChange={(e) => setAiSubjectId(e.target.value as SubjectId)}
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
                htmlFor="ai-custom-label"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Custom topic tag (optional)
              </label>
              <input
                id="ai-custom-label"
                type="text"
                value={aiCustomLabel}
                onChange={(e) => setAiCustomLabel(e.target.value)}
                placeholder="e.g. Astronomy, Spanish, Robotics"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="ai-lesson-notes"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Class notes or focus points (optional)
              </label>
              <textarea
                id="ai-lesson-notes"
                rows={2}
                value={aiNotes}
                onChange={(e) => setAiNotes(e.target.value)}
                placeholder="Paste homework highlights, textbook notes, or specific questions to include..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <label
                htmlFor="ai-lesson-difficulty"
                className="text-xs font-medium text-rose-900 dark:text-pink-100"
              >
                Level:
              </label>
              <select
                id="ai-lesson-difficulty"
                value={aiDifficulty}
                onChange={(e) => setAiDifficulty(e.target.value as Difficulty)}
                className="px-3 py-1.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-xs text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              >
                <option value="foundational">Foundational</option>
                <option value="grade-level">Grade-Level</option>
                <option value="challenge">Challenge</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={aiLoading}
              className="liquid-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              {aiLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{aiLoading ? 'Creating lesson...' : 'Generate Lesson with AI'}</span>
            </button>
          </div>

          {aiError && (
            <p
              role="alert"
              className="text-xs font-medium text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-500/40 rounded-xl px-3.5 py-2.5"
            >
              {aiError}
            </p>
          )}
          {aiStatus && (
            <p role="status" className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
              {aiStatus}
            </p>
          )}
        </form>

        <div className="lg:col-span-5">
          <StudyCoachPanel
            starterPrompts={[
              'Suggest 3 fun Grade 7 topics to learn',
              'Help me outline a study guide on fractions',
              'Explain photosynthesis simply',
            ]}
          />
        </div>
      </div>

      {/* Saved Custom Lessons Library */}
      <section aria-labelledby="custom-library-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="custom-library-heading"
              className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50"
            >
              Your Saved Custom Lessons
            </h2>
            <p className="text-sm text-rose-800/80 dark:text-pink-200/75">
              Open any lesson to study, mark complete, or generate extra flashcards & quiz questions from it.
            </p>
          </div>
          <span className="text-xs font-medium text-rose-800/80 dark:text-pink-200/80 tabular-nums">
            {progress.customLessons.length} custom{' '}
            {progress.customLessons.length === 1 ? 'lesson' : 'lessons'}
          </span>
        </div>

        {progress.customLessons.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-8 text-center space-y-2">
            <p className="font-display font-semibold text-base text-rose-950 dark:text-pink-50">
              No custom lessons added yet
            </p>
            <p className="text-sm text-rose-800/80 dark:text-pink-200/75 max-w-lg mx-auto">
              Use the AI Lesson Builder above to turn any topic into a lesson, or write your own study notes in the editor below.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {progress.customLessons.map((lesson) => {
              const subj = getSubjectById(lesson.subjectId);
              const isDone = progress.completedLessonIds.includes(lesson.id);
              const isPacking = packLoadingId === lesson.id;
              return (
                <article
                  key={lesson.id}
                  className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <SubjectBadge subjectId={lesson.subjectId} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs text-rose-700 dark:text-pink-300 truncate">
                            {lesson.customSubjectLabel || subj.name} · {lesson.estimatedMinutes} min
                            {lesson.aiGenerated ? ' · AI-assisted' : ' · Custom'}
                            {isDone ? ' · Completed' : ''}
                          </p>
                          <h3 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 truncate">
                            {lesson.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
                      {lesson.summary}
                    </p>

                    {packNotice?.lessonId === lesson.id && (
                      <div
                        role={packNotice.isError ? 'alert' : 'status'}
                        className={`text-xs rounded-xl px-3 py-2 border space-y-1.5 ${
                          packNotice.isError
                            ? 'bg-rose-50 dark:bg-rose-950/70 border-rose-300 text-rose-800 dark:text-rose-200'
                            : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                        }`}
                      >
                        <p>{packNotice.text}</p>
                        {!packNotice.isError && (
                          <div className="flex flex-wrap gap-3 font-semibold underline">
                            <button
                              type="button"
                              onClick={() => onOpenFlashcards(lesson.subjectId)}
                            >
                              Practice Flashcards
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenQuiz(lesson.subjectId)}
                            >
                              Take Quiz
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-rose-200/50 dark:border-pink-400/15">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className="liquid-btn-primary px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        Open Lesson
                      </button>

                      <button
                        type="button"
                        disabled={isPacking}
                        onClick={() => handleGenerateStudyPack(lesson)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-pink-700 dark:text-pink-200 bg-rose-50/90 dark:bg-pink-950/60 hover:bg-rose-100 dark:hover:bg-pink-900/60 disabled:opacity-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        {isPacking ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isPacking ? 'Building pack...' : 'AI Cards & Quiz'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => populateFormFromLesson(lesson)}
                        aria-label={`Edit custom lesson "${lesson.title}"`}
                        className="p-2 rounded-lg text-rose-800 dark:text-pink-200 hover:bg-rose-100/80 dark:hover:bg-pink-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomLesson(lesson.id)}
                        aria-label={`Delete custom lesson "${lesson.title}"`}
                        className="p-2 rounded-lg text-rose-700 dark:text-rose-300 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Manual Custom Lesson Editor */}
      <form
        onSubmit={handleSaveManual}
        noValidate
        className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-200/60 dark:border-pink-400/15 pb-4">
          <div className="flex items-center gap-2.5">
            <BookPlus className="w-5 h-5 text-pink-600 dark:text-pink-400" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
              {editingId ? 'Edit Custom Lesson' : 'Write Your Own Lesson Manually'}
            </h2>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetManualForm}
              className="text-xs font-semibold text-pink-700 dark:text-pink-300 hover:underline"
            >
              Cancel editing
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="manual-title"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Lesson title
            </label>
            <input
              id="manual-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Ancient Egypt Architecture Notes"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="manual-subject"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Subject group
            </label>
            <select
              id="manual-subject"
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value as SubjectId)}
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
              htmlFor="manual-custom-label"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Custom subject tag (optional)
            </label>
            <input
              id="manual-custom-label"
              type="text"
              value={customSubjectLabel}
              onChange={(e) => setCustomSubjectLabel(e.target.value)}
              placeholder="e.g. World History"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="manual-difficulty"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Difficulty
            </label>
            <select
              id="manual-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value="foundational">Foundational</option>
              <option value="grade-level">Grade-Level</option>
              <option value="challenge">Challenge</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="manual-minutes"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Estimated minutes
            </label>
            <input
              id="manual-minutes"
              type="number"
              min={5}
              max={60}
              value={estimatedMinutes}
              onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="manual-summary"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Short summary
            </label>
            <input
              id="manual-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="One-sentence summary of what you want to remember"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="manual-objectives"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Learning objectives (one per line)
            </label>
            <textarea
              id="manual-objectives"
              rows={3}
              value={objectivesText}
              onChange={(e) => setObjectivesText(e.target.value)}
              placeholder="Explain why pyramids were built&#10;Compare Old and New Kingdom art"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="manual-vocab"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Key vocabulary (Term: Definition, one per line)
            </label>
            <textarea
              id="manual-vocab"
              rows={3}
              value={vocabText}
              onChange={(e) => setVocabText(e.target.value)}
              placeholder="Hieroglyphics: Ancient Egyptian picture-based writing&#10;Papyrus: Reed paper used for scrolls"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <label
              htmlFor="manual-body"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Study notes & explanations
            </label>
            <textarea
              id="manual-body"
              rows={4}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder="Write your lesson explanation, formulas, or key takeaways here (separate paragraphs with a blank line)..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="manual-check-q"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Self-check question (optional)
            </label>
            <input
              id="manual-check-q"
              type="text"
              value={checkQuestion}
              onChange={(e) => setCheckQuestion(e.target.value)}
              placeholder="e.g. Which river nourished Ancient Egyptian farms?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="manual-check-ok"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Correct choice
            </label>
            <input
              id="manual-check-ok"
              type="text"
              value={checkCorrectOption}
              onChange={(e) => setCheckCorrectOption(e.target.value)}
              placeholder="e.g. The Nile River"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="manual-check-wrong"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Distractor choice
            </label>
            <input
              id="manual-check-wrong"
              type="text"
              value={checkWrongOption}
              onChange={(e) => setCheckWrongOption(e.target.value)}
              placeholder="e.g. The Rhine River"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>
        </div>

        {formError && (
          <p
            role="alert"
            className="text-xs font-medium text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-500/40 rounded-xl px-3.5 py-2"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {formSavedMsg ? (
            <p
              role="status"
              className="text-sm font-medium text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{formSavedMsg}</span>
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="liquid-btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{editingId ? 'Save Changes' : 'Save Custom Lesson'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
