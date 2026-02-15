import { useState, useEffect, useCallback } from 'react';

interface ShortcutStat {
  correct: number;
  wrong: number;
  lastSeen: number;
}

interface DailyChallenge {
  date: string;
  score: number;
  total: number;
}

interface ProgressData {
  stats: Record<string, ShortcutStat>;
  dailyChallenges: DailyChallenge[];
  totalSessions: number;
}

const STORAGE_KEY = 'sw-shortcut-progress';

function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { stats: {}, dailyChallenges: [], totalSessions: 0 };
}

function saveProgress(data: ProgressData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(loadProgress);

  useEffect(() => { saveProgress(progress); }, [progress]);

  const recordAnswer = useCallback((shortcutId: string, correct: boolean) => {
    setProgress(prev => {
      const stats = { ...prev.stats };
      const existing = stats[shortcutId] || { correct: 0, wrong: 0, lastSeen: 0 };
      stats[shortcutId] = {
        correct: existing.correct + (correct ? 1 : 0),
        wrong: existing.wrong + (correct ? 0 : 1),
        lastSeen: Date.now(),
      };
      return { ...prev, stats };
    });
  }, []);

  const recordDailyChallenge = useCallback((score: number, total: number) => {
    setProgress(prev => ({
      ...prev,
      dailyChallenges: [...prev.dailyChallenges, { date: new Date().toISOString().slice(0, 10), score, total }],
    }));
  }, []);

  const getAccuracy = useCallback((shortcutId?: string) => {
    if (shortcutId) {
      const s = progress.stats[shortcutId];
      if (!s) return null;
      const total = s.correct + s.wrong;
      return total > 0 ? Math.round((s.correct / total) * 100) : null;
    }
    const all = Object.values(progress.stats);
    const total = all.reduce((a, s) => a + s.correct + s.wrong, 0);
    const correct = all.reduce((a, s) => a + s.correct, 0);
    return total > 0 ? Math.round((correct / total) * 100) : null;
  }, [progress]);

  const getCategoryAccuracy = useCallback((categoryShortcutIds: string[]) => {
    let total = 0, correct = 0;
    for (const id of categoryShortcutIds) {
      const s = progress.stats[id];
      if (s) { total += s.correct + s.wrong; correct += s.correct; }
    }
    return total > 0 ? Math.round((correct / total) * 100) : null;
  }, [progress]);

  const getTodayChallenge = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    return progress.dailyChallenges.find(c => c.date === today);
  }, [progress]);

  const resetProgress = useCallback(() => {
    setProgress({ stats: {}, dailyChallenges: [], totalSessions: 0 });
  }, []);

  return { progress, recordAnswer, recordDailyChallenge, getAccuracy, getCategoryAccuracy, getTodayChallenge, resetProgress };
}
