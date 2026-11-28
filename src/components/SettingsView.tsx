import { useEffect, useState } from 'react';
import { AlertTriangle, Moon, RotateCcw, ShieldCheck, Sun } from 'lucide-react';
import type { ThemeMode, UserPreferences, UserProgressState } from '../types/study';

interface SettingsViewProps {
  progress: UserProgressState;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onResetProgress: () => void;
}

export function SettingsView({
  progress,
  onUpdatePreferences,
  onResetProgress,
}: SettingsViewProps) {
  const [studentName, setStudentName] = useState(progress.preferences.studentName);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(progress.preferences.dailyGoalMinutes);
  const [reducedMotion, setReducedMotion] = useState(progress.preferences.reducedMotion);
  const [highContrast, setHighContrast] = useState(progress.preferences.highContrast);
  const [theme, setTheme] = useState<ThemeMode>(progress.preferences.theme);
  const [savedMsg, setSavedMsg] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    setTheme(progress.preferences.theme);
  }, [progress.preferences.theme]);

  useEffect(() => {
    setStudentName(progress.preferences.studentName);
    setDailyGoalMinutes(progress.preferences.dailyGoalMinutes);
    setReducedMotion(progress.preferences.reducedMotion);
    setHighContrast(progress.preferences.highContrast);
  }, [progress.preferences]);

  const handleThemeSelect = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    setSavedMsg('');
    onUpdatePreferences({
      ...progress.preferences,
      theme: nextTheme,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePreferences({
      ...progress.preferences,
      studentName: studentName.trim() || 'Marie',
      dailyGoalMinutes: Math.max(5, Math.min(120, dailyGoalMinutes || 20)),
      reducedMotion,
      highContrast,
      theme,
    });
    setSavedMsg('Preferences saved locally.');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Preferences & Data
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Settings
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80">
          Customize your workspace comfort, appearance theme, and locally stored study progress.
        </p>
      </header>

      {/* Preferences Form */}
      <form onSubmit={handleSave} className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
        <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
          Personalization & Accessibility
        </h2>

        {/* Theme Mode Switcher */}
        <div className="space-y-2">
          <span className="block text-xs font-medium text-rose-900 dark:text-pink-100">
            Appearance theme
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Appearance theme">
            <button
              type="button"
              role="radio"
              aria-checked={theme === 'light'}
              onClick={() => handleThemeSelect('light')}
              className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                theme === 'light'
                  ? 'bg-pink-600 text-white border-pink-600 shadow-sm'
                  : 'bg-white/75 dark:bg-rose-950/55 text-rose-950 dark:text-pink-50 border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/60'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 ${
                  theme === 'light'
                    ? 'bg-white/20 text-white'
                    : 'bg-rose-100 dark:bg-rose-900/70 text-pink-700 dark:text-pink-200'
                }`}
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Light Mode</span>
                <span
                  className={`block text-xs ${
                    theme === 'light' ? 'text-pink-50' : 'text-rose-800/75 dark:text-pink-200/75'
                  }`}
                >
                  Soft blossom pink glass & crisp daylight contrast
                </span>
              </span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={theme === 'dark'}
              onClick={() => handleThemeSelect('dark')}
              className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                theme === 'dark'
                  ? 'bg-pink-600 text-white border-pink-500 shadow-sm'
                  : 'bg-white/75 dark:bg-rose-950/55 text-rose-950 dark:text-pink-50 border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/60'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 ${
                  theme === 'dark'
                    ? 'bg-white/20 text-white'
                    : 'bg-rose-100 dark:bg-rose-900/70 text-pink-700 dark:text-pink-200'
                }`}
              >
                <Moon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Dark Mode</span>
                <span
                  className={`block text-xs ${
                    theme === 'dark' ? 'text-pink-50' : 'text-rose-800/75 dark:text-pink-200/75'
                  }`}
                >
                  Deep plum-rose glass for gentle evening study
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="pref-name"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Display name (stored only on this device)
            </label>
            <input
              id="pref-name"
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                setSavedMsg('');
              }}
              placeholder="Marie"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-500/70 dark:placeholder:text-pink-300/60 focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>

          <div>
            <label
              htmlFor="pref-goal"
              className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
            >
              Daily study goal (minutes)
            </label>
            <input
              id="pref-goal"
              type="number"
              min={5}
              max={120}
              value={dailyGoalMinutes}
              onChange={(e) => {
                setDailyGoalMinutes(Number(e.target.value));
                setSavedMsg('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
            />
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <label className="flex items-start gap-3 p-4 rounded-2xl bg-white/70 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 cursor-pointer">
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => {
                setReducedMotion(e.target.checked);
                setSavedMsg('');
              }}
              className="mt-0.5 w-4 h-4 accent-pink-600 rounded"
            />
            <div>
              <span className="block text-sm font-semibold text-rose-950 dark:text-pink-50">
                Reduced motion
              </span>
              <span className="block text-xs text-rose-800/80 dark:text-pink-200/80">
                Minimizes transitions and movement effects across cards and navigation.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 p-4 rounded-2xl bg-white/70 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 cursor-pointer">
            <input
              type="checkbox"
              checked={highContrast}
              onChange={(e) => {
                setHighContrast(e.target.checked);
                setSavedMsg('');
              }}
              className="mt-0.5 w-4 h-4 accent-pink-600 rounded"
            />
            <div>
              <span className="block text-sm font-semibold text-rose-950 dark:text-pink-50">
                Crisper card contrast
              </span>
              <span className="block text-xs text-rose-800/80 dark:text-pink-200/80">
                Increases surface opacity and border definition for easier reading.
              </span>
            </div>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {savedMsg ? (
            <p role="status" className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
              {savedMsg}
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="liquid-btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* Local Storage & Privacy Notice */}
      <section className="liquid-glass rounded-2xl p-6 space-y-2">
        <div className="flex items-center gap-2 text-rose-950 dark:text-pink-50">
          <ShieldCheck className="w-5 h-5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
          <h2 className="font-display font-bold text-lg">Privacy & Offline-Friendly Storage</h2>
        </div>
        <p className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
          Marie’s Study Plan does not require an account, login, or personal contact information. All completed lessons, custom lessons, flashcard marks, quiz scores, saved worksheets, and study sessions are stored strictly in your browser’s local storage on this device. When you choose to use optional AI study helpers, only the topic or question you type is sent to the server to generate study material.
        </p>
      </section>

      {/* Reset Progress with Confirmation */}
      <section className="liquid-glass rounded-2xl p-6 space-y-4 border border-rose-300/70 dark:border-rose-500/40">
        <div className="space-y-1">
          <h2 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
            Reset Study Progress
          </h2>
          <p className="text-sm text-rose-900/80 dark:text-pink-100/80">
            Clear all completed lessons, custom lessons, flashcard mastery, quiz/test scores, saved worksheets, and scheduled sessions to start completely fresh.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-800 dark:text-rose-100 bg-rose-100 dark:bg-rose-900/70 hover:bg-rose-200 dark:hover:bg-rose-800/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset All Progress</span>
        </button>
      </section>

      {/* Confirmation Dialog */}
      {showResetConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-950/45 backdrop-blur-xs"
        >
          <div className="liquid-glass bg-white dark:bg-rose-950/95 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-xl border border-rose-200/80 dark:border-pink-400/30">
            <div className="flex items-center gap-3 text-rose-950 dark:text-pink-50">
              <span className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/70 text-rose-700 dark:text-pink-200 inline-flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 id="reset-dialog-title" className="font-display font-bold text-lg">
                Reset all study progress?
              </h3>
            </div>
            <p className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
              This will clear your streak, completed lessons, custom lessons, flashcard marks, quiz scores, saved worksheets, and study schedule. This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-rose-900 dark:text-pink-100 bg-rose-50 dark:bg-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-800/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                  setSavedMsg('All study progress has been reset.');
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-700 hover:bg-rose-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
