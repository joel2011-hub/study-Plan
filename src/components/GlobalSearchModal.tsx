import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, FolderOpen, Layers, Search, X } from 'lucide-react';
import type { Lesson, SubjectId } from '../types/study';
import { searchCurriculumQuick, type QuickSearchHit } from '../utils/studyEngine';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  overrideLessons?: Lesson[];
  customLessons?: Lesson[];
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectLesson: (lessonId: string) => void;
  onSelectFlashcards: (subjectId: SubjectId, unitId?: string) => void;
  onSelectQuiz: (subjectId: SubjectId, unitId?: string) => void;
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  overrideLessons,
  customLessons,
  onSelectSubject,
  onSelectLesson,
  onSelectFlashcards,
  onSelectQuiz,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const hits = useMemo(
    () => searchCurriculumQuick(query, { overrideLessons, customLessons, limit: 14 }),
    [query, overrideLessons, customLessons],
  );

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleOpenHit = (hit: QuickSearchHit) => {
    onClose();
    if (hit.kind === 'subject') {
      onSelectSubject(hit.subjectId);
    } else if (hit.kind === 'lesson' && hit.lessonId) {
      onSelectLesson(hit.lessonId);
    } else if (hit.kind === 'flashcard') {
      onSelectFlashcards(hit.subjectId, hit.unitId || 'all');
    } else if (hit.kind === 'quiz') {
      onSelectQuiz(hit.subjectId, hit.unitId || 'all');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (hits.length > 0 ? (i + 1) % hits.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (hits.length > 0 ? (i - 1 + hits.length) % hits.length : 0));
    } else if (e.key === 'Enter' && hits[activeIndex]) {
      e.preventDefault();
      handleOpenHit(hits[activeIndex]);
    }
  };

  const renderIcon = (kind: QuickSearchHit['kind']) => {
    if (kind === 'subject') return <FolderOpen className="w-4 h-4 text-pink-600 dark:text-pink-300 shrink-0" aria-hidden="true" />;
    if (kind === 'flashcard') return <Layers className="w-4 h-4 text-purple-600 dark:text-purple-300 shrink-0" aria-hidden="true" />;
    if (kind === 'quiz') return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0" aria-hidden="true" />;
    return <BookOpen className="w-4 h-4 text-pink-600 dark:text-pink-300 shrink-0" aria-hidden="true" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search curriculum lessons, subjects, and tools"
      onKeyDown={handleKeyDown}
      className="no-print fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-rose-950/45 backdrop-blur-xs"
    >
      <button
        type="button"
        aria-label="Close search overlay"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />
      <div className="relative z-10 w-full max-w-xl liquid-glass bg-white/95 dark:bg-rose-950/95 rounded-2xl border border-rose-200/80 dark:border-pink-400/30 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-rose-200/60 dark:border-pink-400/20">
          <Search className="w-4 h-4 text-pink-600 dark:text-pink-300 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any Grade 7 lesson, vocab term, subject, or quiz..."
            aria-label="Quick curriculum search"
            className="flex-1 min-w-0 bg-transparent text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-400 dark:placeholder:text-pink-300/55 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="p-1.5 rounded-lg text-rose-700 dark:text-pink-200 hover:bg-rose-100 dark:hover:bg-rose-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {hits.length === 0 ? (
            <p className="py-8 text-center text-sm text-rose-800/80 dark:text-pink-200/80">
              No lessons or subjects matched “{query}”. Try another keyword or standard code.
            </p>
          ) : (
            hits.map((hit, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={hit.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleOpenHit(hit)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-pink-600 text-white'
                      : 'text-rose-950 dark:text-pink-50 hover:bg-rose-50 dark:hover:bg-rose-900/50'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className={isSelected ? 'text-white [&_svg]:text-white' : ''}>
                      {renderIcon(hit.kind)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold truncate">{hit.title}</span>
                      <span
                        className={`block text-xs truncate ${
                          isSelected ? 'text-pink-100' : 'text-rose-800/75 dark:text-pink-200/75'
                        }`}
                      >
                        {hit.subtitle}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`text-[11px] font-medium capitalize shrink-0 ${
                      isSelected ? 'text-pink-100' : 'text-pink-700 dark:text-pink-300'
                    }`}
                  >
                    {hit.kind}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-rose-200/50 dark:border-pink-400/15 flex items-center justify-between text-[11px] text-rose-700/80 dark:text-pink-300/80">
          <span>Use ↑ ↓ arrows and Enter to jump</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
