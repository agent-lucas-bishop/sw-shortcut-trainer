import { useMemo } from 'react';
import type { Shortcut } from '../data/shortcuts';
import { shortcuts as allShortcuts } from '../data/shortcuts';

interface Props {
  shortcut: Shortcut;
  onAnswer: (answer: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function ShortcutButtons({ shortcut, onAnswer }: Props) {
  const options = useMemo(() => {
    const others = allShortcuts.filter(s => s.id !== shortcut.id).map(s => s.shortcut);
    const unique = [...new Set(others)].filter(s => s !== shortcut.shortcut);
    const distractors = shuffle(unique).slice(0, 3);
    return shuffle([shortcut.shortcut, ...distractors]);
  }, [shortcut]);

  return (
    <div className="shortcut-buttons">
      {options.map((opt, i) => (
        <button key={i} className="btn btn-option" onClick={() => onAnswer(opt)}>
          {opt}
        </button>
      ))}
    </div>
  );
}
