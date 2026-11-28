import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  deleteDoc,
  collection,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with specific database ID (CRITICAL for Firestore Enterprise)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Primary hardcoded / bootstrapped superadmin
export const SUPERADMIN_EMAIL = 'joelndri146@gmail.com';

// Operation Types & Structured Error Handler
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test probe
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase Firestore is offline. Please check network connectivity.');
    }
    return false;
  }
}

// Data Interfaces
export interface AdminAllowlistEntry {
  email: string;
  role: 'admin' | 'viewer' | 'superadmin';
  addedBy: string;
  addedAt: string;
  notes?: string;
}

export interface StudentAuditLog {
  id: string;
  studentName?: string;
  subjectId: string;
  subjectName?: string;
  activityType: string;
  title: string;
  detail?: string;
  minutesSpent?: number;
  timestamp: string;
}

export interface AdminNote {
  id: string;
  authorEmail: string;
  title: string;
  content: string;
  category: 'praise' | 'assignment' | 'reminder' | 'general';
  createdAt: string;
}

// Auth & Access Control Helpers
export async function signInAdminWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export async function verifyAdminStatus(user: User): Promise<boolean> {
  if (!user.email) return false;
  const normalized = user.email.trim().toLowerCase();
  if (normalized === SUPERADMIN_EMAIL.toLowerCase()) {
    return true;
  }

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    const snap = await getDoc(docRef);
    return snap.exists();
  } catch (err) {
    console.error('Error verifying admin authorization:', err);
    return false;
  }
}

export async function fetchAdminAllowlist(): Promise<AdminAllowlistEntry[]> {
  try {
    const colRef = collection(db, 'admin_allowlist');
    const snapshot = await getDocs(colRef);
    const list: AdminAllowlistEntry[] = [];
    snapshot.forEach((d) => {
      list.push(d.data() as AdminAllowlistEntry);
    });
    localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(list));
    return list;
  } catch (error) {
    const cached = localStorage.getItem('marie_admin_allowlist_cache');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {}
    }
    return [];
  }
}

export async function addAdminToAllowlist(
  email: string,
  role: 'admin' | 'viewer' | 'superadmin',
  notes: string,
  addedBy: string,
): Promise<void> {
  const normalized = email.trim().toLowerCase();
  const entry: AdminAllowlistEntry = {
    email: normalized,
    role,
    addedBy,
    addedAt: new Date().toISOString(),
    notes: notes.trim() || undefined,
  };

  // Update local cache immediately
  try {
    const cached = localStorage.getItem('marie_admin_allowlist_cache');
    const list: AdminAllowlistEntry[] = cached ? JSON.parse(cached) : [];
    const filtered = list.filter((a) => a.email !== normalized);
    filtered.push(entry);
    localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(filtered));
  } catch {}

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    await setDoc(docRef, entry);
  } catch (error) {
    console.warn('Firestore write warning:', error);
  }
}

export async function removeAdminFromAllowlist(email: string): Promise<void> {
  const normalized = email.trim().toLowerCase();

  // Update local cache immediately
  try {
    const cached = localStorage.getItem('marie_admin_allowlist_cache');
    if (cached) {
      const list: AdminAllowlistEntry[] = JSON.parse(cached);
      const filtered = list.filter((a) => a.email !== normalized);
      localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(filtered));
    }
  } catch {}

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    await deleteDoc(docRef);
  } catch (error) {
    console.warn('Firestore delete warning:', error);
  }
}

export async function logStudentAuditRecord(record: StudentAuditLog): Promise<void> {
  try {
    const docRef = doc(db, 'student_audit_logs', record.id);
    await setDoc(docRef, record);
  } catch (error) {
    // Non-blocking log write
    console.warn('Could not save live student audit log to Firestore:', error);
  }
}

export async function fetchStudentAuditLogs(limitCount = 50): Promise<StudentAuditLog[]> {
  try {
    const colRef = collection(db, 'student_audit_logs');
    const q = query(colRef, orderBy('timestamp', 'desc'), limit(limitCount));
    const snapshot = await getDocs(q);
    const logs: StudentAuditLog[] = [];
    snapshot.forEach((d) => logs.push(d.data() as StudentAuditLog));
    return logs;
  } catch (error) {
    return [];
  }
}

export async function fetchAdminNotes(): Promise<AdminNote[]> {
  try {
    const colRef = collection(db, 'admin_notes');
    const q = query(colRef, orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    const notes: AdminNote[] = [];
    snapshot.forEach((d) => notes.push(d.data() as AdminNote));
    localStorage.setItem('marie_admin_notes_cache', JSON.stringify(notes));
    return notes;
  } catch (error) {
    const cached = localStorage.getItem('marie_admin_notes_cache');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {}
    }
    return [];
  }
}

export async function createAdminNote(note: AdminNote): Promise<void> {
  try {
    const cached = localStorage.getItem('marie_admin_notes_cache');
    const list: AdminNote[] = cached ? JSON.parse(cached) : [];
    const updated = [note, ...list.filter((n) => n.id !== note.id)];
    localStorage.setItem('marie_admin_notes_cache', JSON.stringify(updated));
  } catch {}

  try {
    const docRef = doc(db, 'admin_notes', note.id);
    await setDoc(docRef, note);
  } catch (error) {
    console.warn('Firestore note write warning:', error);
  }
}

export async function deleteAdminNote(noteId: string): Promise<void> {
  try {
    const cached = localStorage.getItem('marie_admin_notes_cache');
    if (cached) {
      const list: AdminNote[] = JSON.parse(cached);
      const filtered = list.filter((n) => n.id !== noteId);
      localStorage.setItem('marie_admin_notes_cache', JSON.stringify(filtered));
    }
  } catch {}

  try {
    const docRef = doc(db, 'admin_notes', noteId);
    await deleteDoc(docRef);
  } catch (error) {
    console.warn('Firestore note delete warning:', error);
  }
}
