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
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  writeBatch,
} from 'firebase/firestore';
import type {
  CurriculumTopic,
  Lesson,
  Subject,
  SubjectId,
  UserProgressState,
} from '../types/study';
import {
  planSubjectCurriculumSyncBatches,
  type CurriculumSyncBatchReport,
} from '../utils/curriculumVerification';
import { loadProgressState, saveProgressState } from '../utils/storage';
import {
  MAX_DAILY_STUDY_MINUTES,
  computeEmailTrackingStatus,
  createStarterAssignedPlanner,
  normalizeEmail,
  parseGmailMessageMetadata,
  validateDailyAllocations,
  type EmailActivityItem,
  type StudentAccount,
  type StudentNotification,
  type StudentPlanner,
  type TrackedEmailAccount,
} from '../utils/plannerEngine';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with optional database ID if present in config
const firestoreDatabaseId = (firebaseConfig as { firestoreDatabaseId?: string }).firestoreDatabaseId;
export const db = firestoreDatabaseId ? getFirestore(app, firestoreDatabaseId) : getFirestore(app);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const GMAIL_READONLY_SCOPE = 'https://www.googleapis.com/auth/gmail.readonly';
export const gmailProvider = new GoogleAuthProvider();
gmailProvider.addScope(GMAIL_READONLY_SCOPE);
gmailProvider.setCustomParameters({ prompt: 'consent select_account' });

// Strictly in-memory Gmail access token (never persisted to Web Storage)
let cachedGmailAccessToken: string | null = null;

export function getGmailAccessToken(): string | null {
  return cachedGmailAccessToken;
}

export function clearGmailAccessToken(): void {
  cachedGmailAccessToken = null;
}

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

async function runFirestoreSync(op: Promise<unknown>, timeoutMs = 3000): Promise<void> {
  try {
    await Promise.race([
      op,
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch (err) {
    console.warn('Firestore sync warning:', err);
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
  studentId?: string;
  subjectId: string;
  subjectName?: string;
  activityType: string;
  title: string;
  detail?: string;
  minutesSpent?: number;
  timestamp: string;
  verificationStatus?: 'verified' | 'flagged' | 'reviewed';
  verificationBadge?: string;
  activeSeconds?: number;
  tabSwitches?: number;
  studentWorkNotes?: string;
  scorePercent?: number;
  adminApproved?: boolean;
  adminApprovedBy?: string;
  adminFeedback?: string;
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
export async function signInWithGoogleAccount(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function authorizeGmailAccess(loginHint?: string): Promise<{
  user: User;
  accessToken: string | null;
  email: string;
}> {
  const provider = new GoogleAuthProvider();
  provider.addScope(GMAIL_READONLY_SCOPE);
  provider.setCustomParameters(
    loginHint
      ? { prompt: 'consent select_account', login_hint: normalizeEmail(loginHint) }
      : { prompt: 'consent select_account' },
  );
  const result = await signInWithPopup(auth, provider);
  const credential = GoogleAuthProvider.credentialFromResult(result);
  const token = credential?.accessToken ?? null;
  if (token) {
    cachedGmailAccessToken = token;
  }
  return {
    user: result.user,
    accessToken: token,
    email: normalizeEmail(result.user.email || loginHint || ''),
  };
}

export async function signInAdminWithGoogle(): Promise<User> {
  return signInWithGoogleAccount();
}

export async function signOutAdmin(): Promise<void> {
  clearGmailAccessToken();
  await signOut(auth);
}

export async function verifyAdminStatus(user: User): Promise<boolean> {
  if (!user.email) return false;
  const normalized = user.email.trim().toLowerCase();
  if (normalized === SUPERADMIN_EMAIL.toLowerCase()) {
    return true;
  }

  // Check local allowlist cache first for instant verification
  try {
    const cached = localStorage.getItem('marie_admin_allowlist_cache');
    if (cached) {
      const list: AdminAllowlistEntry[] = JSON.parse(cached);
      if (list.some((a) => a.email.toLowerCase() === normalized)) {
        return true;
      }
    }
  } catch {}

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    const snap = await getDoc(docRef);
    if (snap.exists()) return true;
  } catch (err) {
    console.warn('Error verifying admin authorization from Firestore:', err);
  }

  return false;
}

export async function fetchAdminAllowlist(): Promise<AdminAllowlistEntry[]> {
  try {
    const colRef = collection(db, 'admin_allowlist');
    const snapshot = await getDocs(colRef);
    const list: AdminAllowlistEntry[] = [];
    snapshot.forEach((d) => {
      list.push(d.data() as AdminAllowlistEntry);
    });

    // Always ensure permanent superadmin is present
    if (!list.some((a) => a.email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase())) {
      list.unshift({
        email: SUPERADMIN_EMAIL.toLowerCase(),
        role: 'superadmin',
        addedBy: 'System',
        addedAt: new Date().toISOString(),
        notes: 'Permanent Superadmin',
      });
    }

    localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(list));
    return list;
  } catch (error) {
    console.warn('Could not fetch admin allowlist from server, using cache/fallback:', error);
    const cached = localStorage.getItem('marie_admin_allowlist_cache');
    if (cached) {
      try {
        const list = JSON.parse(cached);
        if (Array.isArray(list) && list.length > 0) return list;
      } catch {}
    }
    return [{
      email: SUPERADMIN_EMAIL.toLowerCase(),
      role: 'superadmin',
      addedBy: 'System',
      addedAt: new Date().toISOString(),
      notes: 'Permanent Superadmin',
    }];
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
    const filtered = list.filter((a) => a.email.toLowerCase() !== normalized);
    filtered.push(entry);
    localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(filtered));
  } catch {}

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    await runFirestoreSync(setDoc(docRef, entry));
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
      const filtered = list.filter((a) => a.email.toLowerCase() !== normalized);
      localStorage.setItem('marie_admin_allowlist_cache', JSON.stringify(filtered));
    }
  } catch {}

  try {
    const docRef = doc(db, 'admin_allowlist', normalized);
    await runFirestoreSync(deleteDoc(docRef));
  } catch (error) {
    console.warn('Firestore delete warning:', error);
  }
}

export async function logStudentAuditRecord(record: StudentAuditLog): Promise<void> {
  const effectiveStudentId = (record.studentId || getEffectiveUserId() || DEFAULT_STUDENT_ID).toLowerCase();
  const sanitized = JSON.parse(
    JSON.stringify({
      ...record,
      studentId: effectiveStudentId,
    }),
  ) as StudentAuditLog;

  try {
    const cached = localStorage.getItem('marie_student_audit_cache');
    const existing: StudentAuditLog[] = cached ? JSON.parse(cached) : [];
    const next = [sanitized, ...existing.filter((l) => l.id !== sanitized.id)].slice(0, 100);
    localStorage.setItem('marie_student_audit_cache', JSON.stringify(next));
  } catch {}

  try {
    const docRef = doc(db, 'student_audit_logs', sanitized.id);
    await runFirestoreSync(setDoc(docRef, sanitized));
  } catch (error) {
    // Non-blocking log write
    console.warn('Could not save live student audit log to Firestore:', error);
  }
}

export async function fetchStudentAuditLogs(limitCount = 50): Promise<StudentAuditLog[]> {
  let localCached: StudentAuditLog[] = [];
  try {
    const cached = localStorage.getItem('marie_student_audit_cache');
    if (cached) localCached = JSON.parse(cached);
  } catch {}

  try {
    const colRef = collection(db, 'student_audit_logs');
    const q = query(colRef, orderBy('timestamp', 'desc'), limit(limitCount));
    const snapshot = await getDocs(q);
    const merged = new Map<string, StudentAuditLog>();
    localCached.forEach((l) => merged.set(l.id, l));
    snapshot.forEach((d) => {
      const item = d.data() as StudentAuditLog;
      merged.set(item.id, item);
    });
    const sorted = Array.from(merged.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limitCount);
    localStorage.setItem('marie_student_audit_cache', JSON.stringify(sorted));
    return sorted;
  } catch (error) {
    return localCached.slice(0, limitCount);
  }
}

export function subscribeToStudentAuditLogs(
  onUpdate: (logs: StudentAuditLog[]) => void,
  limitCount = 50,
  studentIdFilter?: string,
): () => void {
  let localCached: StudentAuditLog[] = [];
  try {
    const cached = localStorage.getItem('marie_student_audit_cache');
    if (cached) {
      localCached = JSON.parse(cached);
      if (studentIdFilter) {
        const norm = studentIdFilter.toLowerCase();
        onUpdate(localCached.filter((l) => !l.studentId || l.studentId.toLowerCase() === norm).slice(0, limitCount));
      } else {
        onUpdate(localCached.slice(0, limitCount));
      }
    }
  } catch {}

  try {
    const colRef = collection(db, 'student_audit_logs');
    const q = studentIdFilter
      ? query(
          colRef,
          where('studentId', '==', studentIdFilter.toLowerCase()),
          limit(limitCount),
        )
      : query(colRef, orderBy('timestamp', 'desc'), limit(limitCount));

    return onSnapshot(
      q,
      (snapshot) => {
        let freshLocal: StudentAuditLog[] = [];
        try {
          const c = localStorage.getItem('marie_student_audit_cache');
          if (c) freshLocal = JSON.parse(c);
        } catch {}

        const merged = new Map<string, StudentAuditLog>();
        freshLocal.forEach((l) => {
          if (!studentIdFilter || !l.studentId || l.studentId.toLowerCase() === studentIdFilter.toLowerCase()) {
            merged.set(l.id, l);
          }
        });
        snapshot.forEach((d) => {
          const item = d.data() as StudentAuditLog;
          merged.set(item.id, item);
        });
        const sorted = Array.from(merged.values())
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
          .slice(0, limitCount);
        onUpdate(sorted);
      },
      (err) => {
        console.warn('Audit log real-time listener fallback to cache:', err);
      },
    );
  } catch {
    return () => {};
  }
}

export async function updateStudentAuditVerification(
  logId: string,
  adminEmail: string,
  status: 'reviewed' | 'flagged',
  adminFeedback?: string,
): Promise<void> {
  const cleanFeedback = adminFeedback?.trim();
  const patch: Partial<StudentAuditLog> = {
    verificationStatus: status,
    adminApproved: status === 'reviewed',
    adminApprovedBy: adminEmail,
    verificationBadge:
      status === 'reviewed'
        ? `Signed off by ${adminEmail}`
        : `Flagged for follow-up by ${adminEmail}`,
    ...(cleanFeedback ? { adminFeedback: cleanFeedback } : {}),
  };

  try {
    const cached = localStorage.getItem('marie_student_audit_cache');
    if (cached) {
      const list: StudentAuditLog[] = JSON.parse(cached);
      const updated = list.map((l) => (l.id === logId ? { ...l, ...patch } : l));
      localStorage.setItem('marie_student_audit_cache', JSON.stringify(updated));
    }
  } catch {}

  try {
    const docRef = doc(db, 'student_audit_logs', logId);
    await updateDoc(docRef, patch);
  } catch (error) {
    console.warn('Firestore audit verification update warning:', error);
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

// -------------------------------------------------------------
// User Study Progress & Custom Curriculum Firestore Cloud Sync
// -------------------------------------------------------------
export const DEFAULT_STUDENT_ID = 'marie';

export function getEffectiveUserId(): string {
  const user = auth.currentUser;
  if (user?.uid) return user.uid;
  if (user?.email) return user.email.trim().toLowerCase();
  return DEFAULT_STUDENT_ID;
}

export interface FirestoreUserStudyRecord {
  userId: string;
  studentName: string;
  completedLessonIds: string[];
  customLessons: any[];
  customFlashcards: any[];
  customQuestions: any[];
  flashcardStatus: Record<string, 'known' | 'practice'>;
  quizHighScores: Record<string, number>;
  testHistory: any[];
  savedWorksheets: any[];
  plannedSessions: any[];
  recentActivity: any[];
  streakDays: number;
  lastStudyDate: string | null;
  weeklyMinutesByDay: Record<string, number>;
  lastVisited: any;
  preferences: any;
  updatedAt: string;
}

export async function saveUserStudyProgressToFirestore(
  userId: string,
  progress: UserProgressState,
): Promise<void> {
  const normalizedId = (userId || DEFAULT_STUDENT_ID).toLowerCase();

  // Optimistically persist to local storage first
  try {
    saveProgressState(progress);
  } catch {}

  // Sanitize undefined fields for Firestore
  const cleanPayload = JSON.parse(
    JSON.stringify({
      userId: normalizedId,
      studentName: progress.preferences.studentName || 'Marie',
      completedLessonIds: progress.completedLessonIds || [],
      customLessons: progress.customLessons || [],
      customFlashcards: progress.customFlashcards || [],
      customQuestions: progress.customQuestions || [],
      flashcardStatus: progress.flashcardStatus || {},
      quizHighScores: progress.quizHighScores || {},
      testHistory: progress.testHistory || [],
      savedWorksheets: progress.savedWorksheets || [],
      plannedSessions: progress.plannedSessions || [],
      recentActivity: progress.recentActivity || [],
      streakDays: progress.streakDays || 0,
      lastStudyDate: progress.lastStudyDate || null,
      weeklyMinutesByDay: progress.weeklyMinutesByDay || {},
      lastVisited: progress.lastVisited || null,
      preferences: progress.preferences,
      updatedAt: new Date().toISOString(),
    }),
  );

  try {
    const docRef = doc(db, 'user_study_progress', normalizedId);
    await setDoc(docRef, cleanPayload, { merge: true });
  } catch (error) {
    console.warn('Firestore study progress save warning (local cache retained):', error);
  }
}

export async function fetchUserStudyProgressFromFirestore(
  userId: string,
): Promise<UserProgressState> {
  const normalizedId = (userId || DEFAULT_STUDENT_ID).toLowerCase();
  const fallback = loadProgressState();

  try {
    const docRef = doc(db, 'user_study_progress', normalizedId);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const data = snap.data() as Partial<FirestoreUserStudyRecord>;
      const merged: UserProgressState = {
        ...fallback,
        completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds : fallback.completedLessonIds,
        customLessons: Array.isArray(data.customLessons) ? data.customLessons : fallback.customLessons,
        customFlashcards: Array.isArray(data.customFlashcards) ? data.customFlashcards : fallback.customFlashcards,
        customQuestions: Array.isArray(data.customQuestions) ? data.customQuestions : fallback.customQuestions,
        flashcardStatus: data.flashcardStatus ?? fallback.flashcardStatus,
        quizHighScores: data.quizHighScores ?? fallback.quizHighScores,
        testHistory: Array.isArray(data.testHistory) ? data.testHistory : fallback.testHistory,
        savedWorksheets: Array.isArray(data.savedWorksheets) ? data.savedWorksheets : fallback.savedWorksheets,
        plannedSessions: Array.isArray(data.plannedSessions) ? data.plannedSessions : fallback.plannedSessions,
        recentActivity: Array.isArray(data.recentActivity) ? data.recentActivity : fallback.recentActivity,
        streakDays: typeof data.streakDays === 'number' ? data.streakDays : fallback.streakDays,
        lastStudyDate: data.lastStudyDate ?? fallback.lastStudyDate,
        weeklyMinutesByDay: data.weeklyMinutesByDay ?? fallback.weeklyMinutesByDay,
        lastVisited: data.lastVisited ?? fallback.lastVisited,
        preferences: {
          ...fallback.preferences,
          ...(data.preferences ?? {}),
        },
      };
      saveProgressState(merged);
      return merged;
    } else {
      // First time initialization in Firestore
      await saveUserStudyProgressToFirestore(normalizedId, fallback);
      return fallback;
    }
  } catch (error) {
    console.warn('Could not fetch study progress from Firestore, falling back to local cache:', error);
    return fallback;
  }
}

export function subscribeToUserStudyProgress(
  userId: string,
  onUpdate: (data: UserProgressState) => void,
): () => void {
  const normalizedId = (userId || DEFAULT_STUDENT_ID).toLowerCase();
  const docRef = doc(db, 'user_study_progress', normalizedId);

  return onSnapshot(
    docRef,
    { includeMetadataChanges: true },
    (snap) => {
      // Ignore local optimistic writes to prevent re-render loops with local React state
      if (snap.metadata.hasPendingWrites) {
        return;
      }
      if (snap.exists()) {
        const data = snap.data() as Partial<FirestoreUserStudyRecord>;
        const fallback = loadProgressState();
        const merged: UserProgressState = {
          ...fallback,
          completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds : fallback.completedLessonIds,
          customLessons: Array.isArray(data.customLessons) ? data.customLessons : fallback.customLessons,
          customFlashcards: Array.isArray(data.customFlashcards) ? data.customFlashcards : fallback.customFlashcards,
          customQuestions: Array.isArray(data.customQuestions) ? data.customQuestions : fallback.customQuestions,
          flashcardStatus: data.flashcardStatus ?? fallback.flashcardStatus,
          quizHighScores: data.quizHighScores ?? fallback.quizHighScores,
          testHistory: Array.isArray(data.testHistory) ? data.testHistory : fallback.testHistory,
          savedWorksheets: Array.isArray(data.savedWorksheets) ? data.savedWorksheets : fallback.savedWorksheets,
          plannedSessions: Array.isArray(data.plannedSessions) ? data.plannedSessions : fallback.plannedSessions,
          recentActivity: Array.isArray(data.recentActivity) ? data.recentActivity : fallback.recentActivity,
          streakDays: typeof data.streakDays === 'number' ? data.streakDays : fallback.streakDays,
          lastStudyDate: data.lastStudyDate ?? fallback.lastStudyDate,
          weeklyMinutesByDay: data.weeklyMinutesByDay ?? fallback.weeklyMinutesByDay,
          lastVisited: data.lastVisited ?? fallback.lastVisited,
          preferences: {
            ...fallback.preferences,
            ...(data.preferences ?? {}),
          },
        };
        const currentStored = localStorage.getItem('marie_study_progress_v1');
        const serialized = JSON.stringify(merged);
        if (currentStored === serialized) {
          return;
        }
        saveProgressState(merged);
        onUpdate(merged);
      }
    },
    (err) => {
      console.warn('Firestore study progress subscription warning:', err);
    },
  );
}

// -------------------------------------------------------------
// Admin-Controlled Email Tracking, Student Planners & Notifications
// -------------------------------------------------------------
const STORAGE_KEYS = {
  students: 'marie_student_accounts_cache',
  trackedEmails: 'marie_tracked_emails_cache',
  emailActivity: 'marie_email_activity_cache',
  planners: 'marie_student_planners_cache',
  notifications: 'marie_student_notifications_cache',
  curriculumTopics: 'marie_curriculum_topics_overrides_v1',
  curriculumLessons: 'marie_curriculum_lessons_overrides_v1',
} as const;

const LOCAL_SYNC_EVENT = 'marie-firestore-local-sync';

function emitLocalSync(channel: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LOCAL_SYNC_EVENT, { detail: channel }));
  }
}

function readLocalArray<T>(key: string, fallbackFactory?: () => T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as T[];
    }
  } catch {}
  if (fallbackFactory) {
    const seeded = fallbackFactory();
    try {
      localStorage.setItem(key, JSON.stringify(seeded));
    } catch {}
    return seeded;
  }
  return [];
}

function writeLocalArray<T>(key: string, items: T[], channel: string) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {}
  emitLocalSync(channel);
}

export function createStarterStudentAccounts(): StudentAccount[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'marie',
      studentId: 'marie',
      name: 'Marie',
      email: 'marie.student@gmail.com',
      grade: 'Grade 7',
      status: 'active',
      authorizedAdminEmails: [SUPERADMIN_EMAIL],
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function createStarterNotifications(): StudentNotification[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'notif-starter-planner',
      studentId: 'marie',
      title: 'Daily Study Plan Assigned (180 min/day)',
      message:
        'Your educator assigned a balanced daily study schedule across Mathematics, Biology, Science, English, Economics, Spanish, French, and Computer Science.',
      type: 'planner_update',
      read: false,
      createdAt: now,
      actionSection: 'planner',
    },
  ];
}

// 1. Student Accounts
export function subscribeToStudentAccounts(
  onUpdate: (students: StudentAccount[]) => void,
): () => void {
  const getLocal = () => readLocalArray<StudentAccount>(STORAGE_KEYS.students, createStarterStudentAccounts);
  onUpdate(getLocal());

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'students') {
      onUpdate(getLocal());
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'student_accounts');
    unsubFirestore = onSnapshot(
      colRef,
      (snap) => {
        const merged = new Map<string, StudentAccount>();
        getLocal().forEach((s) => merged.set(s.studentId, s));
        snap.forEach((d) => {
          const item = d.data() as StudentAccount;
          merged.set(item.studentId, item);
        });
        const sorted = Array.from(merged.values()).sort((a, b) => a.name.localeCompare(b.name));
        writeLocalArray(STORAGE_KEYS.students, sorted, 'students-remote');
        onUpdate(sorted);
      },
      (err) => {
        console.warn('Student accounts listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function upsertStudentAccount(student: StudentAccount): Promise<void> {
  const cleanId = student.studentId.trim().toLowerCase().replace(/[^a-z0-9._@-]/g, '-') || `stu-${Date.now()}`;
  const cleanEmail = normalizeEmail(student.email);
  const adminList = Array.from(
    new Set([...(student.authorizedAdminEmails || []), SUPERADMIN_EMAIL].map(normalizeEmail)),
  );
  const record: StudentAccount = JSON.parse(
    JSON.stringify({
      ...student,
      id: cleanId,
      studentId: cleanId,
      email: cleanEmail,
      name: student.name.trim(),
      grade: student.grade.trim() || 'Grade 7',
      authorizedAdminEmails: adminList,
      updatedAt: new Date().toISOString(),
    }),
  );

  const current = readLocalArray<StudentAccount>(STORAGE_KEYS.students, createStarterStudentAccounts);
  const next = [record, ...current.filter((s) => s.studentId !== cleanId)];
  writeLocalArray(STORAGE_KEYS.students, next, 'students');

  try {
    await runFirestoreSync(setDoc(doc(db, 'student_accounts', cleanId), record, { merge: true }));
  } catch (err) {
    console.warn('Firestore student account write warning:', err);
  }
}

export async function deleteStudentAccount(studentId: string): Promise<void> {
  const current = readLocalArray<StudentAccount>(STORAGE_KEYS.students, createStarterStudentAccounts);
  writeLocalArray(
    STORAGE_KEYS.students,
    current.filter((s) => s.studentId !== studentId),
    'students',
  );
  try {
    await runFirestoreSync(deleteDoc(doc(db, 'student_accounts', studentId)));
  } catch (err) {
    console.warn('Firestore student account delete warning:', err);
  }
}

// 2. Tracked Email Accounts
export function subscribeToTrackedEmails(
  onUpdate: (accounts: TrackedEmailAccount[]) => void,
  studentIdFilter?: string,
): () => void {
  const filterList = (items: TrackedEmailAccount[]) =>
    studentIdFilter
      ? items.filter((a) => a.studentId.toLowerCase() === studentIdFilter.toLowerCase())
      : items;

  const getLocal = () => readLocalArray<TrackedEmailAccount>(STORAGE_KEYS.trackedEmails, () => []);
  onUpdate(filterList(getLocal()));

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'trackedEmails') {
      onUpdate(filterList(getLocal()));
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'tracked_emails');
    const q = studentIdFilter
      ? query(colRef, where('studentId', '==', studentIdFilter.toLowerCase()))
      : colRef;
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const merged = new Map<string, TrackedEmailAccount>();
        getLocal().forEach((item) => merged.set(item.id, item));
        snap.forEach((d) => {
          const item = d.data() as TrackedEmailAccount;
          merged.set(item.id, item);
        });
        const sorted = Array.from(merged.values()).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
        if (!studentIdFilter) {
          writeLocalArray(STORAGE_KEYS.trackedEmails, sorted, 'trackedEmails-remote');
        }
        onUpdate(filterList(sorted));
      },
      (err) => {
        console.warn('Tracked emails listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function upsertTrackedEmail(account: TrackedEmailAccount): Promise<TrackedEmailAccount> {
  const cleanEmail = normalizeEmail(account.email);
  const docId = account.id || `email-${cleanEmail.replace(/[^a-z0-9._-]/g, '_')}`;
  const status = computeEmailTrackingStatus(account.authorized, account.trackingEnabled);
  const clean: TrackedEmailAccount = JSON.parse(
    JSON.stringify({
      ...account,
      id: docId,
      email: cleanEmail,
      provider: 'gmail',
      status,
      updatedAt: new Date().toISOString(),
    }),
  );

  const current = readLocalArray<TrackedEmailAccount>(STORAGE_KEYS.trackedEmails, () => []);
  const next = [clean, ...current.filter((item) => item.id !== docId && item.email !== cleanEmail)];
  writeLocalArray(STORAGE_KEYS.trackedEmails, next, 'trackedEmails');

  try {
    await runFirestoreSync(setDoc(doc(db, 'tracked_emails', docId), clean, { merge: true }));
  } catch (err) {
    console.warn('Firestore tracked email save warning:', err);
  }
  return clean;
}

export async function deleteTrackedEmail(emailId: string): Promise<void> {
  const current = readLocalArray<TrackedEmailAccount>(STORAGE_KEYS.trackedEmails, () => []);
  const target = current.find((a) => a.id === emailId);
  writeLocalArray(
    STORAGE_KEYS.trackedEmails,
    current.filter((a) => a.id !== emailId),
    'trackedEmails',
  );
  if (target) {
    const activity = readLocalArray<EmailActivityItem>(STORAGE_KEYS.emailActivity, () => []);
    writeLocalArray(
      STORAGE_KEYS.emailActivity,
      activity.filter((item) => item.accountEmail !== target.email),
      'emailActivity',
    );
  }

  try {
    await runFirestoreSync(deleteDoc(doc(db, 'tracked_emails', emailId)));
  } catch (err) {
    console.warn('Firestore tracked email delete warning:', err);
  }
}

// 3. Gmail API Read-Only Metadata Sync & Email Activity Store
export async function fetchGmailMessagesForTracking(
  accessToken: string,
  accountEmail: string,
  studentId: string,
  maxResults = 10,
): Promise<EmailActivityItem[]> {
  const listRes = await fetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${maxResults}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!listRes.ok) {
    const errText = await listRes.text().catch(() => '');
    throw new Error(`Gmail API error (${listRes.status}): ${errText || listRes.statusText}`);
  }
  const listJson = (await listRes.json()) as { messages?: Array<{ id?: string }> };
  const messageRefs = Array.isArray(listJson.messages) ? listJson.messages : [];
  const results: EmailActivityItem[] = [];

  for (const ref of messageRefs.slice(0, maxResults)) {
    if (!ref.id) continue;
    const msgRes = await fetch(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(ref.id)}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    if (!msgRes.ok) continue;
    const rawMsg = await msgRes.json();
    results.push(parseGmailMessageMetadata(rawMsg, accountEmail, studentId));
  }

  return results;
}

export async function saveEmailActivityItems(items: EmailActivityItem[]): Promise<void> {
  if (!items.length) return;
  const current = readLocalArray<EmailActivityItem>(STORAGE_KEYS.emailActivity, () => []);
  const map = new Map<string, EmailActivityItem>();
  current.forEach((item) => map.set(item.id, item));
  items.forEach((item) => map.set(item.id, item));
  const sorted = Array.from(map.values())
    .sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime())
    .slice(0, 100);
  writeLocalArray(STORAGE_KEYS.emailActivity, sorted, 'emailActivity');

  try {
    await runFirestoreSync(
      Promise.all(
        items.map((item) =>
          setDoc(doc(db, 'tracked_email_activity', item.id), JSON.parse(JSON.stringify(item)), {
            merge: true,
          }),
        ),
      ),
    );
  } catch (err) {
    console.warn('Firestore email activity save warning:', err);
  }
}

export function subscribeToEmailActivity(
  onUpdate: (items: EmailActivityItem[]) => void,
  studentIdFilter?: string,
): () => void {
  const filterItems = (items: EmailActivityItem[]) =>
    studentIdFilter
      ? items.filter((a) => a.studentId.toLowerCase() === studentIdFilter.toLowerCase())
      : items;

  const getLocal = () => readLocalArray<EmailActivityItem>(STORAGE_KEYS.emailActivity, () => []);
  onUpdate(filterItems(getLocal()));

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'emailActivity') {
      onUpdate(filterItems(getLocal()));
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'tracked_email_activity');
    const q = studentIdFilter
      ? query(colRef, where('studentId', '==', studentIdFilter.toLowerCase()), limit(50))
      : query(colRef, limit(80));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const merged = new Map<string, EmailActivityItem>();
        getLocal().forEach((item) => merged.set(item.id, item));
        snap.forEach((d) => {
          const item = d.data() as EmailActivityItem;
          merged.set(item.id, item);
        });
        const sorted = Array.from(merged.values()).sort(
          (a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime(),
        );
        if (!studentIdFilter) {
          writeLocalArray(STORAGE_KEYS.emailActivity, sorted, 'emailActivity-remote');
        }
        onUpdate(filterItems(sorted));
      },
      (err) => {
        console.warn('Email activity listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

// 4. Admin-Assigned Student Planners (<= 180 minutes / day)
export function subscribeToStudentPlanners(
  onUpdate: (planners: StudentPlanner[]) => void,
  studentIdFilter?: string,
): () => void {
  const filterPlanners = (items: StudentPlanner[]) =>
    studentIdFilter
      ? items.filter((p) => p.studentId.toLowerCase() === studentIdFilter.toLowerCase())
      : items;

  const getLocal = () =>
    readLocalArray<StudentPlanner>(STORAGE_KEYS.planners, () => [createStarterAssignedPlanner()]);
  onUpdate(filterPlanners(getLocal()));

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'planners') {
      onUpdate(filterPlanners(getLocal()));
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'student_planners');
    const q = studentIdFilter
      ? query(colRef, where('studentId', '==', studentIdFilter.toLowerCase()))
      : colRef;
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const merged = new Map<string, StudentPlanner>();
        getLocal().forEach((item) => merged.set(item.id, item));
        snap.forEach((d) => {
          const item = d.data() as StudentPlanner;
          merged.set(item.id, item);
        });
        const sorted = Array.from(merged.values()).sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
        if (!studentIdFilter) {
          writeLocalArray(STORAGE_KEYS.planners, sorted, 'planners-remote');
        }
        onUpdate(filterPlanners(sorted));
      },
      (err) => {
        console.warn('Student planners listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function upsertStudentPlanner(planner: StudentPlanner): Promise<StudentPlanner> {
  const validation = validateDailyAllocations(
    planner.subjectAllocations,
    planner.startDate,
    planner.endDate,
  );
  if (!validation.valid) {
    throw new Error(validation.error || 'Daily study planner exceeds 180-minute daily limit.');
  }

  const cleanPlanner: StudentPlanner = JSON.parse(
    JSON.stringify({
      ...planner,
      maxDailyMinutes: MAX_DAILY_STUDY_MINUTES,
      totalDailyMinutes: validation.totalMinutes,
      updatedAt: new Date().toISOString(),
    }),
  );

  const current = readLocalArray<StudentPlanner>(STORAGE_KEYS.planners, () => [
    createStarterAssignedPlanner(),
  ]);
  const next = [cleanPlanner, ...current.filter((p) => p.id !== cleanPlanner.id)];
  writeLocalArray(STORAGE_KEYS.planners, next, 'planners');

  try {
    await runFirestoreSync(setDoc(doc(db, 'student_planners', cleanPlanner.id), cleanPlanner, { merge: true }));
  } catch (err) {
    console.warn('Firestore student planner save warning:', err);
  }
  return cleanPlanner;
}

export async function togglePlannerTaskCompletion(
  planner: StudentPlanner,
  taskId: string,
): Promise<StudentPlanner> {
  const now = new Date().toISOString();
  const updatedTasks = planner.tasks.map((t) =>
    t.id === taskId
      ? {
          ...t,
          completed: !t.completed,
          completedAt: !t.completed ? now : undefined,
        }
      : t,
  );
  const updated: StudentPlanner = JSON.parse(
    JSON.stringify({
      ...planner,
      tasks: updatedTasks,
      updatedAt: now,
    }),
  );

  const current = readLocalArray<StudentPlanner>(STORAGE_KEYS.planners, () => [
    createStarterAssignedPlanner(),
  ]);
  writeLocalArray(
    STORAGE_KEYS.planners,
    current.map((p) => (p.id === updated.id ? updated : p)),
    'planners',
  );

  try {
    // Only update tasks + updatedAt so student Firestore rules allow the write
    await runFirestoreSync(
      updateDoc(doc(db, 'student_planners', updated.id), {
        tasks: updated.tasks,
        updatedAt: updated.updatedAt,
      }),
    );
  } catch (err) {
    console.warn('Firestore task completion update warning:', err);
  }
  return updated;
}

export async function deleteStudentPlanner(plannerId: string): Promise<void> {
  const current = readLocalArray<StudentPlanner>(STORAGE_KEYS.planners, () => [
    createStarterAssignedPlanner(),
  ]);
  writeLocalArray(
    STORAGE_KEYS.planners,
    current.filter((p) => p.id !== plannerId),
    'planners',
  );
  try {
    await runFirestoreSync(deleteDoc(doc(db, 'student_planners', plannerId)));
  } catch (err) {
    console.warn('Firestore planner delete warning:', err);
  }
}

// 5. Student Notifications
export function subscribeToStudentNotifications(
  onUpdate: (notifications: StudentNotification[]) => void,
  studentIdFilter?: string,
): () => void {
  const filterItems = (items: StudentNotification[]) =>
    studentIdFilter
      ? items.filter((n) => n.studentId.toLowerCase() === studentIdFilter.toLowerCase())
      : items;

  const getLocal = () =>
    readLocalArray<StudentNotification>(STORAGE_KEYS.notifications, createStarterNotifications);
  onUpdate(filterItems(getLocal()));

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'notifications') {
      onUpdate(filterItems(getLocal()));
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'student_notifications');
    const q = studentIdFilter
      ? query(colRef, where('studentId', '==', studentIdFilter.toLowerCase()), limit(40))
      : query(colRef, limit(60));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const merged = new Map<string, StudentNotification>();
        getLocal().forEach((n) => merged.set(n.id, n));
        snap.forEach((d) => {
          const item = d.data() as StudentNotification;
          merged.set(item.id, item);
        });
        const sorted = Array.from(merged.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        if (!studentIdFilter) {
          writeLocalArray(STORAGE_KEYS.notifications, sorted, 'notifications-remote');
        }
        onUpdate(filterItems(sorted));
      },
      (err) => {
        console.warn('Student notifications listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function createStudentNotification(
  notification: Omit<StudentNotification, 'id' | 'createdAt' | 'read'>,
): Promise<StudentNotification> {
  const full: StudentNotification = JSON.parse(
    JSON.stringify({
      ...notification,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      read: false,
      createdAt: new Date().toISOString(),
    }),
  );

  const current = readLocalArray<StudentNotification>(
    STORAGE_KEYS.notifications,
    createStarterNotifications,
  );
  writeLocalArray(STORAGE_KEYS.notifications, [full, ...current].slice(0, 60), 'notifications');

  try {
    await runFirestoreSync(setDoc(doc(db, 'student_notifications', full.id), full));
  } catch (err) {
    console.warn('Firestore student notification create warning:', err);
  }
  return full;
}

export async function markStudentNotificationRead(notificationId: string, read = true): Promise<void> {
  const current = readLocalArray<StudentNotification>(
    STORAGE_KEYS.notifications,
    createStarterNotifications,
  );
  writeLocalArray(
    STORAGE_KEYS.notifications,
    current.map((n) => (n.id === notificationId ? { ...n, read } : n)),
    'notifications',
  );
  try {
    await runFirestoreSync(updateDoc(doc(db, 'student_notifications', notificationId), { read }));
  } catch (err) {
    console.warn('Firestore notification mark read warning:', err);
  }
}

export async function markAllStudentNotificationsRead(studentId: string): Promise<void> {
  const current = readLocalArray<StudentNotification>(
    STORAGE_KEYS.notifications,
    createStarterNotifications,
  );
  const targets = current.filter(
    (n) => n.studentId.toLowerCase() === studentId.toLowerCase() && !n.read,
  );
  writeLocalArray(
    STORAGE_KEYS.notifications,
    current.map((n) =>
      n.studentId.toLowerCase() === studentId.toLowerCase() ? { ...n, read: true } : n,
    ),
    'notifications',
  );
  try {
    await runFirestoreSync(
      Promise.all(
        targets.map((t) => updateDoc(doc(db, 'student_notifications', t.id), { read: true })),
      ),
    );
  } catch (err) {
    console.warn('Firestore mark all notifications read warning:', err);
  }
}

// -------------------------------------------------------------
// 6. Persistent Grade 7 Curriculum Topics & Full Lessons Overrides
// -------------------------------------------------------------
export const VALID_SUBJECT_SLUGS: readonly SubjectId[] = [
  'mathematics',
  'biology',
  'science',
  'english',
  'economics',
  'social-studies',
  'music',
  'art',
  'spanish',
  'french',
  'computer-science',
];

export function sanitizeCurriculumTopicForFirestore(topic: CurriculumTopic): CurriculumTopic {
  const cleanId = topic.id?.trim() || `topic-${topic.subjectId}-${Date.now()}`;
  return JSON.parse(
    JSON.stringify({
      id: cleanId.slice(0, 128),
      subjectId: topic.subjectId,
      unitId: topic.unitId.trim().slice(0, 128),
      title: topic.title.trim().slice(0, 200),
      description: (topic.description ?? '').trim().slice(0, 600),
      order: Math.max(1, Math.min(200, Number(topic.order) || 1)),
      subtopics: [...(topic.subtopics || [])]
        .sort((a, b) => a.order - b.order)
        .slice(0, 50)
        .map((sub, idx) => ({
          id: (sub.id || `sub-${cleanId}-${idx + 1}`).trim().slice(0, 128),
          title: sub.title.trim().slice(0, 200),
          order: Math.max(1, Number(sub.order) || idx + 1),
          standardCodes: Array.isArray(sub.standardCodes) ? sub.standardCodes.slice(0, 20) : [],
        })),
    }),
  );
}

export function sanitizeCurriculumLessonForFirestore(lesson: Lesson): Lesson {
  const cleanId = lesson.id?.trim() || `${lesson.subjectId}-lesson-${Date.now()}`;
  const nowIso = new Date().toISOString();
  const payload: Record<string, unknown> = {
    id: cleanId.slice(0, 128),
    subjectId: lesson.subjectId,
    unitId: lesson.unitId.trim().slice(0, 128),
    title: lesson.title.trim().slice(0, 220),
    summary: (lesson.summary ?? '').trim().slice(0, 1000),
    difficulty: lesson.difficulty,
    estimatedMinutes: Math.max(1, Math.min(180, Number(lesson.estimatedMinutes) || 20)),
    learningObjectives: (lesson.learningObjectives || []).slice(0, 20),
    keyVocabulary: (lesson.keyVocabulary || []).slice(0, 40),
    sections: (lesson.sections || []).slice(0, 20),
    reviewCheck: lesson.reviewCheck,
    published: lesson.published !== false,
    updatedAt: lesson.updatedAt || nowIso,
  };

  if (lesson.topicId) payload.topicId = lesson.topicId.slice(0, 128);
  if (lesson.topicTitle) payload.topicTitle = lesson.topicTitle.slice(0, 200);
  if (lesson.subtopicId) payload.subtopicId = lesson.subtopicId.slice(0, 128);
  if (lesson.subtopicTitle) payload.subtopicTitle = lesson.subtopicTitle.slice(0, 200);
  if (typeof lesson.sequenceOrder === 'number') payload.sequenceOrder = lesson.sequenceOrder;
  if (lesson.progressionStage) payload.progressionStage = lesson.progressionStage;
  if (lesson.standards) payload.standards = lesson.standards.slice(0, 20);
  if (lesson.prerequisiteKnowledge)
    payload.prerequisiteKnowledge = lesson.prerequisiteKnowledge.slice(0, 20);
  if (lesson.importantConcepts)
    payload.importantConcepts = lesson.importantConcepts.slice(0, 20);
  if (lesson.diagram) payload.diagram = lesson.diagram;
  if (lesson.materials) payload.materials = lesson.materials.slice(0, 15);
  if (lesson.workedExamples) payload.workedExamples = lesson.workedExamples.slice(0, 15);
  if (lesson.realWorldApplications)
    payload.realWorldApplications = lesson.realWorldApplications.slice(0, 20);
  if (lesson.commonMistakes) payload.commonMistakes = lesson.commonMistakes.slice(0, 20);
  if (lesson.guidedPractice) payload.guidedPractice = lesson.guidedPractice.slice(0, 20);
  if (lesson.independentPractice)
    payload.independentPractice = lesson.independentPractice.slice(0, 30);
  if (lesson.criticalThinkingQuestions)
    payload.criticalThinkingQuestions = lesson.criticalThinkingQuestions.slice(0, 20);
  if (lesson.homework) payload.homework = lesson.homework;
  if (lesson.assessmentItems) payload.assessmentItems = lesson.assessmentItems.slice(0, 20);
  if (lesson.lessonSummary) payload.lessonSummary = lesson.lessonSummary.slice(0, 1200);
  if (lesson.createdAt) payload.createdAt = lesson.createdAt.slice(0, 64);

  return JSON.parse(JSON.stringify(payload)) as Lesson;
}

export function subscribeToCurriculumTopics(
  onUpdate: (topicOverrides: CurriculumTopic[]) => void,
  isAdmin = false,
): () => void {
  const getLocal = () => readLocalArray<CurriculumTopic>(STORAGE_KEYS.curriculumTopics, () => []);
  onUpdate(getLocal());

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'curriculumTopics') {
      onUpdate(getLocal());
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'curriculum_topics');
    const q = isAdmin
      ? colRef
      : query(colRef, where('subjectId', 'in', [...VALID_SUBJECT_SLUGS]));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const remoteItems = snap.docs.map((d) => d.data() as CurriculumTopic);
        const authoritativeServer = !snap.metadata.fromCache && (Boolean(auth.currentUser) || !snap.empty);
        let list: CurriculumTopic[];
        if (authoritativeServer) {
          list = remoteItems;
        } else {
          const merged = new Map<string, CurriculumTopic>();
          getLocal().forEach((t) => merged.set(t.id, t));
          remoteItems.forEach((item) => merged.set(item.id, item));
          list = Array.from(merged.values());
        }
        writeLocalArray(STORAGE_KEYS.curriculumTopics, list, 'curriculumTopics-remote');
        onUpdate(list);
      },
      (err) => {
        console.warn('Curriculum topics listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function upsertCurriculumTopic(topic: CurriculumTopic): Promise<CurriculumTopic> {
  const cleanTopic = sanitizeCurriculumTopicForFirestore(topic);

  const current = readLocalArray<CurriculumTopic>(STORAGE_KEYS.curriculumTopics, () => []);
  const next = [cleanTopic, ...current.filter((t) => t.id !== cleanTopic.id)];
  writeLocalArray(STORAGE_KEYS.curriculumTopics, next, 'curriculumTopics');

  try {
    await runFirestoreSync(
      setDoc(doc(db, 'curriculum_topics', cleanTopic.id), cleanTopic, { merge: true }),
    );
  } catch (err) {
    console.warn('Firestore curriculum topic save warning:', err);
  }
  return cleanTopic;
}

export async function deleteCurriculumTopic(topicId: string): Promise<void> {
  const current = readLocalArray<CurriculumTopic>(STORAGE_KEYS.curriculumTopics, () => []);
  writeLocalArray(
    STORAGE_KEYS.curriculumTopics,
    current.filter((t) => t.id !== topicId),
    'curriculumTopics',
  );
  try {
    await runFirestoreSync(deleteDoc(doc(db, 'curriculum_topics', topicId)));
  } catch (err) {
    console.warn('Firestore curriculum topic delete warning:', err);
  }
}

export function subscribeToCurriculumLessons(
  onUpdate: (lessonOverrides: Lesson[]) => void,
  isAdmin = false,
): () => void {
  const getLocal = () => {
    const all = readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []);
    return isAdmin ? all : all.filter((l) => l.published !== false);
  };
  onUpdate(getLocal());

  const onLocalSync = (e: Event) => {
    const ce = e as CustomEvent<string>;
    if (!ce.detail || ce.detail === 'curriculumLessons') {
      onUpdate(getLocal());
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener(LOCAL_SYNC_EVENT, onLocalSync);
  }

  let unsubFirestore = () => {};
  try {
    const colRef = collection(db, 'curriculum_lessons');
    const q = isAdmin ? colRef : query(colRef, where('published', '==', true));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        const remoteItems = snap.docs.map((d) => d.data() as Lesson);
        const authoritativeServer = !snap.metadata.fromCache && (Boolean(auth.currentUser) || !snap.empty);
        let list: Lesson[];
        if (authoritativeServer) {
          list = remoteItems;
        } else {
          const merged = new Map<string, Lesson>();
          readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []).forEach((l) =>
            merged.set(l.id, l),
          );
          remoteItems.forEach((item) => merged.set(item.id, item));
          list = Array.from(merged.values());
        }
        writeLocalArray(STORAGE_KEYS.curriculumLessons, list, 'curriculumLessons-remote');
        onUpdate(isAdmin ? list : list.filter((l) => l.published !== false));
      },
      (err) => {
        console.warn('Curriculum lessons listener fallback to local cache:', err);
      },
    );
  } catch {}

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener(LOCAL_SYNC_EVENT, onLocalSync);
    }
    unsubFirestore();
  };
}

export async function upsertCurriculumLesson(lesson: Lesson): Promise<Lesson> {
  const cleanLesson = sanitizeCurriculumLessonForFirestore({
    ...lesson,
    updatedAt: new Date().toISOString(),
  });

  const current = readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []);
  const next = [cleanLesson, ...current.filter((l) => l.id !== cleanLesson.id)];
  writeLocalArray(STORAGE_KEYS.curriculumLessons, next, 'curriculumLessons');

  try {
    await runFirestoreSync(
      setDoc(doc(db, 'curriculum_lessons', cleanLesson.id), cleanLesson, { merge: true }),
    );
  } catch (err) {
    console.warn('Firestore curriculum lesson save warning:', err);
  }
  return cleanLesson;
}

export async function deleteCurriculumLesson(lessonId: string): Promise<void> {
  const current = readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []);
  writeLocalArray(
    STORAGE_KEYS.curriculumLessons,
    current.filter((l) => l.id !== lessonId),
    'curriculumLessons',
  );
  try {
    await runFirestoreSync(deleteDoc(doc(db, 'curriculum_lessons', lessonId)));
  } catch (err) {
    console.warn('Firestore curriculum lesson delete warning:', err);
  }
}

export async function syncSubjectCurriculumBatchToFirestore(
  _subjectId: SubjectId,
  missingTopics: CurriculumTopic[],
  missingLessons: Lesson[],
): Promise<{ topicsWritten: number; lessonsWritten: number; syncedToCloud: boolean }> {
  const sanitizedTopics = missingTopics.map((t) => sanitizeCurriculumTopicForFirestore(t));
  const sanitizedLessons = missingLessons.map((l) =>
    sanitizeCurriculumLessonForFirestore({
      ...l,
      createdAt: l.createdAt || new Date().toISOString(),
      updatedAt: l.updatedAt || new Date().toISOString(),
    }),
  );

  // Merge non-destructively into local persistence without overwriting existing IDs
  const existingTopics = readLocalArray<CurriculumTopic>(STORAGE_KEYS.curriculumTopics, () => []);
  const existingTopicIds = new Set(existingTopics.map((t) => t.id));
  const newLocalTopics = sanitizedTopics.filter((t) => !existingTopicIds.has(t.id));
  if (newLocalTopics.length > 0) {
    writeLocalArray(
      STORAGE_KEYS.curriculumTopics,
      [...existingTopics, ...newLocalTopics],
      'curriculumTopics',
    );
  }

  const existingLessons = readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []);
  const existingLessonIds = new Set(existingLessons.map((l) => l.id));
  const newLocalLessons = sanitizedLessons.filter((l) => !existingLessonIds.has(l.id));
  if (newLocalLessons.length > 0) {
    writeLocalArray(
      STORAGE_KEYS.curriculumLessons,
      [...existingLessons, ...newLocalLessons],
      'curriculumLessons',
    );
  }

  let syncedToCloud = false;
  if (auth.currentUser && (sanitizedTopics.length > 0 || sanitizedLessons.length > 0)) {
    const ops: Array<{ type: 'topic' | 'lesson'; id: string; data: CurriculumTopic | Lesson }> = [
      ...sanitizedTopics.map((t) => ({ type: 'topic' as const, id: t.id, data: t })),
      ...sanitizedLessons.map((l) => ({ type: 'lesson' as const, id: l.id, data: l })),
    ];

    try {
      const CHUNK_SIZE = 400;
      for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const slice = ops.slice(i, i + CHUNK_SIZE);
        for (const op of slice) {
          const ref = doc(
            db,
            op.type === 'topic' ? 'curriculum_topics' : 'curriculum_lessons',
            op.id,
          );
          batch.set(ref, op.data, { merge: true });
        }
        await batch.commit();
      }
      syncedToCloud = true;
    } catch (err) {
      console.warn('Firestore curriculum batch commit warning:', err);
    }
  }

  return {
    topicsWritten: sanitizedTopics.length,
    lessonsWritten: sanitizedLessons.length,
    syncedToCloud,
  };
}

export async function syncAllCurriculumBatchesToFirestore(input: {
  subjects: Subject[];
  baseTopics: CurriculumTopic[];
  baseLessons: Lesson[];
  persistedTopics: CurriculumTopic[];
  persistedLessons: Lesson[];
  onSubjectProgress?: (status: {
    subjectId: SubjectId;
    subjectName: string;
    completedSubjects: number;
    totalSubjects: number;
    topicsWritten: number;
    lessonsWritten: number;
    syncedToCloud: boolean;
  }) => void;
}): Promise<CurriculumSyncBatchReport> {
  const plan = planSubjectCurriculumSyncBatches(input);
  let completedSubjects = plan.completedSubjectsCount;

  for (const batch of plan.subjectBatches) {
    if (batch.isFullyPersisted) continue;
    const res = await syncSubjectCurriculumBatchToFirestore(
      batch.subjectId,
      batch.missingTopics,
      batch.missingLessons,
    );
    completedSubjects += 1;
    input.onSubjectProgress?.({
      subjectId: batch.subjectId,
      subjectName: batch.subjectName,
      completedSubjects,
      totalSubjects: plan.totalSubjects,
      topicsWritten: res.topicsWritten,
      lessonsWritten: res.lessonsWritten,
      syncedToCloud: res.syncedToCloud,
    });
  }

  const finalTopics = readLocalArray<CurriculumTopic>(STORAGE_KEYS.curriculumTopics, () => []);
  const finalLessons = readLocalArray<Lesson>(STORAGE_KEYS.curriculumLessons, () => []);
  return planSubjectCurriculumSyncBatches({
    subjects: input.subjects,
    baseTopics: input.baseTopics,
    baseLessons: input.baseLessons,
    persistedTopics: finalTopics,
    persistedLessons: finalLessons,
  });
}


