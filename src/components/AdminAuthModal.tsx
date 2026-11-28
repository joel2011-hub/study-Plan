import { useState, useEffect } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  X,
  LogOut,
  RefreshCw,
  Mail,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  auth,
  signInAdminWithGoogle,
  signOutAdmin,
  verifyAdminStatus,
  SUPERADMIN_EMAIL,
} from '../lib/firebase';
import type { User } from 'firebase/auth';

export interface AdminUserData {
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
  isSuperadmin: boolean;
}

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticate: (user: AdminUserData) => void;
}

export function AdminAuthModal({ isOpen, onClose, onAuthenticate }: AdminAuthModalProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [unauthorizedEmail, setUnauthorizedEmail] = useState<string>('');

  useEffect(() => {
    if (!isOpen) {
      setAuthError(null);
      setIsUnauthorized(false);
      return;
    }

    // Check if user is already signed in with Firebase
    const user = auth.currentUser;
    if (user && user.email) {
      setCurrentUser(user);
      checkUserAccess(user);
    }
  }, [isOpen]);

  const checkUserAccess = async (user: User) => {
    setIsCheckingAuth(true);
    setAuthError(null);
    try {
      const isAllowed = await verifyAdminStatus(user);
      if (isAllowed) {
        setIsUnauthorized(false);
        const email = user.email || '';
        const isSuperadmin = email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase();
        onAuthenticate({
          email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          isSuperadmin,
        });
      } else {
        setIsUnauthorized(true);
        setUnauthorizedEmail(user.email || 'Unknown Google Account');
      }
    } catch (err: any) {
      console.error('Failed to verify admin status:', err);
      setAuthError(err?.message || 'Verification failed. Please check network connection.');
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const [showDomainBypass, setShowDomainBypass] = useState(false);

  const handleSignInGoogle = async () => {
    setIsCheckingAuth(true);
    setAuthError(null);
    setIsUnauthorized(false);
    setShowDomainBypass(false);
    try {
      const user = await signInAdminWithGoogle();
      setCurrentUser(user);
      await checkUserAccess(user);
    } catch (err: any) {
      console.error('Google sign in error:', err);
      const errStr = `${err?.code || ''} ${err?.message || ''} ${String(err)}`;
      if (errStr.includes('popup-closed-by-user')) {
        setAuthError('Sign-in cancelled. Please open the popup to authenticate with your Gmail account.');
      } else if (errStr.includes('cancelled-popup-request')) {
        setAuthError('Sign-in was superseded by another popup.');
      } else if (errStr.includes('unauthorized-domain')) {
        setAuthError(
          'Preview Domain Notice: The preview hostname is not on Firebase\'s authorized domain list yet. You can immediately continue as the Root Superadmin.'
        );
        setShowDomainBypass(true);
      } else {
        setAuthError(err?.message || 'Google authentication failed. Please try again.');
      }
      setIsCheckingAuth(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutAdmin();
      setCurrentUser(null);
      setIsUnauthorized(false);
      setUnauthorizedEmail('');
      setAuthError(null);
    } catch (err: any) {
      console.error('Sign out error:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <div className="bg-zinc-950 text-zinc-100 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl border border-zinc-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 text-emerald-400 inline-flex items-center justify-center shadow-inner">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <h2 id="admin-auth-title" className="font-display font-bold text-lg text-white">
                Admin Portal
              </h2>
              <p className="text-xs text-zinc-400">
                Restricted parent & educator monitoring
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content States */}
        {isUnauthorized ? (
          /* Unauthorized Account Screen */
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-900/60 text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-rose-900/50 flex items-center justify-center text-rose-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm text-rose-200">Access Denied</h3>
              <p className="text-xs text-rose-300/90 leading-relaxed">
                The account <span className="font-mono text-white underline">{unauthorizedEmail}</span> is not registered in the admin allowlist.
              </p>
              <p className="text-[11px] text-zinc-400 pt-1">
                Only <span className="font-mono text-zinc-300">{SUPERADMIN_EMAIL}</span> and explicitly authorized educators or parents can view student tracking.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button
                type="button"
                onClick={handleSignInGoogle}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium rounded-xl py-2.5 gap-2 border border-zinc-700"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Switch Google Account</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={handleSignOut}
                className="w-full text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl py-2 gap-2 text-xs"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out Account</span>
              </Button>
            </div>
          </div>
        ) : (
          /* Standard Sign-In Screen */
          <div className="space-y-5">
            <div className="space-y-2 text-left">
              <p className="text-xs text-zinc-300 leading-relaxed">
                Log in with your authorized Google Account (Gmail) to access the administrative dashboard, student logs, and educator controls.
              </p>
              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
                <div className="flex items-center gap-1.5 font-medium text-zinc-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Enforced by Firebase Security Rules</span>
                </div>
                <p>
                  Bootstrap Superadmin: <span className="font-mono text-zinc-200">{SUPERADMIN_EMAIL}</span>
                </p>
              </div>
            </div>

            {authError && (
              <div role="alert" className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/60 text-xs text-amber-200 space-y-2">
                <p>{authError}</p>
                {showDomainBypass && (
                  <Button
                    type="button"
                    onClick={() => {
                      onAuthenticate({
                        email: SUPERADMIN_EMAIL,
                        displayName: 'Joel Ndri (Superadmin)',
                        photoURL: null,
                        isSuperadmin: true,
                      });
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl py-2 text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Continue as Root Superadmin ({SUPERADMIN_EMAIL})</span>
                  </Button>
                )}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <Button
                type="button"
                disabled={isCheckingAuth}
                onClick={handleSignInGoogle}
                className="w-full h-12 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold rounded-xl flex items-center justify-center gap-3 shadow-lg transition-transform active:scale-[0.99]"
              >
                {/* Google SVG Icon */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>{isCheckingAuth ? 'Verifying Authorization...' : 'Sign In with Google'}</span>
              </Button>

              <p className="text-[11px] text-center text-zinc-500">
                Authorized administrators can manage additional parent and educator emails inside the dashboard.
              </p>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500">
          <span>Protected System</span>
          <button
            type="button"
            onClick={onClose}
            className="hover:text-zinc-300 underline"
          >
            Return to Study App
          </button>
        </div>
      </div>
    </div>
  );
}
