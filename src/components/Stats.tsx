import { categories, shortcuts, getShortcutsByCategory } from '../data/shortcuts';

interface Props {
  getAccuracy: (id?: string) => number | null;
  getCategoryAccuracy: (ids: string[]) => number | null;
  progress: { stats: Record<string, { correct: number; wrong: number }>; dailyChallenges: { date: string; score: number; total: number }[] };
  onReset: () => void;
}

export function Stats({ getAccuracy, getCategoryAccuracy, progress, onReset }: Props) {
  const overall = getAccuracy();
  const totalAnswered = Object.keys(progress.stats).length;
  const totalAttempts = Object.values(progress.stats).reduce((a, s) => a + s.correct + s.wrong, 0);

  return (
    <div className="stats-page">
      <h2>Your Progress</h2>

      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-value">{overall ?? '—'}%</div>
          <div className="stat-label">Overall Accuracy</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalAnswered}</div>
          <div className="stat-label">Shortcuts Practiced</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalAttempts}</div>
          <div className="stat-label">Total Attempts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{shortcuts.length}</div>
          <div className="stat-label">Total Shortcuts</div>
        </div>
      </div>

      <h3>By Category</h3>
      <div className="category-stats">
        {categories.map(cat => {
          const ids = getShortcutsByCategory(cat).map(s => s.id);
          const acc = getCategoryAccuracy(ids);
          const practiced = ids.filter(id => progress.stats[id]).length;
          return (
            <div key={cat} className="category-stat-row">
              <span className="cat-name">{cat}</span>
              <div className="cat-bar-bg">
                <div className="cat-bar" style={{ width: `${acc ?? 0}%` }} />
              </div>
              <span className="cat-pct">{acc ?? '—'}%</span>
              <span className="cat-count">{practiced}/{ids.length}</span>
            </div>
          );
        })}
      </div>

      {progress.dailyChallenges.length > 0 && (
        <>
          <h3>Daily Challenge History</h3>
          <div className="daily-history">
            {[...progress.dailyChallenges].reverse().slice(0, 10).map((c, i) => (
              <div key={i} className="daily-row">
                <span>{c.date}</span>
                <span>{c.score}/{c.total} ({Math.round((c.score / c.total) * 100)}%)</span>
              </div>
            ))}
          </div>
        </>
      )}

      <button className="btn btn-danger" onClick={() => { if (confirm('Reset all progress?')) onReset(); }}>
        Reset All Progress
      </button>
    </div>
  );
}
