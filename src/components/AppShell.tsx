import { useState } from 'react';
import {
  Bell,
  BookOpen,
  BookPlus,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Flower2,
  Home,
  Layers,
  LogIn,
  Mail,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import type { NavSection, ThemeMode } from '../types/study';

interface AppShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  streakDays: number;
  dailyMinutesToday: number;
  dailyGoalMinutes: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenAdminAuth: () => void;
  onOpenQuickSearch: () => void;
  studentName?: string;
  studentEmail?: string | null;
  hasAuthorizedEmailTracking?: boolean;
  unreadNotificationsCount?: number;
  onOpenStudentSignIn: () => void;
  children: React.ReactNode;
}

interface NavItemConfig {
  id: NavSection;
  label: string;
  icon: typeof Home;
  badgeCount?: number;
}

const TOOL_NAV_ITEMS: NavItemConfig[] = [
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'custom-lessons', label: 'My Lessons', icon: BookPlus },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'quiz', label: 'Quizzes', icon: CheckCircle2 },
  { id: 'tests', label: 'Practice Tests', icon: ClipboardCheck },
  { id: 'worksheets', label: 'Worksheets', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AppShell({
  activeSection,
  onNavigate,
  streakDays,
  dailyMinutesToday,
  dailyGoalMinutes,
  theme,
  onToggleTheme,
  onOpenAdminAuth,
  onOpenQuickSearch,
  studentName = 'Marie',
  studentEmail,
  hasAuthorizedEmailTracking = false,
  unreadNotificationsCount = 0,
  onOpenStudentSignIn,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryNavItems: NavItemConfig[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'planner', label: 'My Planner', icon: CalendarDays },
    { id: 'goals', label: 'My Goals', icon: Target },
    ...(hasAuthorizedEmailTracking
      ? [{ id: 'email-activity' as NavSection, label: 'Email Activity', icon: Mail }]
      : []),
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badgeCount: unreadNotificationsCount,
    },
  ];

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  const goalPct = Math.min(100, Math.round((dailyMinutesToday / Math.max(1, dailyGoalMinutes)) * 100));
  const isDark = theme === 'dark';

  const renderNavItem = (item: NavItemConfig, onClickItem: (id: NavSection) => void) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onClickItem(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
          isActive
            ? 'bg-pink-600 text-white shadow-sm'
            : 'text-rose-900/90 dark:text-pink-100/90 hover:bg-white/75 dark:hover:bg-pink-950/60 hover:text-rose-950 dark:hover:text-white'
        }`}
      >
        <span className="inline-flex items-center gap-3 min-w-0">
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.label}</span>
        </span>
        {item.badgeCount && item.badgeCount > 0 ? (
          <span
            className={`text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${
              isActive
                ? 'bg-white/25 text-white'
                : 'bg-pink-600 text-white'
            }`}
          >
            {item.badgeCount}
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <div className="min-h-screen liquid-canvas text-rose-950 dark:text-pink-50 flex flex-col lg:flex-row">
      {/* Mobile / Tablet Compact Top Header (<= 15% viewport height) */}
      <header className="no-print lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between liquid-glass-sidebar border-b border-rose-200/60 dark:border-pink-400/15">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 text-left rounded-xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white inline-flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-display font-bold text-base tracking-tight text-rose-950 dark:text-pink-50 whitespace-nowrap">
            Marie’s Study Plan
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickSearch}
            aria-label="Quick search lessons and subjects"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-rose-200/80 dark:border-pink-400/25 bg-white/80 dark:bg-rose-950/70 text-rose-900 dark:text-pink-100 hover:bg-white dark:hover:bg-rose-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-rose-200/80 dark:border-pink-400/25 bg-white/80 dark:bg-rose-950/70 text-rose-900 dark:text-pink-100 hover:bg-white dark:hover:bg-rose-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-rose-200/80 dark:border-pink-400/25 bg-white/80 dark:bg-rose-950/70 text-rose-900 dark:text-pink-100 hover:bg-white dark:hover:bg-rose-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-40 flex">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-rose-950/35 backdrop-blur-xs"
          />
          <aside
            aria-label="Mobile navigation"
            className="relative z-10 w-72 max-w-[82vw] h-full liquid-glass-sidebar p-5 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-rose-200/60 dark:border-pink-400/15">
                <span className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
                  Marie’s Study Plan
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-rose-800 dark:text-pink-200 hover:bg-rose-100/70 dark:hover:bg-pink-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav aria-label="Main sections" className="space-y-4">
                <div className="space-y-1">
                  {primaryNavItems.map((item) => renderNavItem(item, handleSelect))}
                </div>
                <div className="pt-2 border-t border-rose-200/60 dark:border-pink-400/15 space-y-1">
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-rose-700/80 dark:text-pink-300/80">
                    Learning Tools
                  </p>
                  {TOOL_NAV_ITEMS.map((item) => renderNavItem(item, handleSelect))}
                </div>
              </nav>
            </div>

            <div className="pt-4 border-t border-rose-200/60 dark:border-pink-400/15 text-xs text-rose-800 dark:text-pink-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStudentSignIn();
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/70 dark:bg-pink-950/60 text-rose-900 dark:text-pink-100 border border-rose-200/60 dark:border-pink-400/20"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  {studentEmail ? (
                    <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <LogIn className="w-4 h-4 text-pink-600 dark:text-pink-300 shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">{studentName} · Sign In</span>
                </span>
                <span className="text-[11px] font-medium text-pink-700 dark:text-pink-300 shrink-0">
                  {studentEmail ? 'Synced' : 'Switch'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminAuth();
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/70 dark:bg-pink-950/60 text-rose-900 dark:text-pink-100 border border-rose-200/60 dark:border-pink-400/20"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-pink-600 dark:text-pink-300" aria-hidden="true" />
                  <span>Admin Portal</span>
                </span>
                <span className="text-[11px] font-medium text-pink-700 dark:text-pink-300">
                  Educator
                </span>
              </button>
              <div className="flex items-center justify-between font-medium pt-1">
                <span>Today’s goal</span>
                <span className="tabular-nums">
                  {dailyMinutesToday}/{dailyGoalMinutes} min
                </span>
              </div>
              <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
                <div
                  className="h-full rounded-full bg-pink-600 transition-all"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
              <p className="text-rose-700 dark:text-pink-300 tabular-nums pt-1">
                {streakDays > 0 ? `${streakDays}-day study streak` : 'Ready when you are'}
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Left Glass Sidebar */}
      <aside
        aria-label="Primary navigation"
        className="no-print hidden lg:flex lg:flex-col lg:justify-between lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen liquid-glass-sidebar px-4 py-5 overflow-y-auto"
      >
        <div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="w-full flex items-center gap-3 px-2.5 py-2 mb-3 rounded-2xl text-left hover:bg-white/60 dark:hover:bg-pink-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white inline-flex items-center justify-center shadow-sm shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block font-display font-bold text-base leading-tight text-rose-950 dark:text-pink-50 truncate">
                Marie’s Study Plan
              </span>
              <span className="block text-xs text-rose-700/90 dark:text-pink-300/85 mt-0.5">
                Grade 7 Workspace
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenQuickSearch}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 mb-4 rounded-xl text-xs font-medium text-rose-800 dark:text-pink-200 bg-white/75 dark:bg-rose-950/55 border border-rose-200/75 dark:border-pink-400/20 hover:bg-white dark:hover:bg-rose-900/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
              <span>Quick search</span>
            </span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-100/80 dark:bg-rose-900/70 text-rose-700 dark:text-pink-200">
              Ctrl K
            </kbd>
          </button>

          <nav aria-label="Main sections" className="space-y-4">
            <div className="space-y-0.5">
              {primaryNavItems.map((item) => renderNavItem(item, onNavigate))}
            </div>
            <div className="pt-2 border-t border-rose-200/60 dark:border-pink-400/15 space-y-0.5">
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-rose-700/80 dark:text-pink-300/80">
                Learning Tools
              </p>
              {TOOL_NAV_ITEMS.map((item) => renderNavItem(item, onNavigate))}
            </div>
          </nav>
        </div>

        {/* Account Switcher, Admin Portal, Theme & Daily Goal */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onOpenStudentSignIn}
            aria-label="Marie Student Sign-In and Account"
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-rose-900 dark:text-pink-100 hover:bg-white/85 dark:hover:bg-pink-950/75 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              {studentEmail ? (
                <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <LogIn className="w-4 h-4 text-pink-600 dark:text-pink-300 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{studentName}</span>
            </span>
            <span className="text-[11px] font-medium text-pink-700 dark:text-pink-300 shrink-0">
              {studentEmail ? 'Account' : 'Sign In'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAdminAuth}
            aria-label="Admin Portal & Educator Login"
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-rose-900 dark:text-pink-100 hover:bg-white/85 dark:hover:bg-pink-950/75 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-pink-600 dark:text-pink-300" aria-hidden="true" />
              <span>Admin Portal</span>
            </span>
            <span className="text-[11px] font-medium text-pink-700 dark:text-pink-300">
              Educator
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold liquid-glass-subtle text-rose-900 dark:text-pink-100 hover:bg-white/85 dark:hover:bg-pink-950/75 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="inline-flex items-center gap-2">
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-pink-700" aria-hidden="true" />
              )}
              <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
            </span>
            <span className="text-[11px] font-medium text-pink-700 dark:text-pink-300">
              Switch
            </span>
          </button>

          <div className="liquid-glass-subtle rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-rose-900 dark:text-pink-100">
              <span>Daily goal</span>
              <span className="tabular-nums font-semibold">
                {dailyMinutesToday} / {dailyGoalMinutes} min
              </span>
            </div>
            <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-600"
                style={{ width: `${goalPct}%` }}
              />
            </div>
            <p className="text-xs text-rose-700 dark:text-pink-300 tabular-nums">
              {streakDays > 0
                ? `${streakDays}-day steady streak`
                : 'Start a quick session today'}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="max-w-6xl mx-auto space-y-6">{children}</div>
      </main>
    </div>
  );
}
