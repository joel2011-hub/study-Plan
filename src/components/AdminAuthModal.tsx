import { useEffect } from 'react';
import {
  auth,
  verifyAdminStatus,
  SUPERADMIN_EMAIL,
} from '../lib/firebase';
import { SignInView } from './SignInView';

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
  useEffect(() => {
    if (!isOpen) return;

    const user = auth.currentUser;
    if (user && user.email) {
      const email = user.email.trim().toLowerCase();
      const isSuper = email === SUPERADMIN_EMAIL.toLowerCase();
      verifyAdminStatus(user).then((isAllowed) => {
        if (isAllowed || isSuper) {
          onAuthenticate({
            email: user.email || '',
            displayName: user.displayName,
            photoURL: user.photoURL,
            isSuperadmin: isSuper,
          });
        }
      });
    }
  }, [isOpen, onAuthenticate]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin and Educator Sign In"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-lg my-auto">
        <SignInView
          initialRole="admin"
          isModal={true}
          onClose={onClose}
          onSuccess={(result) => {
            const isSuper = result.email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase();
            if (result.isAdmin || isSuper) {
              onAuthenticate({
                email: result.email,
                displayName:
                  result.displayName ||
                  (isSuper ? 'Joel (Superadmin)' : result.email.split('@')[0]),
                photoURL: result.photoURL || auth.currentUser?.photoURL,
                isSuperadmin: isSuper,
              });
            } else {
              onClose();
            }
          }}
        />
      </div>
    </div>
  );
}
