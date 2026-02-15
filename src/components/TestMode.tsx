import { useState, useCallback } from 'react';
import type { Shortcut } from '../data/shortcuts';
import { useKeyCapture } from '../hooks/useKeyCapture';
import { ShortcutButtons } from './ShortcutButtons';

interface Props {
  shortcuts: Shortcut[];
  onRecord: (id: string, correct: boolean) => void;
  questionCount?: number;
  isMobile: boolean;
  onComplete?: (score: number, total: number) => void;
  title?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function normalizeShortcut(s: string): string {
  return s.split('+').map(p => p.trim().toLowerCase()).sort().join('+');
}

export function TestMode({ shortcuts, onRecord, questionCount = 10, isMobile, onComplete, title = 'Test' }: Props) {
  const count = Math.min(questionCount, shortcuts.length);
  const [questions] = useState(() => shuffle(shortcuts).slice(0, count));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<{ correct: boolean; given: string; expected: string; command: string }[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [done, setDone] = useState(false);

  const current = questions[index];

  const handleAnswer = useCallback((input: string) => {
    if (!current || feedback) return;
    const correct = normalizeShortcut(input) === normalizeShortcut(current.shortcut);
    setFeedback(correct ? 'correct' : 'wrong');
    onRecord(current.id, correct);
    const newAnswers = [...answers, { correct, given: input, expected: current.shortcut, command: current.command }];
    setAnswers(newAnswers);

    setTimeout(() => {
      setFeedback(null);
      if (index + 1 >= questions.length) {
        setDone(true);
        const score = newAnswers.filter(a => a.correct).length;
        onComplete?.(score, newAnswers.length);
      } else {
        setIndex(i => i + 1);
      }
    }, 1500);
  }, [current, feedback, answers, index, questions.length, onRecord, onComplete]);

  useKeyCapture(handleAnswer, !done && !feedback && !isMobile);

  if (shortcuts.length === 0) return <div className="empty">No shortcuts match your filters.</div>;

  if (done) {
    const score = answers.filter(a => a.correct).length;
    const pct = Math.round((score / answers.length) * 100);
    return (
      <div className="test-results">
        <h2>{title} Results</h2>
        <div className="final-score">
          <span className="score-correct">{score}</span> / <span>{answers.length}</span>
        </div>
        <p className="score-pct">{pct}%</p>
        <div className="results-list">
          {answers.map((a, i) => (
            <div key={i} className={`result-row ${a.correct ? 'correct' : 'wrong'}`}>
              <span>{a.correct ? '✓' : '✗'}</span>
              <span className="result-cmd">{a.command}</span>
              <span className="result-expected">{a.expected}</span>
              {!a.correct && <span className="result-given">You: {a.given}</span>}
            </div>
          ))}
        </div>
        {title === 'Daily Challenge' && (
          <button className="btn btn-primary" onClick={() => {
            const text = `SOLIDWORKS Shortcut Trainer — Daily Challenge: ${score}/${answers.length} (${pct}%)`;
            navigator.clipboard?.writeText(text);
          }}>
            📋 Copy Score to Share
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="test-mode">
      <div className="test-hud">
        <span>Question {index + 1} / {questions.length}</span>
        <span>Score: {answers.filter(a => a.correct).length}</span>
      </div>

      <div className={`drill-card ${feedback || ''}`}>
        <span className="card-category">{current.category}</span>
        <h2>{current.command}</h2>
        <p>{current.description}</p>
        {feedback === 'wrong' && <div className="correct-answer">Answer: {current.shortcut}</div>}
        {feedback === 'correct' && <div className="correct-answer" style={{ color: '#4ade80' }}>✓ Correct!</div>}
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
