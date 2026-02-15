interface Props {
  onSelectMode: (mode: 'learn' | 'drill' | 'test' | 'daily' | 'stats') => void;
  overallAccuracy: number | null;
  todayChallenge: { score: number; total: number } | undefined;
}

export function Home({ onSelectMode, overallAccuracy, todayChallenge }: Props) {
  return (
    <div className="home">
      <div className="home-hero">
        <div className="blueprint-badge">⌨️</div>
        <h2>Master SOLIDWORKS Shortcuts</h2>
        <p>86 keyboard shortcuts across 7 categories. Three training modes. Zero excuses.</p>
        {overallAccuracy !== null && (
          <div className="home-stat">Overall Accuracy: <strong>{overallAccuracy}%</strong></div>
        )}
      </div>

      <div className="mode-grid">
        <button className="mode-card" onClick={() => onSelectMode('learn')}>
          <div className="mode-icon">📖</div>
          <h3>Learn</h3>
          <p>Flip through flashcards at your own pace. See the command, reveal the shortcut.</p>
        </button>
        <button className="mode-card" onClick={() => onSelectMode('drill')}>
          <div className="mode-icon">⚡</div>
          <h3>Drill</h3>
          <p>Rapid-fire timed rounds. Type the shortcut before the clock runs out.</p>
        </button>
        <button className="mode-card" onClick={() => onSelectMode('test')}>
          <div className="mode-icon">📝</div>
          <h3>Test</h3>
          <p>Scored quiz. 10 questions, see how you stack up.</p>
        </button>
        <button className="mode-card mode-card-accent" onClick={() => onSelectMode('daily')}>
          <div className="mode-icon">🏆</div>
          <h3>Daily Challenge</h3>
          <p>10 random shortcuts. One attempt per day.{todayChallenge ? ` Today: ${todayChallenge.score}/${todayChallenge.total}` : ''}</p>
        </button>
      </div>

      <button className="btn btn-ghost stats-link" onClick={() => onSelectMode('stats')}>
        📊 View Stats & Progress
      </button>
    </div>
  );
}
