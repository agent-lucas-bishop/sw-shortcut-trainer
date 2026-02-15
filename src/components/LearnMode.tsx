import { useState } from 'react';
import type { Shortcut } from '../data/shortcuts';

interface Props {
  shortcuts: Shortcut[];
}

export function LearnMode({ shortcuts }: Props) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (shortcuts.length === 0) return <div className="empty">No shortcuts match your filters.</div>;

  const current = shortcuts[index % shortcuts.length];

  const next = () => { setFlipped(false); setIndex(i => (i + 1) % shortcuts.length); };
  const prev = () => { setFlipped(false); setIndex(i => (i - 1 + shortcuts.length) % shortcuts.length); };

  return (
    <div className="learn-mode">
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${((index + 1) / shortcuts.length) * 100}%` }} />
      </div>
      <div className="card-counter">{index + 1} / {shortcuts.length}</div>

      <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <span className="card-category">{current.category}</span>
            <h2>{current.command}</h2>
            <p>{current.description}</p>
            <span className="card-hint">tap to reveal</span>
          </div>
          <div className="flashcard-back">
            <span className="card-category">{current.category}</span>
            <div className="shortcut-display">{current.shortcut}</div>
            <p>{current.command}</p>
          </div>
        </div>
      </div>

      <div className="card-nav">
        <button className="btn" onClick={prev}>← Previous</button>
        <button className="btn btn-primary" onClick={next}>Next →</button>
      </div>
    </div>
  );
}
