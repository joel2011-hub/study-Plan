import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, BookPlus, CheckCircle2, FileText, Layers, Search, X } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type { ActivityType, Difficulty, Lesson, SubjectId, UserProgressState } from '../types/study';
import { computeSubjectProgress, filterCurriculumItems } from '../utils/studyEngine';
import { SubjectBadge } from './SubjectBadge';

interface SubjectsViewProps {
  progress: UserProgressState;
  overrideLessons?: Lesson[];
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenFlashcards: (subjectId: SubjectId, unitId?: string) => void;
  onOpenQuiz: (subjectId: SubjectId, unitId?: string) => void;
  onOpenWorksheet: (subjectId: SubjectId, unitId?: string) => void;
  onOpenCustomLessons: () => void;
}

const ACTIVITY_LABELS: Record<ActivityType | 'all', string> = {
  all: 'All Activities',
  lesson: 'Lessons',
  flashcard: 'Flashcards',
  quiz: 'Quizzes',
  worksheet: 'Worksheets',
};

const DIFFICULTY_LABELS: Record<Difficulty | 'all', string> = {
  all: 'All Levels',
  foundational: 'Foundational',
  'grade-level': 'Grade-Level',
  challenge: 'Challenge',
  standard: 'Standard',
  challenging: 'Challenging',
};

export function SubjectsView({
  progress,
  overrideLessons,
  onOpenSubject,
  onOpenLesson,
  onOpenFlashcards,
  onOpenQuiz,
  onOpenWorksheet,
  onOpenCustomLessons,
}: SubjectsViewProps) {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [activityFilter, setActivityFilter] = useState<ActivityType | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');

  const isFiltering =
    query.trim().length > 0 ||
    subjectFilter !== 'all' ||
    activityFilter !== 'all' ||
    difficultyFilter !== 'all';

  const filteredItems = useMemo(
    () =>
      filterCurriculumItems(
        {
          query,
          subjectId: subjectFilter,
          activityType: activityFilter,
          difficulty: difficultyFilter,
        },
        {
          overrideLessons,
          customLessons: progress.customLessons,
          customFlashcards: progress.customFlashcards,
          customQuestions: progress.customQuestions,
        },
      ),
    [
      query,
      subjectFilter,
      activityFilter,
      difficultyFilter,
      overrideLessons,
      progress.customLessons,
      progress.customFlashcards,
      progress.customQuestions,
    ],
  );

  const clearFilters = () => {
    setQuery('');
    setSubjectFilter('all');
    setActivityFilter('all');
    setDifficultyFilter('all');
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
            Marie’s Study Plan · Curriculum Library
          </p>
          <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
            Subjects, Units & Study Activities
          </h1>
          <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
            Browse all eleven Grade 7 subjects, search your custom lessons, or filter by activity type and difficulty level.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCustomLessons}
          className="liquid-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <BookPlus className="w-4 h-4" aria-hidden="true" />
          <span>Add Custom Lesson</span>
        </button>
      </header>

      {/* Search & Filter Toolbar */}
      <section
        aria-label="Search and filter curriculum"
        className="liquid-glass rounded-2xl p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5">
            <label
              htmlFor="curriculum-search"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Search topics or keywords
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-rose-500 dark:text-pink-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="curriculum-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. proportions, photosynthesis, Python, Spanish..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-400 dark:placeholder:text-pink-300/50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="subject-filter"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Subject
            </label>
            <select
              id="subject-filter"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value="all">All 11 Subjects</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="activity-filter"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Activity
            </label>
            <select
              id="activity-filter"
              value={activityFilter}
              onChange={(e) => setActivityFilter(e.target.value as ActivityType | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              {Object.entries(ACTIVITY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="difficulty-filter"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Difficulty
            </label>
            <select
              id="difficulty-filter"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              {Object.entries(DIFFICULTY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isFiltering && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-rose-800 dark:text-pink-200">
            <span className="tabular-nums">
              Showing {filteredItems.length} matching {filteredItems.length === 1 ? 'activity' : 'activities'}
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-semibold text-pink-700 dark:text-pink-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded px-1"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Filtered Search Results */}
      {isFiltering ? (
        filteredItems.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-10 text-center space-y-3">
            <p className="font-display font-semibold text-lg text-rose-950 dark:text-pink-50">
              No matching study activities found
            </p>
            <p className="text-sm text-rose-800/80 dark:text-pink-200/80 max-w-md mx-auto">
              Try clearing one of your filters or searching with a broader keyword like “fractions”, “poetry”, or “safety”.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="liquid-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              Reset search & filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const Icon =
                item.activityType === 'lesson'
                  ? BookOpen
                  : item.activityType === 'flashcard'
                    ? Layers
                    : item.activityType === 'quiz'
                      ? CheckCircle2
                      : FileText;
              return (
                <div
                  key={item.id}
                  className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-rose-700/90 dark:text-pink-300/90">
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.subjectName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ACTIVITY_LABELS[item.activityType]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{DIFFICULTY_LABELS[item.difficulty]}</span>
                    </div>
                    <h2 className="font-display font-semibold text-lg text-rose-950 dark:text-pink-50">
                      {item.title}
                    </h2>
                    <p className="text-sm text-rose-800/85 dark:text-pink-100/85 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-rose-200/50 dark:border-pink-400/15">
                    <span className="text-xs text-rose-700 dark:text-pink-300 tabular-nums">
                      {item.unitTitle} · ~{item.estimatedMinutes} min
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.activityType === 'lesson') onOpenLesson(item.id);
                        else if (item.activityType === 'flashcard')
                          onOpenFlashcards(item.subjectId, item.unitId);
                        else if (item.activityType === 'quiz')
                          onOpenQuiz(item.subjectId, item.unitId);
                        else onOpenWorksheet(item.subjectId);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-pink-600 hover:bg-pink-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Full 8-Subject Directory */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {SUBJECTS.map((subject) => {
            const summary = computeSubjectProgress(progress, subject.id, overrideLessons);
            return (
              <article
                key={subject.id}
                className="liquid-glass rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <SubjectBadge subjectId={subject.id} size="lg" />
                      <div className="min-w-0">
                        <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50 truncate">
                          {subject.name}
                        </h2>
                        <p className="text-xs text-rose-800/75 dark:text-pink-200/75 tabular-nums">
                          {subject.units.length} units · {summary.masteryPercent}% mastery
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-rose-900/80 dark:text-pink-100/80 leading-relaxed">
                    {subject.tagline}
                  </p>

                  <ul className="space-y-1.5 text-xs text-rose-900/85 dark:text-pink-100/85 border-t border-rose-200/50 dark:border-pink-400/15 pt-3">
                    {subject.units.map((unit) => (
                      <li key={unit.id} className="flex items-baseline justify-between gap-2">
                        <span className="font-medium truncate">
                          {unit.order}. {unit.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenSubject(subject.id)}
                    className="liquid-btn-primary flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    Explore Units
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenFlashcards(subject.id)}
                    className="px-3 py-2.5 rounded-xl text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuiz(subject.id)}
                    className="px-3 py-2.5 rounded-xl text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    Quiz
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
