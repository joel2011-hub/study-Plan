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
            if (result.isAdmin) {
              onAuthenticate({
                email: result.email,
                displayName: result.displayName || 'Administrator',
                photoURL: result.photoURL,
                isSuperadmin: true,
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
