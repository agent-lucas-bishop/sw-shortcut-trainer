import { useState, useCallback, useEffect, useRef } from 'react';
import type { Shortcut } from '../data/shortcuts';
import { useKeyCapture } from '../hooks/useKeyCapture';
import { ShortcutButtons } from './ShortcutButtons';

interface Props {
  shortcuts: Shortcut[];
  onRecord: (id: string, correct: boolean) => void;
  isMobile: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function DrillMode({ shortcuts, onRecord, isMobile }: Props) {
  const [queue, setQueue] = useState(() => shuffle(shortcuts));
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [timer, setTimer] = useState(10);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [done, setDone] = useState(false);
  const intervalRef = useRef<number>(0);

  const current = queue[index];

  useEffect(() => {
    if (done || feedback) return;
    setTimer(10);
    intervalRef.current = window.setInterval(() => {
      setTimer(t => {
        if (t <= 1) { handleAnswer(undefined, true); return 10; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, done, feedback]);

  const handleAnswer = useCallback((input?: string, timeout = false) => {
    clearInterval(intervalRef.current);
    if (!current) return;
    const correct = !timeout && !!input && normalizeShortcut(input) === normalizeShortcut(current.shortcut);
    setFeedback(correct ? 'correct' : 'wrong');
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), wrong: s.wrong + (correct ? 0 : 1) }));
    onRecord(current.id, correct);
    setTimeout(() => {
      setFeedback(null);
      if (index + 1 >= queue.length) { setDone(true); } else { setIndex(i => i + 1); }
    }, 1200);
  }, [current, index, queue.length, onRecord]);

  useKeyCapture(handleAnswer, !done && !feedback && !isMobile);

  if (shortcuts.length === 0) return <div className="empty">No shortcuts match your filters.</div>;

  if (done) {
    return (
      <div className="drill-done">
        <h2>Drill Complete!</h2>
        <div className="final-score">
          <span className="score-correct">{score.correct}</span> / <span>{score.correct + score.wrong}</span>
        </div>
        <p>{Math.round((score.correct / (score.correct + score.wrong)) * 100)}% accuracy</p>
        <button className="btn btn-primary" onClick={() => { setQueue(shuffle(shortcuts)); setIndex(0); setScore({ correct: 0, wrong: 0 }); setDone(false); }}>
          Drill Again
        </button>
      </div>
    );
  }

  return (
    <div className="drill-mode">
      <div className="drill-hud">
        <div className="drill-timer" data-urgent={timer <= 3}>{timer}s</div>
        <div className="drill-score">✓ {score.correct} / ✗ {score.wrong}</div>
      </div>

      <div className={`drill-card ${feedback || ''}`}>
        <span className="card-category">{current.category}</span>
        <h2>{current.command}</h2>
        <p>{current.description}</p>
        {feedback === 'wrong' && <div className="correct-answer">Answer: {current.shortcut}</div>}
        {feedback === 'correct' && <div className="correct-answer" style={{ color: '#4ade80' }}>✓ {current.shortcut}</div>}
      </div>

      {!feedback && (
        isMobile ? (
          <ShortcutButtons shortcut={current} onAnswer={handleAnswer} />
        ) : (
          <div className="input-hint">Press the shortcut on your keyboard…</div>
        )
      )}
    </div>
  );
}

function normalizeShortcut(s: string): string {
  return s.split('+').map(p => p.trim().toLowerCase()).sort().join('+');
}
