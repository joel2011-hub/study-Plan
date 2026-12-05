import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  KeyRound,
  Eye,
  EyeOff,
  X as CloseIcon,
} from 'lucide-react';
import {
  signInWithGoogleAccount,
  logStudentAuditRecord,
} from '../lib/firebase';
import { verifyAdminKey } from '../utils/adminKeys';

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
  const [adminAccessKeyInput, setAdminAccessKeyInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
        role: targetRole,
        email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        isAdmin: false,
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

  const handlePreviewStudentBypass = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess({
      role: 'student',
      email: 'marie.student@gmail.com',
      displayName: studentDisplayInput.trim() || 'Marie',
      isAdmin: false,
      studyGoalNote: studyGoalNote.trim() || undefined,
    });
  };

  const handleAdminKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const verification = verifyAdminKey(adminAccessKeyInput);
    if (!verification.isValid) {
      setErrorMessage('Invalid Admin Access Key. Please check your key or use the master key.');
      return;
    }

    onSuccess({
      role: 'admin',
      email: 'admin@marielearning.app',
      displayName: verification.name || 'Administrator',
      isAdmin: true,
    });
  };

  const isAdminTab = role === 'admin';

  return (
    <div
      className={
        isModal
          ? 'w-full bg-white dark:bg-zinc-950 rounded-3xl shadow-2xl border border-rose-200/80 dark:border-zinc-800 overflow-hidden'
          : 'min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 flex items-center justify-center p-4 sm:p-6'
      }
    >
      <div className={isModal ? 'w-full p-6 sm:p-8' : 'w-full max-w-4xl bg-white dark:bg-zinc-950 rounded-3xl shadow-2xl border border-rose-200/80 dark:border-zinc-800 grid md:grid-cols-2 overflow-hidden'}>
        {/* Left Info Panel */}
        {!isModal && (
          <div className="p-8 sm:p-10 bg-gradient-to-br from-rose-600 to-pink-700 text-white flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/1onta backdrop-blur-md text-xs font-medium">
                <BookOpen className="w-4 h-4 text-rose-200" />
                <span>Marie’s Study Plan</span>
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
                  Focused study for Marie, clear oversight for educators.
                </h1>
                <p className="text-rose-100/90 text-sm leading-relaxed">
                  Choose Marie’s student workspace to study lessons, flashcards, and quizzes with verified progress tracking, or sign in as an educator using an access key.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/15 text-xs text-rose-100/80">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <p className="font-semibold text-white">Student Progress in Firebase</p>
                  <p className="text-rose-100/70">Records reading time, quizzes, and notes.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <p className="font-semibold text-white">Key-Based Admin Access</p>
                  <p className="text-rose-100/70">Secure passcode access for parents and educators.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right Authentication Form */}
        <section className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-xl text-rose-950 dark:text-white tracking-tight">
                {isAdminTab ? 'Educator Sign-In' : 'Student Sign-In'}
              </h2>
              <p className="text-xs text-rose-800/80 dark:text-zinc-400">
                {isAdminTab ? 'Enter your secure Admin Access Key' : 'Start your daily learning session'}
              </p>
            </div>
            {isModal && onClose && (
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-rose-100 dark:bg-zinc-900 text-rose-900 dark:text-zinc-300 flex items-center justify-center hover:bg-rose-200 transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Role Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-rose-100/70 dark:bg-zinc-900 border border-rose-200/50 dark:border-zinc-800">
            <button
              type="button"
              role="tab"
              aria-selected={!isAdminTab}
              onClick={() => {
                setRole('student');
                setErrorMessage(null);
              }}
              className={`py-2.5 rounded-xl text-xs font-semibold transition-all ${
                !isAdminTab
                  ? 'bg-white dark:bg-zinc-800 text-rose-950 dark:text-white shadow-sm'
                  : 'text-rose-800 dark:text-zinc-400 hover:text-rose-950 dark:hover:text-white'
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
              }}
              className={`py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isAdminTab
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'text-rose-800 dark:text-zinc-400 hover:text-rose-950 dark:hover:text-white'
              }`}
            >
              Educator / Admin
            </button>
          </div>

          {statusMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STUDENT SIGN-IN AREA */}
          {!isAdminTab && (
            <div className="space-y-5">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleGoogleAuth('student')}
                className="w-full h-11 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-white border border-zinc-800 text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285f4" d="M22.56 12.25q0-1.17-.2-2.25H12v4.26h5.92a5 5 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09" />
                  <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77A6.6 6.6 0 0 1 12 18.63a6.6 6.6 0 0 1-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23" />
                  <path fill="#fbbc05" d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l2.85-2.22z" />
                  <path fill="#ea4335" d="M12 5.38a6 6 0 0 1 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1C7.7 1 3.99 3.47 2.18 7.07l3.66 2.84A6.6 6.6 0 0 1 12 5.38" />
                </svg>
                <span>{isLoading ? 'Connecting Google Account...' : 'Sign in with Google (Student)'}</span>
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-rose-200 dark:border-zinc-800"></div>
                <span className="flex-shrink mx-4 text-xs text-rose-800 dark:text-zinc-500 uppercase tracking-wider font-medium">or quick start</span>
                <div className="flex-grow border-t border-rose-200 dark:border-zinc-800"></div>
              </div>

              <form onSubmit={handlePreviewStudentBypass} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="student-name-input" className="text-xs font-medium text-rose-950 dark:text-zinc-200">
                    Student Display Name
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    required
                    maxLength={50}
                    value={studentDisplayInput}
                    onChange={(e) => setStudentDisplayInput(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200/90 dark:border-zinc-700 text-sm text-rose-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="student-goal-input" className="text-xs font-medium text-rose-950 dark:text-zinc-200">
                    Today’s Study Goal (optional)
                  </label>
                  <input
                    id="student-goal-input"
                    type="text"
                    maxLength={140}
                    value={studyGoalNote}
                    onChange={(e) => setStudyGoalNote(e.target.value)}
                    placeholder="e.g. Complete 2 Mathematics lessons"
                    className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200/90 dark:border-zinc-700 text-sm text-rose-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>

                <button
                  type="submit"
                  className="liquid-btn-primary w-full h-11 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  <span>Start Studying as {studentDisplayInput.trim() || 'Marie'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* EDUCATOR / ADMIN ACCESS KEY SIGN-IN AREA */}
          {isAdminTab && (
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-rose-950 dark:text-white">
                  Educator & Parent Oversight Login
                </h3>
                <p className="text-xs sm:text-sm text-rose-800/80 dark:text-zinc-400">
                  Restricted to authorized educators, tutors, and parents. Enter your confidential access key to access the oversight panel.
                </p>
              </div>

              <form onSubmit={handleAdminKeySubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="admin-key-input" className="text-xs font-medium text-rose-950 dark:text-zinc-200">
                    Admin Access Key / Passcode
                  </label>

                  <div className="relative">
                    <input
                      id="admin-key-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={adminAccessKeyInput}
                      onChange={(e) => setAdminAccessKeyInput(e.target.value)}
                      placeholder="Enter confidential key..."
                      className="w-full h-11 pl-3.5 pr-12 rounded-xl bg-white dark:bg-zinc-900 border border-rose-200/90 dark:border-zinc-700 text-sm text-rose-950 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        title={showPassword ? 'Hide Key' : 'Show Key'}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 shadow-lg shadow-emerald-950/20"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In as Administrator</span>
                </button>
              </form>

              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 space-y-1">
                <p className="font-semibold text-zinc-200">Confidential Educator Portal</p>
                <p>
                  Access keys are managed privately by administrators. Students do not have access to this section.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
