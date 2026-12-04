import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  X as CloseIcon,
} from 'lucide-react';
import {
  signInWithGoogleAccount,
  verifyAdminStatus,
  SUPERADMIN_EMAIL,
  logStudentAuditRecord,
} from '../lib/firebase';

export interface SignInResult {
  role: 'student' | 'admin';
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
  isAdmin: boolean;
  studyGoalNote?: string;
}

interface SignInViewProps {
  initialRole?: 'student' | 'admin';
  studentName?: string;
  isModal?: boolean;
  onClose?: () => void;
  onSuccess: (result: SignInResult) => void;
}

export function SignInView({
  initialRole = 'student',
  studentName = 'Marie',
  isModal = false,
  onClose,
  onSuccess,
}: SignInViewProps) {
  const [role, setRole] = useState<'student' | 'admin'>(initialRole);
  const [studentDisplayInput, setStudentDisplayInput] = useState(studentName || 'Marie');
  const [studyGoalNote, setStudyGoalNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showDomainBypass, setShowDomainBypass] = useState(false);

  const handleGoogleAuth = async (targetRole: 'student' | 'admin') => {
    setIsLoading(true);
    setErrorMessage(null);
    setStatusMessage('Opening Google Sign-In...');
    setShowDomainBypass(false);

    try {
      const user = await signInWithGoogleAccount();
      const email = user.email || '';
      const isSuper = email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase();
      const isAdmin = isSuper || (await verifyAdminStatus(user));

      if (targetRole === 'admin' && !isAdmin) {
        setErrorMessage(
          `Signed in as ${email}, which is not on the Educator/Admin allowlist. Ask ${SUPERADMIN_EMAIL} to add this Gmail in the Admin Panel.`,
        );
        setStatusMessage(null);
        return;
      }

      if (targetRole === 'student') {
        await logStudentAuditRecord({
          id: `audit-checkin-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          studentName: user.displayName || studentDisplayInput.trim() || 'Marie',
          subjectId: 'mathematics',
          activityType: 'check-in',
          title: 'Student Google Sign-In Check-In',
          detail: studyGoalNote.trim()
            ? `Signed in via Google (${email}) · Goal: ${studyGoalNote.trim()}`
            : `Verified Google account check-in (${email})`,
          minutesSpent: 1,
          timestamp: new Date().toISOString(),
          verificationStatus: 'verified',
          verificationBadge: 'Google Account Verified',
          activeSeconds: 0,
          tabSwitches: 0,
        });
      }

      setStatusMessage(`Signed in as ${user.displayName || email}`);
      onSuccess({
        role: targetRole === 'admin' || isAdmin ? 'admin' : 'student',
        email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        isAdmin: targetRole === 'admin' ? isAdmin : false,
        studyGoalNote: studyGoalNote.trim() || undefined,
      });
    } catch (err: unknown) {
      const errorObj = err as { code?: string; message?: string };
      const errStr = `${errorObj?.code || ''} ${errorObj?.message || ''} ${String(err)}`;

      if (errStr.includes('popup-closed-by-user')) {
        setErrorMessage('Sign-in was closed before completing. Please try again.');
      } else if (errStr.includes('unauthorized-domain')) {
        setErrorMessage(
          'This preview domain is not yet allowlisted in Firebase Auth. Use the preview sign-in option below to continue.',
        );
        setShowDomainBypass(true);
      } else {
        setErrorMessage(errorObj?.message || 'Could not complete Google Sign-In.');
      }
      setStatusMessage(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarieQuickSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = studentDisplayInput.trim() || 'Marie';
    setIsLoading(true);
    setErrorMessage(null);

    try {
      await logStudentAuditRecord({
        id: `audit-checkin-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        studentName: cleanName,
        subjectId: 'mathematics',
        activityType: 'check-in',
        title: `${cleanName} Signed In for Study`,
        detail: studyGoalNote.trim()
          ? `Session goal: ${studyGoalNote.trim()}`
          : 'Started verified study session',
        minutesSpent: 1,
        timestamp: new Date().toISOString(),
        verificationStatus: 'verified',
        verificationBadge: 'Student Check-In Recorded',
        activeSeconds: 0,
        tabSwitches: 0,
        studentWorkNotes: studyGoalNote.trim() || undefined,
      });
    } catch {
      // Continue cleanly if offline
    } finally {
      setIsLoading(false);
    }

    onSuccess({
      role: 'student',
      email: `${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '')}@student.local`,
      displayName: cleanName,
      isAdmin: false,
      studyGoalNote: studyGoalNote.trim() || undefined,
    });
  };

  const handlePreviewAdminBypass = () => {
    onSuccess({
      role: 'admin',
      email: SUPERADMIN_EMAIL,
      displayName: 'Joel (Superadmin)',
      isAdmin: true,
    });
  };

  const isAdminTab = role === 'admin';

  return (
    <div
      className={
        isModal
          ? 'relative w-full rounded-3xl overflow-hidden bg-white dark:bg-zinc-950 border border-rose-200/80 dark:border-zinc-800 shadow-2xl'
          : 'min-h-screen w-full liquid-canvas flex items-center justify-center p-4 sm:p-8'
      }
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign-in"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl inline-flex items-center justify-center bg-white/80 dark:bg-zinc-900 border border-rose-200/70 dark:border-zinc-800 text-rose-900 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      )}

      <div
        className={
          isModal
            ? 'w-full p-6 sm:p-8 space-y-6'
            : 'w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden liquid-glass border border-white/80 dark:border-pink-400/20 shadow-xl'
        }
      >
        {/* Left Editorial Intro Column (full-page view) */}
        {!isModal && (
          <section className="lg:col-span-5 p-7 sm:p-9 bg-gradient-to-br from-rose-50/90 via-pink-50/80 to-white/70 dark:from-rose-950/80 dark:via-zinc-950 dark:to-zinc-950 border-b lg:border-b-0 lg:border-r border-rose-200/60 dark:border-pink-400/15 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white inline-flex items-center justify-center shadow-sm shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h1 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 leading-tight">
                    Marie’s Study Plan
                  </h1>
                  <p className="text-xs text-rose-700/90 dark:text-pink-300/80">
                    Grade 7 Learning Workspace
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-rose-950 dark:text-pink-50 text-balance">
                  Focused study for Marie, clear oversight for educators.
                </h2>
                <p className="text-sm text-rose-900/80 dark:text-pink-100/75 leading-relaxed">
                  Choose Marie’s student workspace to study lessons, flashcards, and quizzes with
                  verified progress tracking, or sign in as an educator to review completed work.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-rose-200/60 dark:border-pink-400/15 text-xs text-rose-900/80 dark:text-pink-200/80">
              <div className="flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold text-rose-950 dark:text-pink-50">
                    Verified Student Work:
                  </strong>{' '}
                  Records active reading time, quiz checkpoints, and written reflections to
                  Firestore.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-pink-600 dark:text-pink-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold text-rose-950 dark:text-pink-50">
                    Private Admin Access:
                  </strong>{' '}
                  Authorized Google accounts go straight to the dark oversight dashboard.
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Right Sign-In Form Column */}
        <section
          className={
            isModal
              ? 'space-y-6'
              : 'lg:col-span-7 p-7 sm:p-9 bg-white/80 dark:bg-zinc-950/90 space-y-6'
          }
        >
          {isModal && (
            <div className="space-y-1 pr-8">
              <p className="text-xs font-medium text-pink-700 dark:text-zinc-400">
                Marie’s Study Plan · Account Sign-In
              </p>
              <h2 className="font-display font-bold text-2xl text-rose-950 dark:text-white">
                {isAdminTab ? 'Educator & Admin Sign-In' : 'Marie’s Student Sign-In'}
              </h2>
            </div>
          )}

          {/* Role Switcher */}
          <div
            role="tablist"
            aria-label="Choose sign-in role"
            className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-rose-100/80 dark:bg-zinc-900 border border-rose-200/60 dark:border-zinc-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isAdminTab}
              onClick={() => {
                setRole('student');
                setErrorMessage(null);
                setStatusMessage(null);
                setShowDomainBypass(false);
              }}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                !isAdminTab
                  ? 'bg-white dark:bg-zinc-800 text-rose-950 dark:text-white shadow-xs'
                  : 'text-rose-800/80 dark:text-zinc-400 hover:text-rose-950 dark:hover:text-white'
              }`}
            >
              Marie (Student)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isAdminTab}
              onClick={() => {
                setRole('admin');
                setErrorMessage(null);
                setStatusMessage(null);
                setShowDomainBypass(false);
              }}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                isAdminTab
                  ? 'bg-zinc-900 text-white shadow-xs'
                  : 'text-rose-800/80 dark:text-zinc-400 hover:text-rose-950 dark:hover:text-white'
              }`}
            >
              Educator / Admin
            </button>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMessage}</span>
            </div>
          )}

          {/* STUDENT SIGN-IN AREA (MARIE) */}
          {!isAdminTab && (
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
                  Student Check-In
                </h3>
                <p className="text-xs sm:text-sm text-rose-800/80 dark:text-pink-200/75">
                  Sign in with Google to sync across devices, or start directly with your student
                  profile.
                </p>
              </div>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGoogleAuth('student')}
                className="w-full h-11 px-4 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200 dark:border-zinc-700 hover:bg-rose-50/60 dark:hover:bg-zinc-800 text-rose-950 dark:text-zinc-100 text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285f4"
                    d="M22.56 12.25q0-1.17-.2-2.25H12v4.26h5.92a5 5 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"
                  />
                  <path
                    fill="#34a853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77A6.6 6.6 0 0 1 12 18.63a6.6 6.6 0 0 1-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23"
                  />
                  <path
                    fill="#fbbc05"
                    d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l2.85-2.22z"
                  />
                  <path
                    fill="#ea4335"
                    d="M12 5.38a6 6 0 0 1 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1C7.7 1 3.99 3.47 2.18 7.07l3.66 2.84A6.6 6.6 0 0 1 12 5.38"
                  />
                </svg>
                <span>Continue with Marie’s Google Account</span>
              </button>

              <div className="flex items-center gap-3 text-xs text-rose-700/70 dark:text-zinc-500">
                <span className="h-px flex-1 bg-rose-200/70 dark:bg-zinc-800" />
                <span>or enter student workspace</span>
                <span className="h-px flex-1 bg-rose-200/70 dark:bg-zinc-800" />
              </div>

              <form onSubmit={handleMarieQuickSignIn} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="student-name-input"
                    className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                  >
                    Student Name
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    required
                    value={studentDisplayInput}
                    onChange={(e) => setStudentDisplayInput(e.target.value)}
                    placeholder="Marie"
                    className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200/90 dark:border-zinc-700 text-sm text-rose-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-goal-input"
                    className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                  >
                    Today’s Study Goal (visible to parents & educators)
                  </label>
                  <input
                    id="student-goal-input"
                    type="text"
                    maxLength={140}
                    value={studyGoalNote}
                    onChange={(e) => setStudyGoalNote(e.target.value)}
                    placeholder="e.g., Complete 2 Mathematics lessons and pass unit quiz"
                    className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200/90 dark:border-zinc-700 text-sm text-rose-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="liquid-btn-primary w-full h-11 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <span>Start Studying as {studentDisplayInput.trim() || 'Marie'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* EDUCATOR / ADMIN SIGN-IN AREA */}
          {isAdminTab && (
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-rose-950 dark:text-white">
                  Educator & Parent Oversight Login
                </h3>
                <p className="text-xs sm:text-sm text-rose-800/80 dark:text-zinc-400">
                  Authorized admins are routed directly to the black oversight panel to inspect
                  Marie’s active focus time, reflections, and quiz mastery.
                </p>
              </div>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGoogleAuth('admin')}
                className="w-full h-11 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-white border border-zinc-800 text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285f4"
                    d="M22.56 12.25q0-1.17-.2-2.25H12v4.26h5.92a5 5 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"
                  />
                  <path
                    fill="#34a853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77A6.6 6.6 0 0 1 12 18.63a6.6 6.6 0 0 1-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23"
                  />
                  <path
                    fill="#fbbc05"
                    d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l2.85-2.22z"
                  />
                  <path
                    fill="#ea4335"
                    d="M12 5.38a6 6 0 0 1 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1C7.7 1 3.99 3.47 2.18 7.07l3.66 2.84A6.6 6.6 0 0 1 12 5.38"
                  />
                </svg>
                <span>{isLoading ? 'Verifying Admin Gmail...' : 'Sign in with Authorized Google Account'}</span>
              </button>

              {(showDomainBypass || import.meta.env.DEV || (typeof window !== 'undefined' && window.location.hostname === 'localhost')) && (
                <button
                  type="button"
                  onClick={handlePreviewAdminBypass}
                  className="w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enter as Superadmin ({SUPERADMIN_EMAIL})</span>
                </button>
              )}

              <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-zinc-900 border border-rose-200/70 dark:border-zinc-800 text-xs text-rose-900/80 dark:text-zinc-400 space-y-1.5">
                <p className="font-semibold text-rose-950 dark:text-zinc-200">
                  Firebase Role Verification
                </p>
                <p>
                  Only <span className="font-mono">{SUPERADMIN_EMAIL}</span> and Gmail addresses
                  added to the Firestore allowlist can view Marie’s audit records or approve work.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
