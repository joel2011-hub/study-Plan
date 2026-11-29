import { useCallback, useEffect, useRef, useState } from 'react';

export interface StudyFocusMetrics {
  activeSeconds: number;
  tabSwitches: number;
  resetTracker: () => void;
}

/**
 * Tracks real active study time (while the page is visible) and tab switches
 * so admins/parents can verify focused engagement on lessons, quizzes, and tests.
 */
export function useStudyFocusTracker(sessionKey: string, isActive = true): StudyFocusMetrics {
  const [activeSeconds, setActiveSeconds] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);
  const lastHiddenRef = useRef(false);

  const resetTracker = useCallback(() => {
    setActiveSeconds(0);
    setTabSwitches(0);
    lastHiddenRef.current = false;
  }, []);

  useEffect(() => {
    resetTracker();
  }, [sessionKey, resetTracker]);

  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (!lastHiddenRef.current) {
          lastHiddenRef.current = true;
          setTabSwitches((prev) => prev + 1);
        }
      } else {
        lastHiddenRef.current = false;
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveSeconds((prev) => prev + 1);
      }
    }, 1000);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearInterval(interval);
    };
  }, [sessionKey, isActive]);

  return { activeSeconds, tabSwitches, resetTracker };
}
