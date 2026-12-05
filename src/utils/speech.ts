import type { SubjectId } from '../types/study';

export function getSubjectSpeechLocale(subjectId: SubjectId): string {
  if (subjectId === 'spanish') return 'es-ES';
  if (subjectId === 'french') return 'fr-FR';
  return 'en-US';
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function speakText(text: string, subjectId: SubjectId): boolean {
  if (!isSpeechSupported()) return false;
  const clean = text.trim();
  if (!clean) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = getSubjectSpeechLocale(subjectId);
    utter.rate = subjectId === 'spanish' || subjectId === 'french' ? 0.92 : 0.98;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
